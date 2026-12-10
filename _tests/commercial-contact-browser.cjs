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
const calls = ['whatsapp_click','email_click','phone_click','contact_form_open','contact_form_submit'];

async function fixture(browser,options={}) {
  const page = await browser.newPage({
    viewport:{width:options.width||390,height:900},
    javaScriptEnabled:options.js!==false,
    userAgent:options.ua||windows, hasTouch:options.touch||false, isMobile:options.touch||false,
    reducedMotion:options.motion||'reduce',
  });
  const external = [];
  await page.addInitScript(({lang,touch,denied})=>{
    if(touch) Object.defineProperty(navigator,'maxTouchPoints',{value:5});
    if(lang) { try { localStorage.setItem('sl_lang',lang); } catch {} }
    Object.defineProperty(navigator,'clipboard',{value:{
      async writeText(value) { if(denied) throw Error('Denied'); else window.slCopied=value; }
    }});
    if(denied) document.execCommand=()=>false;
  },{lang:options.language,touch:options.touch,denied:options.denied});
  await page.route('**/*',async route=>{
    const address = new URL(route.request().url());
    if (address.origin!==origin) {
      external.push(address);
      return route.abort();
    }
    if (!process.env.SL_CURL_REPLAY) return route.continue();
    const mime={document:'text/html; charset=utf-8',script:'text/javascript; charset=utf-8',stylesheet:'text/css; charset=utf-8',font:'font/woff2'};
    if (process.env.SL_VERIFY) address.searchParams.set('sl_test',process.env.SL_VERIFY);
    const {stdout:body}=await exec('curl',['-fsSL','--max-time','18',address.href],{maxBuffer:8*1024*1024,encoding:'buffer'});
    return route.fulfill({body,contentType:address.pathname.endsWith('.css')?'text/css; charset=utf-8':mime[route.request().resourceType()]});
  });
  const goto=path=>page.goto(origin+path,{waitUntil:'load'});
  const capture=()=>page.evaluate(() => {
    window.slEvents=[];
    window.gtag=(...event)=>window.slEvents.push(event);
    document.addEventListener('sl:contact-open',event=>window.slOpen=event.detail);
  });
  const events=()=>page.evaluate(names=>window.slEvents.filter(item=>names.includes(item[1])),calls);
  return {page,external,goto,capture,events};
}
function assertPrivate(params) {
  assert.ok(Object.keys(params).every(k => ['page_path','contact_method','cta_location','landing_intent','requested_service'].includes(k)));
  assert.doesNotMatch(JSON.stringify(params), /@|wa\.me|Hola|Hello|consulta inicial|%20|https:|178796/i);
}
async function suppress(link) {
  await link.evaluate(node=>node.addEventListener('click',event=>event.preventDefault(),{once:true}));
}
async function choices(a, selector, expected, openingLocation, motion='reduce') {
  const {page}=a;
  const source=page.url();
  const launch=page.locator(selector).first();
  assert.equal(await launch.getAttribute('aria-haspopup'),'dialog');
  await launch.click();
  const dialog=page.getByRole('dialog');
  assert.ok(await dialog.isVisible());
  assert.equal(page.url(),source);
  assert.deepEqual(await a.events(), []);
  assert.equal(await page.evaluate(()=>window.slOpen.location),openingLocation);
  if (expected) assert.equal(await dialog.locator('.sl-universal-contact-preferred').getAttribute('data-contact-method'),expected);
  else assert.equal(await dialog.locator('.sl-universal-contact-preferred').count(),0);
  const routes=Object.fromEntries(await dialog.locator('.sl-universal-contact-action')
    .evaluateAll(nodes=>nodes.map(n=>[n.parentElement.dataset.contactMethod,n.getAttribute('href')])));
  assert.deepEqual(Object.keys(routes).sort(),['email','form','phone','whatsapp']);
  assert.equal(routes.phone,'tel:+17879617041');
  assert.equal(routes.form,'https://accountingsl.com/contacto/#solicitud');
  if (motion==='reduce') assert.equal(await dialog.evaluate(n=>getComputedStyle(n).animationName),'none');
  return {launch,dialog,routes};
}
(async()=>{
  const browser=await engine.launch(launch);
  try {
    for (const device of [
      {label:'desktop narrow',path:monthly+'?private-ignored=fake',selector:'main [data-track-label="propuesta_mensual"]',width:410,language:'en',recommended:'email',intent:'monthly',method:'email',landing:'monthly_accounting',loc:'hero'},
      {label:'iPhone',path:late,selector:'main [data-sl-contact="late"]',width:390,ua:iphone,touch:true,recommended:'whatsapp',intent:'late',method:'whatsapp',landing:'back_filings',loc:'service_card'},
      {label:'small iPhone',path:tax,selector:'main [data-track-label="planillas_evaluacion"]',width:320,ua:iphone,touch:true,recommended:'whatsapp',intent:'tax',method:'phone',landing:'tax_preparation',loc:'hero',denied:true},
      {label:'iPadOS desktop UA',path:tax,selector:'main [data-track-label="planillas_evaluacion"]',width:1024,ua:ipad,touch:true,intent:'tax',method:'form',landing:'tax_preparation',loc:'hero'},
      {label:'hybrid',path:tax,selector:'main [data-track-label="planillas_evaluacion"]',width:980,ua:windows,touch:true,intent:'tax',method:'email',landing:'tax_preparation',loc:'hero'},
      {label:'unknown touch',path:'/',selector:'#situaciones [data-sl-contact="late"]',width:390,ua:'Unknown/1.0',touch:true,intent:'late',method:'phone',landing:'general',loc:'service_card'},
    ]) {
      const a=await fixture(browser,device);
      await a.goto(device.path);
      await a.capture();
      assert.equal(await a.page.locator('.sl-contact-alternative,[data-sl-contact="choose"]').count(),0);
      const {dialog,launch,routes}=await choices(a,device.selector,device.recommended,device.loc);
      const mail=new URL(routes.email);
      assert.equal(mail.protocol,'mailto:');
      assert.equal(mail.pathname,'s.lopez@accountingsl.com');
      assert.ok(mail.searchParams.get('subject'));
      assert.ok(mail.searchParams.get('body'));
      assert.doesNotMatch(JSON.stringify(routes),/private-ignored|fake/);
      const wa=new URL(routes.whatsapp);
      assert.equal(wa.origin,'https://wa.me');
      assert.equal(wa.pathname,'/17879617041');
      assert.ok(wa.searchParams.get('text'));
      if(device.intent==='monthly') {
        assert.equal(mail.searchParams.get('subject'),'Monthly accounting inquiry');
        assert.equal(mail.searchParams.get('body'),'Hi, I would like to ask about monthly accounting.');
      }
      if(device.intent==='late') assert.match(wa.searchParams.get('text'),/obligaciones atrasadas/);
      const box=await dialog.boundingBox();
      assert.ok(box.x>=0&&box.x+box.width<=device.width+1);
      if(device.width<=700) assert.ok(box.y+box.height>=898);
      if(device.denied) {
        await dialog.locator('.sl-universal-contact-copy').click();
        assert.equal(await a.page.evaluate(()=>getSelection().toString()),'+1 (787) 961-7041');
        assert.deepEqual(await a.events(),[]);
      }
      const choice=dialog.locator('[data-contact-method="'+device.method+'"] > a');
      await suppress(choice);
      await choice.click();
      const expectedName={email:'email_click',whatsapp:'whatsapp_click',phone:'phone_click',form:'contact_form_open'}[device.method];
      const events=await a.events();
      assert.deepEqual(events,[['event',expectedName,{page_path:new URL(a.page.url()).pathname,contact_method:device.method,
        cta_location:device.loc,landing_intent:device.landing,requested_service:device.intent}]]);
      assertPrivate(events[0][2]);
      await a.page.keyboard.press('Escape');
      assert.equal(await dialog.count(),0);
      assert.ok(await launch.evaluate(el=>el===document.activeElement));
      assert.ok(!a.external.some(url=>url.hostname==='wa.me'||url.hostname==='api.whatsapp.com'));
      if(device.path==='/') {
        assert.equal(await launch.getAttribute('href'),'/contacto/');
        assert.equal(await a.page.locator('main a[href="/clientes-atrasados/"]').first().getAttribute('data-sl-contact'),null);
      }
      await a.page.close();
      console.log('PASS universal contact',device.label);
    }
    {
      const a=await fixture(browser,{width:1440});
      await a.goto(tax);
      await a.capture();
      const wa=a.page.locator('a[data-track-label="individuos"][href^="https://wa.me/"]');
      assert.equal(await wa.getAttribute('data-sl-contact'),null);
      await suppress(wa);
      await wa.click();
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
      await a.page.locator('main [data-track-label="propuesta_mensual"][data-sl-contact="monthly"]').first().click();
      await route;
      assert.ok(await a.page.locator('.sl-contact-channel-row a[href^="mailto:"]').isVisible());
      assert.ok(await a.page.locator('.sl-contact-channel-row a[href^="https://wa.me/"]').isVisible());
      await a.page.close();
    }
    console.log('PASS legacy direct routes, native tax taxonomy, Tally and no-JS authored fallback');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
