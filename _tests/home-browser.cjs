'use strict';
const assert = require('node:assert/strict');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { chromium, webkit } = require('playwright');
const exec = promisify(execFile);
const origin = process.env.SL_ORIGIN || 'http://127.0.0.1:4185';
const widths = (process.env.SL_WIDTHS || '320,390,768,1440').split(',').map(Number);
const engine = process.env.SL_ENGINE === 'webkit' ? webkit : chromium;
const opts = engine === chromium ? { args: ['--no-sandbox'] } : {};
if (engine === chromium && process.env.SL_CHROMIUM) opts.executablePath = process.env.SL_CHROMIUM;

async function run() {
  const browser = await engine.launch(opts);
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport:{width,height:900}, reducedMotion:'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.origin !== origin) return route.abort();
        if (!process.env.SL_CURL_REPLAY) return route.continue();
        if (process.env.SL_VERIFY) url.searchParams.set('sl_test',process.env.SL_VERIFY);
        const mime = {document:'text/html; charset=utf-8',script:'text/javascript',stylesheet:'text/css',font:'font/woff2'};
        const { stdout:body } = await exec('curl',['-fsSL','--max-time','15',url.href],{maxBuffer:6*1024*1024,encoding:'buffer'});
        const contentType = url.pathname.endsWith('.css') ? 'text/css' : mime[route.request().resourceType()];
        return route.fulfill({body,contentType});
      });
      await page.goto(origin + '/', { waitUntil:'load' });
      await page.evaluate(() => document.fonts.ready);
      const main = page.locator('main.home-content');
      const cta = main.locator('[data-track-section="hero"][data-track-label="revisar_cumplimiento"]');
      const services = main.locator('#servicios-profesionales');
      const review = main.locator('.home-proof [data-track-label="google_rating"]');
      assert.equal(await main.locator('h1').count(),1);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://accountingsl.com/');
      assert.match(await main.locator('h1').innerText(), /Contabilidad y planillas\s+en Puerto Rico/);
      assert.equal(await main.locator('svg').count(),0);
      assert.equal(await main.locator('.home-review-quote').count(),3);
      assert.equal(await review.innerText(),'Reseñas de clientes');
      assert.match(await review.getAttribute('href'), /maps\.app\.goo\.gl/);
      assert.deepEqual(await main.locator('[data-pricing-section] strong').allTextContents(), ['$275','$425','$695']);
      assert.deepEqual(await services.locator('article a').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href'))),
        ['/contabilidad-mensual-corporaciones/','/planillas-puerto-rico/','/clientes-atrasados/']);
      assert.ok(await services.evaluate(node=>node.getBoundingClientRect().top < innerHeight));
      assert.ok((await cta.boundingBox()).y < (width < 681 ? 450 : 590));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      assert.equal(await main.locator('#recursos-populares a').count(),7);
      assert.deepEqual(await main.locator(':scope > section').evaluateAll(nodes=>nodes.map(node=>node.id)),
        ['inicio','servicios-profesionales','para-quien','situaciones','servicios','proceso','steven','','recursos-populares','preguntas-frecuentes','evaluacion']);

      // Confirm Home sends the same signals without allowing a network event or real message.
      const events = await page.evaluate(() => {
        const out=[];
        window.gtag=(...event)=>out.push(event);
        for (const name of ['revisar_cumplimiento','planillas_pr','whatsapp_cta','google_rating']) {
          const link = document.querySelector('main [data-track-label="'+name+'"]');
          link.addEventListener('click',e=>e.preventDefault(),{once:true});
          link.click();
        }
        return out;
      });
      assert.ok(events.some(([,name,p])=>name==='cta_click' && p.event_category==='hero' && p.event_label==='revisar_cumplimiento'));
      assert.ok(events.some(([,name,p])=>name==='nav_click' && p.event_category==='recursos_populares' && p.event_label==='planillas_pr'));
      assert.ok(events.some(([,name,p])=>name==='whatsapp_click' && p.cta_location==='final_cta' && !('message' in p)));
      assert.ok(events.some(([,name,p])=>name==='cta_click' && p.event_category==='satisfaccion' && p.event_label==='google_rating'));

      const summary = main.locator('summary').first();
      await summary.focus();
      await page.keyboard.press('Enter');
      assert.ok(await summary.evaluate(node=>node.parentElement.open));
      await page.keyboard.press('Space');
      assert.ok(await summary.evaluate(node=>!node.parentElement.open));

      const desktopToggle = page.locator('#langToggle');
      const toggle = async () => {
        if (await desktopToggle.isVisible()) await desktopToggle.click();
        else {
          const mobileToggle = page.locator('.lang-mob-only');
          if (!(await mobileToggle.isVisible())) await page.locator('.menu-toggle').click();
          await mobileToggle.click();
        }
      };
      await toggle();
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      assert.match(await main.locator('h1').innerText(), /Accounting and tax returns\s+in Puerto Rico/);
      assert.match(await cta.innerText(), /request an evaluation/i);
      assert.equal(await main.locator('.home-resource-index strong').first().innerText(), 'Accountant in Puerto Rico');
      assert.equal(await main.locator('.home-contact [data-track-label="whatsapp_cta"]').innerText(), 'Write via WhatsApp');
      assert.match(await summary.innerText(), /What services/);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false);
      await toggle();
      const contact = page.waitForURL('**/contacto/', { waitUntil:'domcontentloaded' });
      await cta.click();
      await contact;
      assert.equal(new URL(page.url()).pathname, '/contacto/');
      assert.deepEqual(errors,[]);
      console.log('PASS Inicio: navegación comercial, orden, precios, medición local, FAQ y bilingüe en',width,'px');
      await page.close();
    }
  } finally { await browser.close(); }
}

run().catch(err=>{console.error(err);process.exitCode=1;});
