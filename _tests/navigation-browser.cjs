'use strict';
const assert = require('node:assert/strict');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { chromium, webkit } = require('playwright');
const exec = promisify(execFile);
const origin = process.env.SL_ORIGIN || 'http://127.0.0.1:4185';
const engine = process.env.SL_ENGINE === 'webkit' ? webkit : chromium;
const opts = engine === chromium ? { args:['--no-sandbox'] } : {};
if (engine === chromium && process.env.SL_CHROMIUM) opts.executablePath = process.env.SL_CHROMIUM;

async function pageWith(browser,options) {
  const page=await browser.newPage(options);
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if (url.origin!==origin) return route.abort();
    if (!process.env.SL_CURL_REPLAY) return route.continue();
    if (process.env.SL_VERIFY) url.searchParams.set('sl_test',process.env.SL_VERIFY);
    const mime={document:'text/html; charset=utf-8',script:'text/javascript',stylesheet:'text/css',font:'font/woff2'};
    const {stdout:body}=await exec('curl',['-fsSL','--max-time','15',url.href],{maxBuffer:6*1024*1024,encoding:'buffer'});
    return route.fulfill({body,contentType:url.pathname.endsWith('.css') ? 'text/css' : mime[route.request().resourceType()]});
  });
  return page;
}

async function run() {
  const browser=await engine.launch(opts);
  try {
    for (const width of [320,390,430,1440]) {
      const small=width<900;
      const page=await pageWith(browser,{
        viewport:{width,height:850}, reducedMotion:'reduce', isMobile:small, hasTouch:small,
      });
      const header=page.locator('header[data-sl-nav]');
      const menu=header.locator('.menu-toggle');
      const nav=header.locator('#site-primary-navigation');
      const service=nav.locator('details[data-nav-group="services"]');
      const resources=nav.locator('details[data-nav-group="resources"]');
      const serviceSummary=service.locator('summary');
      const resourceSummary=resources.locator('summary');
      const firstLink=nav.locator('a[href="/"]').first();
      const go=path=>page.goto(origin+path,{waitUntil:'load'});
      await go('/');
      await header.locator('#langToggle').waitFor();
      await page.locator('.sl-nav-ready').waitFor();
      assert.equal(await nav.locator(':scope > a[aria-current="page"]').getAttribute('href'),'/');
      assert.equal(await menu.isVisible(),small);
      assert.equal(await nav.isVisible(),!small);
      if (small) {
        assert.ok((await menu.boundingBox()).height>=44);
        await menu.focus();
        await page.keyboard.press('Enter');
        assert.equal(await menu.getAttribute('aria-expanded'),'true');
        assert.ok(await firstLink.evaluate(link=>link===document.activeElement));
        assert.ok((await firstLink.boundingBox()).height>=44);
      }
      await serviceSummary.focus();
      await page.keyboard.press('Enter');
      assert.ok(await service.evaluate(node=>node.open));
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('href')), '/contabilidad-mensual-corporaciones/');
      await page.keyboard.press('Escape');
      assert.ok(await serviceSummary.evaluate(node=>node===document.activeElement && !node.parentElement.open));
      if (small) {
        await page.keyboard.press('Escape');
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        assert.ok(await menu.evaluate(node=>node===document.activeElement));
        await menu.click();
      }
      await resourceSummary.click();
      await serviceSummary.click();
      assert.ok(await service.evaluate(node=>node.open));
      assert.ok(await resources.evaluate(node=>!node.open));
      if (small) {
        const link=service.locator('a[href="/planillas-puerto-rico/"]');
        assert.ok((await link.boundingBox()).height>=44);
        const tap=page.waitForURL('**/planillas-puerto-rico/');
        await link.tap();
        await tap;
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        assert.equal(await nav.locator('[aria-current="page"]').getAttribute('href'),'/planillas-puerto-rico/');
        await go('/');
        await menu.click();
        await header.locator('#langToggle').click();
        assert.equal(await menu.innerText(),'Close');
        assert.equal(await nav.getAttribute('aria-label'),'Main navigation');
        assert.equal(await nav.locator('a[href="/blog/en/"]').textContent(),'Blog and guides');
        await header.locator('#langToggle').click();
        await page.setViewportSize({width:852,height:390});
        const panel=await nav.boundingBox();
        assert.ok(panel.y+panel.height<=391);
        assert.equal(await nav.evaluate(node=>node.scrollWidth>node.clientWidth),false);
        await page.setViewportSize({width:1100,height:800});
        assert.equal(await menu.isVisible(),false);
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
      }
      await go('/herramientas/hoja-informacion-cliente/');
      const entry=page.locator('.sl-whatsapp-row a.wa-float');
      assert.equal(await entry.evaluate(node=>getComputedStyle(node).position),'static');
      assert.equal(await entry.getAttribute('data-track-label'),'whatsapp_flotante');
      assert.match(await entry.getAttribute('href'),/^https:\/\/wa\.me\//);
      await page.emulateMedia({media:'print'});
      assert.equal(await page.locator('.sl-whatsapp-row').isVisible(),false);
      await page.close();
      console.log('PASS navigation, keyboard, responsive and in-flow WhatsApp',width);
    }

    const fallback=await pageWith(browser,{ viewport:{width:390,height:850},javaScriptEnabled:false });
    await fallback.goto(origin+'/',{waitUntil:'load'});
    const nav=fallback.locator('header [aria-label="Navegación principal"]');
    assert.equal(await nav.isVisible(),true);
    await nav.locator('details[data-nav-group="resources"] summary').click();
    assert.equal(await nav.locator('a[href="/herramientas/calendario-contributivo-pr/"]').isVisible(),true);
    await fallback.close();
    console.log('PASS native navigation without JavaScript');

    const english=await pageWith(browser,{viewport:{width:1440,height:900}});
    await english.goto(origin+'/blog/en/',{waitUntil:'load'});
    await english.locator('details[data-nav-group="resources"] summary').click();
    assert.equal(await english.locator('#site-primary-navigation a[aria-current="page"]').getAttribute('href'),'/blog/en/');
    await english.close();
    console.log('PASS English blog navigation and active state');
  } finally { await browser.close(); }
}

run().catch(error=>{console.error(error);process.exitCode=1;});
