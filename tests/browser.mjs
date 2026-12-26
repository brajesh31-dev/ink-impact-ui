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
  await p.waitForFunction(()=>['ii-pressure-type','ii-snap-clack','ii-sweep-type','ii-beat-stack','ii-stamp-confirm','ii-imprint-pick','ii-panel-order','ii-ink-typewriter','ii-ink-window','ii-ink-fold','ii-ink-pagination','ii-ink-rating'].every(t=>customElements.get(t)));
  assert.equal(await p.locator('.card').count(),12);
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
  const stamp=p.locator('ii-stamp-confirm'),hold=stamp.getByRole('button',{name:'Hold to confirm'});await hold.focus();await p.keyboard.down('Space');await p.waitForTimeout(130);await p.keyboard.up('Space');assert.equal(await stamp.evaluate(e=>e.confirmed),false);assert.equal(await stamp.locator('.folio').evaluate(e=>e.style.getPropertyValue('--progress')),'0');
  await hold.focus();await p.keyboard.down('Space');await p.waitForTimeout(710);await p.keyboard.up('Space');assert.equal(await stamp.evaluate(e=>e.confirmed),true);assert.equal(await stamp.locator('.stamp').getAttribute('data-ok'),'true');assert.equal(await stamp.locator('.folio').evaluate(e=>e.style.getPropertyValue('--progress')),'1');assert.equal(await stamp.locator('.fill-rect').getAttribute('height'),'156');
  const imprint=p.locator('ii-imprint-pick');await imprint.getByRole('checkbox',{name:'TAK'}).check();assert.deepEqual(await imprint.evaluate(e=>e.value),['tick','tack']);assert.equal(await imprint.locator('input:checked').count(),2);
  const order=p.locator('ii-panel-order');await order.getByRole('button',{name:'Move BAP later'}).click();assert.deepEqual(await order.evaluate(e=>e.value),['zing','bap','pow']);assert.deepEqual(await order.locator('.strip').evaluateAll(es=>es.map(e=>e.dataset.id)),['zing','bap','pow']);
  if(width===1280){await order.locator('[data-id=bap]').dragTo(order.locator('[data-id=pow]'));assert.deepEqual(await order.evaluate(e=>e.value),['zing','pow','bap']);await order.getByRole('button',{name:'Move BAP earlier'}).click()}
  const typewriter=p.locator('ii-ink-typewriter'),ink=typewriter.getByRole('textbox',{name:'INK NOTE'});await ink.fill('');assert.equal(await typewriter.evaluate(e=>e.checkValidity()),false);await ink.fill('proof');assert.equal(await typewriter.evaluate(e=>e.checkValidity()),true);await ink.press('Home');assert.equal(await typewriter.locator('.scene').evaluate(e=>e.style.getPropertyValue('--cursor')),'0');await ink.press('End');assert.equal(await typewriter.locator('.scene').evaluate(e=>e.style.getPropertyValue('--cursor')),String(5/16));
  const windowControl=p.locator('ii-ink-window'),lo=windowControl.getByRole('slider',{name:'Lower bound'}),hi=windowControl.getByRole('slider',{name:'Upper bound'});await lo.press('End');await lo.press('ArrowRight');assert.deepEqual(await windowControl.evaluate(e=>e.value),[75,75]);await hi.press('End');await lo.press('Home');await lo.press('ArrowRight');await hi.press('ArrowLeft');assert.deepEqual(await windowControl.evaluate(e=>e.value),[1,99]);assert.equal(await windowControl.locator('.stage').evaluate(e=>e.style.getPropertyValue('--lo')),'0.01');
  const fold=p.locator('ii-ink-fold'),foldButton=fold.getByRole('button',{name:'Open ink panel'}),foldLink=fold.getByRole('link',{name:'Read fold guide'});assert.equal(await foldLink.isVisible(),false);assert.equal(await fold.locator('.drawer').evaluate(e=>e.inert),true);await foldButton.focus();await foldButton.press('Space');assert.equal(await fold.evaluate(e=>e.open),true);assert.equal(await fold.locator('.lid').getAttribute('aria-expanded'),'true');assert.equal(await foldLink.isVisible(),true);assert.equal(await fold.locator('.drawer').evaluate(e=>e.inert),false);
  const pager=p.locator('ii-ink-pagination');await pager.getByRole('button',{name:'Next page'}).click();assert.equal(await pager.evaluate(e=>e.value),4);await pager.getByRole('button',{name:'Last page'}).click();assert.equal(await pager.evaluate(e=>e.value),10);assert.equal(await pager.getByRole('button',{name:'Next page'}).isDisabled(),true);const pageField=pager.getByRole('spinbutton',{name:'GO TO PAGE'});await pageField.fill('7');await pageField.press('Enter');assert.equal(await pager.evaluate(e=>e.value),7);assert.equal(await pager.locator('.scene').evaluate(e=>e.style.getPropertyValue('--ratio')),String(6/9));
  const rating=p.locator('ii-ink-rating'),score=rating.getByRole('radio',{name:'Rate 4.5 out of 5'});await score.hover();assert.equal(await rating.evaluate(e=>e.value),2.5);assert.equal(await rating.locator('.mode').textContent(),'PREVIEW');assert.equal(await rating.locator('.star').nth(4).locator('.fill-rect').getAttribute('width'),'32.5');await score.check();assert.equal(await rating.evaluate(e=>e.value),4.5);assert.equal(await rating.locator('.mode').textContent(),'COMMITTED');const ratingSlider=rating.getByRole('slider',{name:'Rating slider'});await ratingSlider.press('ArrowLeft');assert.equal(await rating.evaluate(e=>e.value),4);await ratingSlider.press('ArrowRight');assert.equal(await rating.evaluate(e=>e.value),4.5);
  assert.deepEqual(await p.locator('#demo').evaluate(f=>[...new FormData(f)]),[['pressure','95'],['relay','on'],['alignment','right'],['beats','3'],['confirmation','confirmed'],['impressions','tick'],['impressions','tack'],['panel-order','["zing","bap","pow"]'],['note','proof'],['interval','[1,99]'],['disclosure','open'],['page','7'],['rating','4.5']]);
  await p.locator('button[type=reset]').click();assert.deepEqual(await p.locator('#demo').evaluate(f=>[...new FormData(f)]),[['pressure','50'],['relay','off'],['alignment','center'],['beats','2'],['confirmation','pending'],['impressions','tick'],['panel-order','["bap","zing","pow"]'],['note','ink'],['interval','[25,75]'],['disclosure','closed'],['page','3'],['rating','2.5']]);
  await p.evaluate(()=>{document.querySelector('ii-pressure-type').disabled=true;document.querySelector('ii-snap-clack').disabled=true;document.querySelector('ii-sweep-type').disabled=true;document.querySelector('ii-beat-stack').disabled=true;document.querySelector('ii-stamp-confirm').disabled=true;document.querySelector('ii-imprint-pick').disabled=true;document.querySelector('ii-panel-order').disabled=true;document.querySelector('ii-ink-typewriter').disabled=true;document.querySelector('ii-ink-window').disabled=true;document.querySelector('ii-ink-fold').disabled=true;document.querySelector('ii-ink-pagination').disabled=true;document.querySelector('ii-ink-rating').disabled=true});assert.deepEqual(await p.locator('#demo').evaluate(f=>[...new FormData(f)]),[]);
  await p.locator('#search').fill('range');assert.equal(await p.locator('.card:visible').count(),1);await p.locator('#search').fill('not-a-control');assert.equal(await p.locator('.card:visible').count(),0);await p.locator('#search').fill('');assert.equal(await p.locator('.card:visible').count(),12);
  assert.deepEqual(errors,[]);assert.ok(requests.every(x=>x.startsWith('http://127.0.0.1:8779/')||x.startsWith('data:')));
  await p.evaluate(()=>{const other=document.createElement('ii-pressure-type');other.id='independent';other.value=12;document.body.append(other)});
  assert.equal(await p.locator('#independent').evaluate(e=>e.value),12);assert.equal(await pressure.evaluate(e=>e.value),50);
  await p.close();console.log('PASS ink states, form reset/disabled, keyboard, responsive and search at '+width+'px');
 }
 for(const [slug,tag,property,value] of [['pressure-type','ii-pressure-type','value',30],['snap-clack','ii-snap-clack','checked',true],['sweep-type','ii-sweep-type','value','left'],['beat-stack','ii-beat-stack','value',4],['stamp-confirm','ii-stamp-confirm','confirmed',true],['imprint-pick','ii-imprint-pick','value',['tock']],['panel-order','ii-panel-order','value',['pow','bap','zing']],['ink-typewriter','ii-ink-typewriter','value','standalone'],['ink-window','ii-ink-window','value',[10,90]],['ink-fold','ii-ink-fold','open',true],['ink-pagination','ii-ink-pagination','value',6],['ink-rating','ii-ink-rating','value',3.5]]){
   const p=await browser.newPage();const urls=[],errors=[];p.on('request',r=>urls.push(r.url()));p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:8779/examples/'+slug+'.html');await p.waitForFunction(t=>!!customElements.get(t),tag);
   const host=p.locator(tag);
   await host.evaluate((el,x)=>el[x.property]=x.value,{property,value});
   assert.deepEqual(await host.evaluate((el,prop)=>el[prop],property),value);
   await p.getByRole('button',{name:'READ FORM DATA'}).click();const read=JSON.parse(await p.locator('#result').textContent()),actual=await p.locator('#example').evaluate(f=>[...new FormData(f)]);assert.deepEqual(read,actual);assert.ok(read.length>0);
   assert.ok(urls.every(u=>u.endsWith('/examples/'+slug+'.html')||u.endsWith('/components/'+slug+'.js')||u.endsWith('/favicon.ico')));
   assert.deepEqual(errors,[]);await p.close();console.log('PASS actual standalone example + single module + form data '+slug);
 }
}finally{await browser?.close();server.kill()}
