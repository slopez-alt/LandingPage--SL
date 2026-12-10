(() => {
 const root=document.querySelector('#sl-home-d');
 if(!root)return;
 const tabs=Array.from(root.querySelectorAll('[role=tab]'));
 const tablist=root.querySelector('[role=tablist]');
 const select=(index,focus=false)=>tabs.forEach((t,i)=>{
  const on=i===index; t.tabIndex=on?0:-1; t.setAttribute('aria-selected',String(on));
  document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
  if(on&&focus)t.focus();
 });
 tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>select(i));
  t.addEventListener('keydown',e=>{
   const next={ArrowDown:(i+1)%tabs.length,ArrowRight:(i+1)%tabs.length,ArrowUp:(i+tabs.length-1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
   if(next!==undefined){e.preventDefault(); select(next,true);}
  });
 });
 select(0);
 const quotes=Array.from(root.querySelectorAll('[data-quote]'));
 const controls=root.querySelector('.quote-actions');
 const viewport=matchMedia('(min-width:881px)');
 let current=0;
 const show=(delta=0)=>{
  current=(current+delta+quotes.length)%quotes.length;
  quotes.forEach((item,i)=>item.hidden=!viewport.matches&&i!==current);
  controls.hidden=viewport.matches;
  root.querySelector('#quote-number').textContent=(current+1)+' / '+quotes.length;
 };
 root.querySelector('#prev').addEventListener('click',()=>show(-1));
 root.querySelector('#next').addEventListener('click',()=>show(1));
 viewport.addEventListener('change',()=>show());
 show();
 const sync=()=>{
  const en=document.documentElement.lang.startsWith('en');
  root.querySelectorAll('[data-href-en][data-href-es]').forEach(link=>link.setAttribute('href',en?link.dataset.hrefEn:link.dataset.hrefEs));
  if(tablist)tablist.setAttribute('aria-label',en?'Service routes':'Rutas de servicio');
 };
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 sync();
 const art=root.querySelector('.hero-gallery-stage');
 if(art){
  const surface=art.closest('.hero-gallery');
  const movable=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const reset=()=>{surface.style.removeProperty('--hero-x');surface.style.removeProperty('--hero-y');};
  art.addEventListener('pointermove',event=>{
   if(!movable.matches||event.pointerType!=='mouse')return;
   const rect=art.getBoundingClientRect();
   surface.style.setProperty('--hero-x',((event.clientX-rect.left-rect.width/2)/rect.width*14).toFixed(2)+'px');
   surface.style.setProperty('--hero-y',((event.clientY-rect.top-rect.height/2)/rect.height*12).toFixed(2)+'px');
  });
  art.addEventListener('pointerleave',reset);
  movable.addEventListener('change',reset);
 }
 root.classList.add('home-tabs-ready');
})();
