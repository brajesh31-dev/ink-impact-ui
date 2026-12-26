import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
const req=createRequire(import.meta.url),{chromium}=req(process.env.PLAYWRIGHT_MODULE||'playwright');
const server=spawn('python3',['-m','http.server','8779','--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
try{
 await new Promise(r=>setTimeout(r,700));browser=await chromium.launch({headless:true});
 for(const [width,reducedMotion] of [[1280,'no-preference'],[390,'no-preference'],[320,'reduce']]){
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion});
  const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()));
  await p.goto('http://127.0.0.1:8779/');
  await p.waitForFunction(()=>['ii-pressure-type','ii-snap-clack','ii-sweep-type','ii-beat-stack'].every(t=>customElements.get(t)));
  assert.equal(await p.locator('.card').count(),4);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const pressure=p.locator('#demo ii-pressure-type'),input=pressure.getByRole('slider');
  const initial=await pressure.locator('.word').evaluate(e=>e.style.getPropertyValue('--compression'));
  await input.focus();await input.press('End');assert.equal(await pressure.evaluate(e=>e.value),100);
  assert.notEqual(await pressure.locator('.word').evaluate(e=>e.style.getPropertyValue('--compression')),initial);
  assert.ok(await pressure.locator('.scene').evaluate(e=>e.classList.contains('high')));
  await pressure.getByRole('button',{name:'Decrease pressure'}).click();assert.equal(await pressure.evaluate(e=>e.value),95);
  const clack=p.locator('ii-snap-clack'),sw=clack.getByRole('switch');
  await sw.focus();await sw.press('Space');assert.equal(await clack.evaluate(e=>e.checked),true);assert.equal(await sw.getAttribute('aria-checked'),'true');
  const sweep=p.locator('ii-sweep-type');await sweep.getByRole('radio',{name:'CENTER'}).focus();await sweep.getByRole('radio',{name:'CENTER'}).press('ArrowRight');
  assert.equal(await sweep.evaluate(e=>e.value),'right');assert.equal(await sweep.locator('.scene').evaluate(e=>e.style.getPropertyValue('--left')),'70%');
  const stack=p.locator('ii-beat-stack');await stack.getByRole('button',{name:'Add beat'}).click();assert.equal(await stack.evaluate(e=>e.value),3);assert.equal(await stack.locator('.beat.active').count(),3);
  assert.deepEqual(await p.locator('#demo').evaluate(f=>[...new FormData(f)]),[['pressure','95'],['relay','on'],['alignment','right'],['beats','3']]);
  await p.locator('button[type=reset]').click();assert.deepEqual(await p.locator('#demo').evaluate(f=>[...new FormData(f)]),[['pressure','50'],['relay','off'],['alignment','center'],['beats','2']]);
  await p.evaluate(()=>{document.querySelector('ii-pressure-type').disabled=true;document.querySelector('ii-snap-clack').disabled=true;document.querySelector('ii-sweep-type').disabled=true;document.querySelector('ii-beat-stack').disabled=true});assert.deepEqual(await p.locator('#demo').evaluate(f=>[...new FormData(f)]),[]);
  await p.locator('#search').fill('range');assert.equal(await p.locator('.card:visible').count(),1);await p.locator('#search').fill('not-a-control');assert.equal(await p.locator('.card:visible').count(),0);await p.locator('#search').fill('');assert.equal(await p.locator('.card:visible').count(),4);
  assert.deepEqual(errors,[]);assert.ok(requests.every(x=>x.startsWith('http://127.0.0.1:8779/')||x.startsWith('data:')));
  await p.evaluate(()=>{const other=document.createElement('ii-pressure-type');other.id='independent';other.value=12;document.body.append(other)});
  assert.equal(await p.locator('#independent').evaluate(e=>e.value),12);assert.equal(await pressure.evaluate(e=>e.value),50);
  await p.close();console.log('PASS ink states, form reset/disabled, keyboard, responsive and search at '+width+'px');
 }
 for(const [slug,tag,property,value] of [['pressure-type','ii-pressure-type','value',30],['snap-clack','ii-snap-clack','checked',true],['sweep-type','ii-sweep-type','value','left'],['beat-stack','ii-beat-stack','value',4]]){
   const p=await browser.newPage();const urls=[],errors=[];p.on('request',r=>urls.push(r.url()));p.on('pageerror',e=>errors.push(e.message));
   await p.route('http://127.0.0.1:8779/isolation',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><script type="module" src="/components/'+slug+'.js"></script><'+tag+'></'+tag+'>'}));
   await p.goto('http://127.0.0.1:8779/isolation');await p.waitForFunction(t=>!!customElements.get(t),tag);
   const host=p.locator(tag);
   await host.evaluate((el,x)=>el[x.property]=x.value,{property,value});
   assert.equal(await host.evaluate((el,prop)=>el[prop],property),value);
   assert.ok(urls.every(u=>u.endsWith('isolation')||u.endsWith('/components/'+slug+'.js')||u.endsWith('/favicon.ico')));
   assert.deepEqual(errors,[]);await p.close();console.log('PASS isolated single module '+slug);
 }
}finally{await browser?.close();server.kill()}
