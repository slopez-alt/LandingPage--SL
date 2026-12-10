const {chromium,webkit,devices}=require('playwright');
const {promisify}=require('node:util'); const exec=promisify(require('node:child_process').execFile);
const A=require('node:assert/strict');
const r=process.env.SL_ORIGIN||'http://127.0.0.1:4185', marker=process.env.SL_VERIFY||'release';
const cache=new Map();
async function local(route){
 const u=new URL(route.request().url());
 if(u.origin!==r)return route.abort();
 if(!process.env.SL_CURL_REPLAY)return route.continue();
 if(process.env.SL_VERIFY)u.searchParams.set('sl_test',marker);
 if(!cache.has(u.href))cache.set(u.href,exec('curl',['-fsSL','--max-time','17',u.href],{maxBuffer:8*1024*1024,encoding:'buffer'}));
 try{
  const {stdout:body}=await cache.get(u.href);
  const mime={'.webp':'image/webp','.svg':'image/svg+xml','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png'};
  const ext=u.pathname.match(/\.[a-z0-9]+$/i)?.[0];
  return route.fulfill({body,contentType:mime[ext]||'text/html; charset=utf-8'});
 }catch{return route.abort()}
}
(async()=>{
 const web=process.env.SL_ENGINE==='webkit', b=web?await webkit.launch():await chromium.launch({executablePath:process.env.SL_CHROMIUM,args:['--no-sandbox']});
 try{
  for(const w of (process.env.SL_WIDTHS||'320,390,768,1024,1440').split(',').map(Number)){
   const options=w<650?{...devices['iPhone 13'],hasTouch:true}:{userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/160.0.0.0 Safari/537.36'};
   const p=await b.newPage({...options,viewport:{width:w,height:900},reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',local);
   await p.goto(r+'/',{waitUntil:'load'});
   A.equal(await p.locator('link[rel="canonical"]').getAttribute('href'),'https://accountingsl.com/');
   A.equal(await p.locator('header [data-nav-group]').count(),3);
   A.equal(await p.locator('main [data-hero-choice]').count(),0);
   A.equal(await p.locator('main h1').count(),1);
   A.equal(await p.locator('main #inicio svg.corriente-renewed').count(),1);
   A.ok(await p.locator('main #inicio .lead').evaluate(e=>getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)'));
   A.equal(await p.locator('main #inicio').evaluate(e=>getComputedStyle(e).paddingTop),'0px');
   A.equal(await p.locator('main #para-quien').count(),1);
   A.equal(await p.locator('meta[name="robots"][content*="noindex"]').count(),0);
   A.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   A.equal(await p.getByText('Otro medio de contacto',{exact:true}).count(),0);
   A.equal(await p.getByRole('dialog').count(),0);
   A.match(await p.locator('main').innerText(),/\$275[\s\S]*\$425[\s\S]*\$695/);
   A.match(await p.locator('main').innerText(),/Bachillerato en Contabilidad/);
   A.equal(await p.locator('main [role="tab"]').count(),3);
   const tabs=p.locator('main [role="tab"]');
   await tabs.nth(1).click();
   A.equal(await tabs.nth(1).getAttribute('aria-selected'),'true');
   const nav=await p.locator('header .menu-toggle').isVisible();
   if(nav){
    await p.locator('header .menu-toggle').click();
    A.ok(await p.locator('#site-primary-navigation').isVisible());
    await p.keyboard.press('Escape');
   }
   const faq=p.locator('#preguntas summary').first();
   await faq.focus(); await p.keyboard.press('Enter');
   A.ok(await faq.evaluate(el=>el.parentElement.open));
   const photo=p.locator('main .portrait img');
   await photo.scrollIntoViewIfNeeded();await p.waitForFunction(()=>document.querySelector('main .portrait img')?.naturalWidth>0);
   A.ok(await photo.evaluate(img=>img.naturalWidth>0));
   const h1 = await p.locator('main h1').innerText();
   const cta=p.locator('#inicio [data-sl-contact]').first();
   const ctaBox=await cta.boundingBox();
   A.ok(ctaBox.height>=40&&ctaBox.y+ctaBox.height<900);
   await p.evaluate(()=>{window.releaseEvents=[];window.gtag=(...x)=>window.releaseEvents.push(x);});
   await cta.click();
   const d=p.getByRole('dialog'); await d.waitFor({state:'visible'}); A.equal(await d.locator('a').count(),4);
   A.equal(await d.locator('.sl-universal-contact-preferred').getAttribute('data-contact-method'),w<650?'whatsapp':'email');
   A.equal(await d.locator('a[href^="tel:"]').getAttribute('href'),'tel:+17879617041');
   A.ok(await d.getByRole('button',{name:'Copiar el número de teléfono'}).isVisible());
   await p.keyboard.press('Escape');await d.waitFor({state:'hidden'});
   await p.locator('#langToggle').click(); A.equal(await p.locator('html').getAttribute('lang'),'en');
   A.notEqual(await p.locator('main h1').innerText(),h1);
   await cta.click(); await d.getByRole('link',{name:'Send an email'}).waitFor();
   await d.getByRole('button',{name:'Close',exact:true}).click();await d.waitFor({state:'hidden'});
   const vis=await p.locator('main blockquote:visible').count();
   if(w>=1024)A.ok(vis>=3);
   A.deepEqual(errors,[]);
   console.log('PASS',web?'WebKit':'Chromium',w,'visible quotes',vis);
   await p.close();
  }
  const no=await b.newPage({javaScriptEnabled:false});
  await no.route('**/*',local);
  await no.goto(r+'/',{waitUntil:'load'});
  for(const s of ['/planillas-puerto-rico/','/contabilidad-mensual-corporaciones/','/clientes-atrasados/','/contacto/'])
   A.ok(await no.locator('main a[href="'+s+'"]:visible').count()>0,s);
  console.log('PASS no-JS commercial paths');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
