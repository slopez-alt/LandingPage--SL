'use strict';
// Run with Playwright installed. No GA4, WhatsApp or Tally traffic is sent.
const assert = require('node:assert/strict');
const { execFile } = require('node:child_process');
const exec = require('node:util').promisify(execFile);
const fs = require('node:fs/promises');
const { chromium, webkit } = require('playwright');

const origin = process.env.SL_ORIGIN || 'http://127.0.0.1:4185';
const probe = process.env.SL_VERIFY || '1';
const groups = (process.env.SL_GROUPS || 'calendar,agenda,ics,prefs,landing,blog,promo,menu,links').split(',');
const calendar = '/herramientas/calendario-contributivo-pr/';
const planillas = '/planillas-puerto-rico/';

async function run() {
  const engine = process.env.SL_ENGINE === 'webkit' ? webkit : chromium;
  const launch = engine === chromium ? { args: ['--no-sandbox'] } : {};
  if (engine === chromium) {
    if (process.env.SL_CHANNEL) launch.channel = process.env.SL_CHANNEL;
    else if (process.env.SL_CHROMIUM_MODULE) launch.executablePath = await require(process.env.SL_CHROMIUM_MODULE).executablePath();
    else if (process.env.SL_CHROMIUM) launch.executablePath = process.env.SL_CHROMIUM;
  }
  const browser = await engine.launch(launch);
  try {
    for (const width of (process.env.SL_WIDTHS || "390,1440").split(",").map(Number)) {
      const page = await browser.newPage({viewport:{width,height:850}, timezoneId:'America/Puerto_Rico'});
      page.setDefaultTimeout(8000);
      page.setDefaultNavigationTimeout(process.env.SL_CURL_REPLAY ? 45000 : 15000);
      const get = path => page.goto(origin + path + '?sl_test=' + probe, {waitUntil:'load'});
      await page.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.origin !== origin) return route.abort();
        if (!process.env.SL_CURL_REPLAY) return route.continue();
        // Use live HTTP responses in environments where Chromium cannot reach the proxy.
        if (['image','font','media'].includes(route.request().resourceType())) return route.abort();
        url.searchParams.set('sl_test', probe);
        const mime = {document:'text/html; charset=utf-8',script:'text/javascript',stylesheet:'text/css'};
        try {
          const { stdout: body } = await exec('curl',['-fsSL','--max-time','14',url.href],{maxBuffer:6*1024*1024,encoding:'buffer'});
          return route.fulfill({body,contentType:mime[route.request().resourceType()] || undefined});
        } catch { return route.abort(); }
      });
      await page.clock.install({time:new Date('2027-07-07T15:00:00Z')});
      const toggle = async () => {
        const desktop = page.locator('#langToggle');
        if (await desktop.isVisible()) return desktop.click();
        if (!(await page.locator('.lang-mob-only').isVisible())) await page.locator('.menu-toggle').click();
        return page.locator('.lang-mob-only').click();
      };
      const small = width <= 820;
      const view = async name => {
        if (small) await page.locator('[data-calendar-view-button="'+name+'"]').click();
      };
      if (groups.includes('calendar') || groups.includes('agenda')) {
        await get(calendar);
        await page.locator('#calendarMonthGrid [data-calendar-day]').first().waitFor({state:'attached'});
        if (groups.includes('calendar')) {
          const fact = await page.evaluate(() => {
            const faq = [...document.querySelectorAll('script[type="application/ld+json"]')].map(n=>JSON.parse(n.textContent)).find(x=>x['@type']==='FAQPage');
            return {
              due: faq.mainEntity.find(x=>x.name.includes('planilla de individuos')).acceptedAnswer.text,
              rule: window.SL_TAX_CALENDAR_PR.taxCalendarRules.find(r=>r.id==='480-9a-deposito-retencion-sobre-servicios-profesionales').notes,
              visible: document.querySelector('main').innerText
            };
          });
          assert.match(fact.rule,/primeros \$500/);
          assert.doesNotMatch(fact.rule,/\$1,500/);
          assert.match(fact.due,/15 de abril de 2027.*2026/);
          assert.ok(fact.visible.includes('año contributivo 2026'));
          const geometry = await page.evaluate(() => {
            const rect = id => document.getElementById(id).getBoundingClientRect();
            const cells = [...document.querySelectorAll('#calendarMonthGrid > *')];
            const stats = ['calendarNext7','calendarNext30','calendarThisMonth'].map(id=>document.getElementById(id).closest('article').getBoundingClientRect().y);
            return { x: cells.slice(0,7).map(x=>x.getBoundingClientRect().x), columns: getComputedStyle(document.querySelector('#calendarMonthGrid')).gridTemplateColumns.split(' ').length,
              stats, view: rect('calendario-mensual').width, agenda: rect('proximos-vencimientos').width,
              overflow: document.documentElement.scrollWidth > innerWidth };
          });
          assert.equal(geometry.columns,7);
          assert.equal(new Set(geometry.x).size,7);
          assert.equal(new Set(geometry.stats).size,1);
          assert.equal(geometry.overflow,false);
          if (!small) assert.ok(geometry.view/(geometry.view+geometry.agenda) > .68 && geometry.view/(geometry.view+geometry.agenda) < .72);
          assert.equal(await page.locator('#proximos-vencimientos').isVisible(), !small);
          assert.equal(await page.locator('.calendar-intro svg, .calendar-metric-featured svg').count(),0);
          await page.emulateMedia({reducedMotion:'reduce'});
          await page.locator('#calendarPrevMonth').click();
          assert.equal(await page.locator('#calendarMonthGrid').evaluate(el=>el.getAnimations().length),0);
          await page.locator('#calendarNextMonth').click();

          await page.locator('[data-calendar-day="2027-7-20"]').click();
          assert.match(await page.locator('#calendarDayDetail').innerText(),/IVU/);
          await page.locator('#calendarCloseDayDetail').click();
          assert.ok(await page.locator('[data-calendar-day="2027-7-20"]').evaluate(el=>document.activeElement===el));
          await toggle();
          assert.equal(await page.locator('html').getAttribute('lang'),'en');
          assert.match(await page.locator('#calendarMonthLabel').innerText(),/July 2027/);
          assert.match(await page.locator('.calendar-education').innerText(),/Quarterly employer returns/);
          assert.equal(await page.locator('.calendar-education a[href="/blog/en/contribucion-estimada-puerto-rico/"]').count(),1);
          await toggle();
          assert.equal(await page.locator('html').getAttribute('lang'),'es');

        }
        if (groups.includes('agenda')) {
          await view("agenda");
          await page.locator('[data-agenda-range="year"]').click();
          const cards = page.locator('#deadlineList .deadline-card');
          const rows = await cards.allTextContents();
          assert.ok(rows.length > 10, 'Annual view is not truncated');
          assert.match(rows[0], /ene.*2027.*Venció hace/);
          assert.match(rows.at(-1), /dic.*2027/);
          await page.locator('#calendarAgency').selectOption('Hacienda PR');
          assert.ok(await cards.count() > 10);
          assert.ok((await cards.locator('.deadline-meta > span:first-child').allTextContents()).every(x=>x.includes('Hacienda PR')));
          await page.locator('[data-agenda-range="7"]').evaluate(x=>x.click());
          assert.ok(await cards.count() <= 10);
          assert.equal(await cards.locator('.overdue').count(),0);
          await page.locator('[data-agenda-range="month"]').evaluate(x=>x.click());
          assert.ok((await cards.locator('.deadline-date').allTextContents()).every(x=>/jul.*2027/.test(x)));
          await page.locator('[data-agenda-range="year"]').evaluate(x=>x.click());
          await view('calendar');
          for(let i=0;i<6;i++) await page.locator('#calendarNextMonth').click();
          await view('agenda');
          const annual = await cards.locator('.deadline-date').allTextContents();
          assert.ok(annual.length > 10 && annual.every(x=>x.includes('2028')));
        }
        console.log('PASS calendar/agenda at width',width);
      }
      if (groups.includes('ics')) {
        if (page.url().startsWith(origin)) await page.evaluate(()=>localStorage.removeItem('sl_tax_calendar_display_v1'));
        await get(calendar);
        await page.locator('#calendarMonthGrid [data-calendar-day="2027-7-20"]').click();
        async function readDownload(button) {
          const [d] = await Promise.all([page.waitForEvent('download'),button.click()]);
          return { name:d.suggestedFilename(), data:await fs.readFile(await d.path(),'utf8') };
        }
        const single = await readDownload(page.locator('.calendar-ics-single').first());
        assert.match(single.name,/\.ics$/);
        assert.equal((single.data.match(/BEGIN:VEVENT/g)||[]).length,1);
        assert.match(single.data,/DTSTART;VALUE=DATE:20270720/);
        await page.locator('#calendarAgency').selectOption('Hacienda PR');
        const bulk = await readDownload(page.locator('#calendarExportMonth'));
        assert.equal(bulk.name,'sl-accounting-2027-07.ics');
        assert.ok((bulk.data.match(/BEGIN:VEVENT/g)||[]).length > 1);
        assert.ok([...bulk.data.matchAll(/DTSTART;VALUE=DATE:(\d+)/g)].every(x=>/^202707/.test(x[1])));
        const summaries = [...bulk.data.replace(/\r\n /g,'').matchAll(/^SUMMARY:(.*)$/gm)];
        assert.ok(summaries.length > 1 && summaries.every(x=>x[1].includes('Hacienda PR')));
        console.log('PASS individual and monthly filtered ICS at width',width);
      }
      if (groups.includes('prefs')) {
        await get(calendar);
        await page.locator('#calendarAgency').selectOption('Hacienda PR');
        await page.locator('#calendarTaxpayer').selectOption('Negocio');
        await view('agenda');
        await page.locator('[data-agenda-range="year"]').click();
        const stored = await page.evaluate(()=>JSON.parse(localStorage.getItem('sl_tax_calendar_display_v1')));
        assert.deepEqual(stored,{agency:'Hacienda PR',taxpayer:'Negocio',range:'year',view:small?'agenda':'calendar'});
        await get(calendar);
        assert.equal(await page.locator('#calendarAgency').inputValue(),'Hacienda PR');
        assert.equal(await page.locator('#calendarTaxpayer').inputValue(),'Negocio');
        assert.equal(await page.locator('[data-agenda-range="year"]').getAttribute('aria-pressed'),'true');
        const expected = await page.locator('#deadlineList .deadline-card').allTextContents();
        assert.ok(expected.length > 0 && expected.every(x=>x.includes('Hacienda PR') && x.includes('Negocio')));
        await page.evaluate(()=>localStorage.setItem('sl_tax_calendar_display_v1','{"view":"unsupported","taxpayer":"unsupported","agency":"unsupported","range":"unsupported"}'));
        await get(calendar);
        assert.equal(await page.locator('#calendarAgency').inputValue(),'all');
        assert.equal(await page.locator('[data-agenda-range="7"]').getAttribute('aria-pressed'),'true');
        assert.equal(await page.locator('[data-tax-calendar]').getAttribute('data-calendar-view'),'calendar');
        console.log('PASS allowlisted display preferences and fallback at width',width);
      }
      if (groups.includes('analytics') || groups.includes('landing')) {
        await get(planillas);
        const main = page.locator('main');
        assert.match(await main.locator('h1').innerText(),/Preparación de planillas/);
        const events = await page.evaluate(() => {
          const results=[];
          window.gtag=(...x)=>results.push(x);
          const links = [...document.querySelectorAll('main a[href^="https://wa.me/"]')];
          links.forEach(a=>{a.addEventListener('click',e=>e.preventDefault(),{once:true});a.click();});
          const form = document.querySelector('main a[href="/contacto/#solicitud"]'); form.addEventListener('click',e=>e.preventDefault(),{once:true});form.click();
          return results;
        });
        const wa = events.filter(x=>x[1]==='whatsapp_click');
        assert.equal(wa.length,5);
        assert.ok(wa.every(x=>x[2].landing_intent==='tax_preparation'));
        assert.deepEqual(wa.map(x=>x[2].customer_category).filter(Boolean), ['individuos','cuenta_propia','negocios']);
        assert.equal(wa.filter(x=>x[2].cta_location==='service_card').length,3);
        assert.ok(events.some(x=>x[1]==='cta_click'));
        assert.ok(wa.every(x=>!('href' in x[2]) && !('message' in x[2])));
        console.log('PASS landing analytics at width',width);
        if (groups.includes('landing')) {
        await toggle();
        assert.equal(await page.locator('html').getAttribute('lang'),'en');
        assert.match(await main.locator('h1').innerText(),/Tax return preparation/);
        for(const t of ['Freelancers and professional services','When is my return due?','Do not send Social Security','request an initial assessment']){
          assert.ok((await main.innerText()).toLowerCase().includes(t.toLowerCase()), t);
        }
        assert.match(new URL(await main.locator('a[href^="https://wa.me/"]').first().getAttribute('href')).searchParams.get('text'),/Hello|Hi/i);
        await get(planillas);
        assert.equal(await page.locator('html').getAttribute('lang'),'en');
        await toggle();
        assert.equal(await page.locator('html').getAttribute('lang'),'es');
        assert.match(new URL(await main.locator('a[href^="https://wa.me/"]').first().getAttribute('href')).searchParams.get('text'),/Hola/);
        console.log('PASS landing language at width',width);
        }
      }
      if (groups.includes('blog')) {
        await page.addInitScript(()=>localStorage.setItem('sl_lang','en'));
        await get('/blog/planilla-senior-puerto-rico-2026/');
        assert.match(await page.locator('html').getAttribute('lang'),/^es/);
        assert.equal(await page.locator('#langToggle').isVisible(),false);
        assert.equal(await page.locator('.lang-mob-only').isVisible(),false);
        await get('/blog/retencion-en-el-origen-puerto-rico/');
        await Promise.all([page.waitForURL('**/blog/en/retencion-en-el-origen-puerto-rico/'),toggle()]);
        assert.match(await page.locator('html').getAttribute('lang'),/^en/);
        await Promise.all([page.waitForURL('**/blog/retencion-en-el-origen-puerto-rico/'),toggle()]);
        assert.match(await page.locator('html').getAttribute('lang'),/^es/);
        console.log('PASS published blog language variants at width',width);
      }
      if (groups.includes('promo')) {
        await get('/');
        await page.evaluate(() => window.scrollTo(0, 400));
        await page.clock.fastForward(17000);
        assert.equal(await page.locator('.relief-popup').count(),0);
        await get('/herramientas/calculadora-alivio-contributivo-2025/');
        assert.match(await page.locator('.tool-hero').innerText(),/Referencia histórica|Historical reference/);
        assert.equal(await page.locator('#reliefCalculator').count(),1);
        console.log('PASS no outdated popup and archive notice at width',width);
      }
      if (groups.includes('menu') && width === 390) {
        await get('/');
        const menu = page.locator('.menu-toggle');
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        const nav = await menu.getAttribute('aria-controls');
        assert.equal(await page.locator('#'+nav).count(),1);
        await menu.focus();
        await page.keyboard.press('Space');
        assert.equal(await menu.getAttribute('aria-expanded'),'true');
        await page.locator('#'+nav+' a').first().focus();
        await page.keyboard.press('Escape');
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        assert.ok(await menu.evaluate(el=>document.activeElement===el));
        console.log('PASS mobile menu keyboard open/close and focus');
      }
      if (groups.includes('links')) {
        await get('/servicios/');
        assert.equal(await page.locator('.svc a[href="/planillas-puerto-rico/"]').count(),1);
        await get('/contable-en-puerto-rico/');
        assert.equal(await page.locator('a[href="https://tally.so/r/kdJ6rM"]').count(),1);
        await get('/contabilidad-mensual-corporaciones/');
        const before = await page.locator('html').getAttribute('lang');
        await toggle();
        assert.match(await page.locator('html').getAttribute('lang'),before.startsWith('es') ? /^en/ : /^es/);
        console.log('PASS service links, form fallback and corporate English toggle',width);
      }
      await page.close();
    }
  } finally { await browser.close(); }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
