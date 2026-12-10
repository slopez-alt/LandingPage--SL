'use strict';
const assert = require('node:assert/strict');
const {execFile} = require('node:child_process');
const {promisify} = require('node:util');
const {chromium,webkit} = require('playwright');
const exec=promisify(execFile);
const origin=process.env.SL_ORIGIN || 'http://127.0.0.1:4185';
const widths=(process.env.SL_WIDTHS||'320,390,768,1440').split(',').map(Number);
const engine=process.env.SL_ENGINE==='webkit'?webkit:chromium;
const opts=engine===chromium?{args:['--no-sandbox']}:{};
if(engine===chromium&&process.env.SL_CHROMIUM)opts.executablePath=process.env.SL_CHROMIUM;
(async()=>{
 const browser=await engine.launch(opts);
 try{
  for(const width of widths){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   await page.route('**/*',async route=>{
    const url=new URL(route.request().url());if(url.origin!==origin)return route.abort();
    if(!process.env.SL_CURL_REPLAY)return route.continue();
    if(process.env.SL_VERIFY)url.searchParams.set('sl_test',process.env.SL_VERIFY);
    const type=route.request().resourceType();
    const mime={document:'text/html; charset=utf-8',script:'text/javascript',stylesheet:'text/css',font:'font/woff2'};
    try{
     const {stdout:body}=await exec('curl',['-fsSL','--max-time','15',url.href],{maxBuffer:6*1024*1024,encoding:'buffer'});
     return route.fulfill({body,contentType:url.pathname.endsWith('.css')?'text/css':mime[type]});
    }catch{return route.abort();}
   });
   await page.goto(origin+'/',{waitUntil:'load'});
   const h=page.locator('main h1');const hero=page.locator('main #inicio');
   const cta=hero.locator('[data-track-label="revisar_cumplimiento"]');
   assert.match(await h.innerText(),/Contabilidad y cumplimiento con claridad/);
   assert.equal(await hero.locator('.hero-guidance svg').count(),1);
   assert.equal(await page.locator('link[href*="home-sl.css"]').count(),0);
   assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://accountingsl.com/');
   assert.equal(await page.locator('header [data-nav-group]').count(),3);
   assert.equal(await page.locator('.sl-whatsapp-row a').evaluate(el=>getComputedStyle(el).position),'static');
   assert.match(await page.locator('main #servicios').innerText(),/\$275[\s\S]*\$425[\s\S]*\$695/);
   assert.equal(await cta.getAttribute('href'),'/contacto/');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.ok(await page.locator('main a[href="/planillas-puerto-rico/"]').count()>0);
   const faq=page.locator('main summary').first();await faq.focus();
   await page.keyboard.press('Enter');assert.ok(await faq.evaluate(n=>n.parentElement.open));
   await page.locator('#langToggle').click();
   assert.equal(await page.locator('html').getAttribute('lang'),'en');
   assert.match(await h.innerText(),/Accounting and compliance with clarity/);
   await page.locator('#langToggle').click();
   const route=page.waitForURL('**/contacto/');await cta.click();await route;
   console.log('PASS Home restaurado, precios, idiomas, FAQ, navegación y contacto:',width);
   await page.close();
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
