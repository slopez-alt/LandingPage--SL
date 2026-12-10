'use strict';
const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname,'..');
const get = p => fs.readFileSync(path.join(root,p),'utf8');
const schema = html => [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(x=>JSON.parse(x[1]));
const walk = dir => fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);
const rules = file => {
 const ctx={window:{}};
 vm.runInNewContext(get(file),ctx);
 return JSON.parse(JSON.stringify(ctx.window.SL_TAX_CALENDAR_PR.taxCalendarRules));
};

test('served calendar data matches source and the withholding threshold is $500', () => {
 const source=rules('assets/js/tax-calendar-pr-rules.js');
 assert.deepEqual(source,rules('assets/js/tax-calendar-pr-rules.min.js'));
 const note=source.find(x=>x.id==='480-9a-deposito-retencion-sobre-servicios-profesionales').notes;
 assert.match(note,/primeros \$500/);
 assert.doesNotMatch(note,/\$1,500/);
});

test('calendar FAQ and visible Puerto Rico individual deadline agree', () => {
 const page=get('herramientas/calendario-contributivo-pr/index.html');
 const entry=schema(page).find(x=>x['@type']==='FAQPage').mainEntity.find(x=>x.name.includes('planilla de individuos'));
 const visible=page.split('</head>')[1];
 assert.match(entry.acceptedAnswer.text,/15 de abril de 2027.*2026/);
 assert.ok(visible.includes(entry.acceptedAnswer.text));
});

test('blog Article and Open Graph dates agree; declared alternates resolve', () => {
 for(const f of walk(path.join(root,'blog')).filter(x=>x.endsWith('/index.html'))){
  const relative=path.relative(root,f);
  const html=get(relative);
  const data=schema(html).flatMap(x=>x['@graph']||[x]);
  for(const article of data.filter(x=>['Article','BlogPosting'].includes(x['@type']))){
   assert.match(article.datePublished,/^\d{4}-\d{2}-\d{2}/,relative);
   assert.match(article.dateModified,/^\d{4}-\d{2}-\d{2}/,relative);
   assert.ok(article.dateModified.slice(0,10)>=article.datePublished.slice(0,10),relative);
   const og=html.match(/property="article:modified_time"\s+content="([^"]+)"/);
   if(og) assert.equal(og[1].slice(0,10),article.dateModified.slice(0,10),relative);
  }
  for(const m of html.matchAll(/rel="alternate" hreflang="(?:es-PR|en|en-US)" href="https:\/\/accountingsl\.com\/([^"]*)"/g)){
   const target=path.join(root,m[1],'index.html');
   assert.ok(fs.existsSync(target),relative+' → '+m[1]);
  }
 }
});

test('marketing page has a shared bilingual control and three distinct conversion cards', () => {
 const html=get('planillas-puerto-rico/index.html');
 assert.match(html,/id="langToggle"/);
 assert.match(html,/class="menu-toggle"[^>]*aria-controls="site-primary-navigation"/);
 assert.match(html,/<h1[^>]+data-en="Tax return preparation in Puerto Rico"/);
 assert.deepEqual([...html.matchAll(/data-track-section="service_card" data-track-label="([^"]+)"/g)].map(x=>x[1]),
 ['individuos','cuenta_propia','negocios']);
});
