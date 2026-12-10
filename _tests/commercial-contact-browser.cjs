'use strict';
const assert = require('node:assert/strict');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { chromium, webkit } = require('playwright');
const exec = promisify(execFile);
const origin = process.env.SL_ORIGIN || 'http://127.0.0.1:4185';
const engine = process.env.SL_ENGINE === 'webkit' ? webkit : chromium;
const launch = engine === chromium ? { args:['--no-sandbox'] } : {};
if (process.env.SL_CHROMIUM && engine === chromium) launch.executablePath = process.env.SL_CHROMIUM;
const windows = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/160.0.0.0 Safari/537.36';
const ipad = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.5 Safari/605.1.15';
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Version/18.5 Mobile Safari/605.1.15';
const tax = '/planillas-puerto-rico/';
const monthly = '/contabilidad-mensual-corporaciones/';
const late = '/clientes-atrasados/';
const recognizable = ['whatsapp_click','email_click','contact_form_open','contact_form_submit'];

async function fixture(browser,options={}) {
  const page = await browser.newPage({
    viewport:{width:options.width||390,height:900},
    javaScriptEnabled:options.js!==false,
    userAgent:options.ua||windows, hasTouch:options.touch||false, isMobile:options.touch||false,
    reducedMotion:'reduce',
  });
  const external = [];
  if (options.touch) await page.addInitScript(() => Object.defineProperty(navigator,'maxTouchPoints',{value:5}));
  if (options.language) await page.addInitScript(lang => {
    try { localStorage.setItem('sl_lang',lang); } catch {}
  },options.language);
  await page.route('**/*',async route=>{
    const address = new URL(route.request().url());
    if (address.origin!==origin) {
      external.push(address);
      return route.abort();
    }
    const patch=options.captureDirect && /\/assets\/js\/contact-routing\.js$/.test(address.pathname);
    if (!patch && !process.env.SL_CURL_REPLAY) return route.continue();
    const mime={document:'text/html; charset=utf-8',script:'text/javascript; charset=utf-8',stylesheet:'text/css; charset=utf-8',font:'font/woff2'};
    if (process.env.SL_VERIFY) address.searchParams.set('sl_test',process.env.SL_VERIFY);
    let {stdout:body}=await exec('curl',['-fsSL','--max-time','18',address.href],{maxBuffer:8*1024*1024,encoding:'buffer'});
    if(patch) {
      // Stop only the last step for assertions; neither a browser nor the OS opens apps.
      const code=body.toString('utf8');
      assert.ok(code.includes('window.location.assign(links[method]);'));
      body=Buffer.from(code.replace('window.location.assign(links[method]);','window.slTestDirect = links[method];'));
    }
    return route.fulfill({body,contentType:address.pathname.endsWith('.css')?'text/css; charset=utf-8':mime[route.request().resourceType()]});
  });
  const goto=path=>page.goto(origin+path,{waitUntil:'load'});
  const capture=()=>page.evaluate(() => {
    window.slEvents=[];
    window.gtag=(...event)=>window.slEvents.push(event);
  });
  const events=()=>page.evaluate(names=>window.slEvents.filter(item=>names.includes(item[1])),recognizable);
  return {page,external,goto,capture,events};
}
function assertPrivate(params) {
  assert.ok(Object.keys(params).every(k => ['page_path','contact_method','cta_location','landing_intent','requested_service'].includes(k)));
  assert.doesNotMatch(JSON.stringify(params), /@|wa\.me|Hola|Hello|consulta inicial|%20|https:/i);
}
async function action(page, selector) { await page.locator(selector).first().click(); }

(async()=>{
  const browser=await engine.launch(launch);
  try {
    {
      // A desktop in a narrow window still uses email; intent and language come from the CTA/page.
      const a=await fixture(browser,{width:410, language:'en',captureDirect:true});
      await a.goto(monthly+'?neverForward=input-should-not-leak');
      await a.capture();
      await action(a.page,'main [data-track-label="propuesta_mensual"][data-sl-contact="monthly"]');
      const target = new URL(await a.page.evaluate(()=>window.slTestDirect));
      assert.equal(target.protocol,'mailto:');
      assert.equal(target.pathname,'s.lopez@accountingsl.com');
      assert.equal(target.searchParams.get('subject'),'Monthly accounting inquiry');
      assert.equal(target.searchParams.get('body'),'Hi, I would like to ask about monthly accounting.');
      assert.doesNotMatch(target.href,/neverForward|input-should-not-leak/);
      const event = await a.events();
      assert.deepEqual(event,[['event','email_click',{page_path:monthly,contact_method:'email',cta_location:'hero',
        landing_intent:'monthly_accounting',requested_service:'monthly'}]]);
      assertPrivate(event[0][2]);
      assert.equal(await a.page.evaluate(()=>window.slEvents.filter(x=>x[1]==='cta_click'&&x[2].event_label==='propuesta_mensual').length),1);
      await a.page.close();
    }
    {
      const a=await fixture(browser,{width:390, ua:iphone,touch:true,captureDirect:true});
      await a.goto(late);
      await a.capture();
      await action(a.page,'main a[data-sl-contact="late"]');
      const target=new URL(await a.page.evaluate(()=>window.slTestDirect));
      assert.equal(target.origin,'https://wa.me');
      assert.equal(target.pathname,'/17879617041');
      assert.equal(target.searchParams.get('text'),'Hola, quisiera coordinar una evaluación de obligaciones atrasadas.');
      const e=await a.events();
      assert.equal(e.length,1);
      assert.equal(e[0][1],'whatsapp_click');
      assert.equal(e[0][2].requested_service,'late');
      assert.equal(e[0][2].landing_intent,'back_filings');
      assert.equal(e[0][2].contact_method,'whatsapp');
      assertPrivate(e[0][2]);
      await a.page.close();
    }
    {
      const a=await fixture(browser,{width:390,ua:iphone,touch:true,captureDirect:true});
      await a.goto('/');
      await a.capture();
      const named=a.page.locator('#inicio [data-track-label="ponerme_al_dia"]');
      assert.equal(await named.getAttribute('href'),'/clientes-atrasados/');
      await named.click();
      assert.equal(new URL(await a.page.evaluate(()=>window.slTestDirect)).origin,'https://wa.me');
      assert.equal((await a.events())[0][2].requested_service,'late');
      assert.equal(await a.page.locator('[data-track-label="ver_casos_atrasos"]').getAttribute('data-sl-contact'),null);
      await a.page.close();
    }
    for (const [ua,width] of [[ipad,1024],[windows,768],['Unknown/1.0',320]]) {
      const a=await fixture(browser,{width,ua,touch:true});
      await a.goto(tax);
      await a.capture();
      const anchor=a.page.locator('main a[data-track-label="planillas_evaluacion"]');
      await anchor.click();
      const d=a.page.getByRole('dialog');
      assert.ok(await d.isVisible());
      assert.deepEqual(await a.events(), []);
      assert.equal(await d.locator('.sl-contact-dialog-form').getAttribute('href'),'https://accountingsl.com/contacto/#solicitud');
      assert.equal(await d.locator('a[href^="mailto:"]').count(),1);
      assert.equal(await d.locator('a[href^="https://wa.me/"]').count(),1);
      assert.equal(await d.locator('.sl-contact-dialog-secondary a').count(),1);
      const noSend=link=>link.evaluate(node=>node.addEventListener('click',e=>e.preventDefault(),{once:true}));
      const email=d.locator('a[href^="mailto:"]');
      await noSend(email);
      await email.click();
      const e=await a.events();
      assert.equal(e.length,1);
      assert.equal(e[0][1],'email_click');
      assert.equal(e[0][2].requested_service,'tax');
      assert.equal(e[0][2].cta_location,'hero');
      assertPrivate(e[0][2]);
      await a.page.keyboard.press('Escape');
      assert.equal(await d.count(),0);
      assert.equal(await anchor.evaluate(el=>el===document.activeElement),true);
      const alternative=a.page.locator('main a[data-sl-contact="choose"][data-sl-contact-intent="tax"]').first();
      await alternative.click();
      assert.ok(await d.isVisible());
      const form=d.locator('.sl-contact-dialog-form');
      await noSend(form);
      await form.click();
      assert.deepEqual((await a.events()).map(item=>item[1]),['email_click','contact_form_open']);
      assert.equal(a.external.filter(url=>url.host==='wa.me').length,0);
      await a.page.close();
    }
    {
      const a=await fixture(browser,{width:1440,captureDirect:true});
      await a.goto(tax);
      await a.capture();
      // Explicit WhatsApp is intentionally not adapted. Its historic audience taxonomy survives.
      const wa=a.page.locator('a[data-track-label="individuos"][href^="https://wa.me/"]');
      assert.equal(await wa.getAttribute('data-sl-contact'),null);
      await wa.evaluate(node=>{node.addEventListener('click',event=>event.preventDefault(),{once:true});node.click();});
      const e=await a.events();
      assert.equal(e.length,1);
      assert.equal(e[0][1],'whatsapp_click');
      assert.equal(e[0][2].customer_category,'individuos');
      assert.equal(await a.page.locator('.nav-links a[href="/contacto/"]').getAttribute('data-sl-contact'),null);
      await a.goto('/contacto/');
      assert.equal(await a.page.locator('.sl-contact-channel-row a').count(),3);
      assert.equal(await a.page.locator('iframe[data-tally-src]').count(),1);
      assert.match(await a.page.locator('iframe[data-tally-src]').getAttribute('data-tally-src'),/^https:\/\/tally\.so\/embed\/kdJ6rM\?/);
      await a.page.close();
    }
    {
      const a=await fixture(browser,{width:390,js:false});
      await a.goto(monthly);
      const route = a.page.waitForURL('**/contacto/');
      await action(a.page,'main [data-track-label="propuesta_mensual"][data-sl-contact="monthly"]');
      await route;
      assert.ok(await a.page.locator('.sl-contact-channel-row a[href^="mailto:"]').isVisible());
      assert.ok(await a.page.locator('.sl-contact-channel-row a[href^="https://wa.me/"]').isVisible());
      await a.page.close();
    }
    console.log('PASS commercial contact: desktop, iPhone, tablets, hybrid/unknown, opt-out, GA parity, keyboard, unchanged Tally and no-JS fallback.');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
