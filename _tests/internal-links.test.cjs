'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const cp=require('node:child_process');
const path=require('node:path');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..');
const target='/servicios/#alcance-bookkeeping-mensual';
const landing='/planillas-puerto-rico/';
const footer=raw=>raw.slice(raw.indexOf('<footer'));
const project=file=>fs.readFileSync(path.join(root,file),'utf8');
test('generic footer labels point to distinct matching service destinations outside Home',()=>{
 const files=cp.execFileSync('git',['ls-files','*.html'],{cwd:root,encoding:'utf8'}).trim().split('\n');
 const plan=/<a[^>]*>(?:Planillas individuos y negocios|Individual &amp; business returns)<\/a>/;
 const book=/<a[^>]*>(?:Bookkeeping mensual|Monthly bookkeeping)<\/a>/;
 let counted=0;
 for(const f of files.filter(f=>f!=='index.html')){
  const raw=project(f); if(!raw.includes('<footer'))continue;
  const area=footer(raw);
  if(!plan.test(area)||!book.test(area))continue;
  assert.ok(area.match(plan)[0].includes('href="'+landing+'"'),f);
  assert.ok(area.match(book)[0].includes('href="'+target+'"'),f);
  counted++;
 }
 assert.ok(counted>=53);
 const services=project('servicios/index.html');
 assert.equal([...services.matchAll(/id="alcance-bookkeeping-mensual"/g)].length,1);
 assert.ok(services.includes(target));
 assert.match(services,/id="alcance-bookkeeping-mensual"[^>]*><a href="\/contabilidad-mensual-corporaciones\//);
 assert.match(project('planillas-puerto-rico/index.html'),/<link[^>]+rel="canonical"[^>]+href="https:\/\/accountingsl\.com\/planillas-puerto-rico\//);
});
