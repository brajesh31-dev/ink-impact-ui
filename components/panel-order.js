/** Ink Impact UI · Panel Order — MIT original software. */
const panels=[{id:'bap',word:'BAP',ink:'#bd3b2b',glyph:'M2 8 28 3 38 13 34 30 42 36 36 57 1 62ZM14 19 14 28 24 26 25 19ZM13 40 12 50 25 47 27 40Z M50 57 66 3 85 0 96 57 82 64 78 48 64 49 60 61ZM71 19 68 36 76 34Z M101 7 133 3 145 17 138 37 116 42 113 60 99 64ZM116 19 116 29 131 26 131 17Z'},{id:'zing',word:'ZING',ink:'#ad7d2b',glyph:'M4 6 48 1 46 14 20 46 48 40 45 56 0 61 2 45 30 16 3 21Z M54 5 72 3 69 57 51 62Z M80 8 95 3 113 35 117 1 133 7 123 59 108 63 93 30 92 60 76 64Z M141 8 162 1 178 14 170 27 157 18 151 27 151 42 159 48 168 40 158 40 158 30 180 26 177 49 167 61 143 58 134 42 135 20Z'},{id:'pow',word:'POW',ink:'#8f3832',glyph:'M2 6 30 0 46 12 44 31 36 41 18 42 16 60 1 63ZM17 18 17 29 30 27 32 17Z M62 1 85 3 98 16 95 46 82 60 60 59 47 43 49 15ZM67 17 63 26 63 39 72 46 79 40 82 24 76 16Z M102 6 117 2 122 40 132 16 146 18 151 40 162 0 178 6 159 61 144 57 138 41 131 61 115 63Z'}];
const ids=panels.map(x=>x.id);
const normalize=v=>{const arr=Array.isArray(v)?v:String(v??'').split(/[\s,]+/);return [...new Set(arr.filter(x=>ids.includes(x))),...ids.filter(x=>!arr.includes(x))]};
export class PanelOrder extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];#internals;#r;#v=[...ids];#formDisabled=false;#drag=null;
 constructor(){super();this.#internals=this.attachInternals();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;max-width:510px;min-width:0;container-type:inline-size;font:14px system-ui;color:#211810;--ink:#261a10;--paper:#eddfb8;--accent:#a63020}
 *{box-sizing:border-box}.folio{padding:12px 10px;background:repeating-linear-gradient(0deg,#50301212 0 1px,transparent 1px 6px),var(--paper);border:2px solid var(--ink);box-shadow:4px 4px var(--ink)}
 .head{display:flex;justify-content:space-between;gap:8px;font:800 10px monospace;letter-spacing:.12em;margin:0 3px 9px}.head b{color:#9b281f}
 .strips{list-style:none;display:grid;gap:6px;margin:0;padding:0}
 .strip{--tone:#a63020;position:relative;min-width:0;display:grid;grid-template-columns:30px minmax(0,1fr) auto;align-items:center;padding:6px 6px;border:2px solid var(--ink);background:linear-gradient(163deg,transparent 0 15%,#f8e5b660 15% 19%,transparent 19%),repeating-linear-gradient(170deg,#2f20133b 0 1px,transparent 1px 7px),#eed19a;box-shadow:2px 3px var(--ink);cursor:grab}
 .strip:nth-child(2n){transform:rotate(.35deg)}.strip:active{cursor:grabbing}.strip.drag-over{outline:3px dashed var(--accent);outline-offset:2px}.strip.dragging{opacity:.45}
 .num{display:grid;place-items:center;width:23px;height:30px;background:var(--ink);color:#f4dfad;font:900 12px monospace;transform:rotate(-6deg)}
 .inkword{height:clamp(42px,15cqi,62px);min-width:0;position:relative;display:grid;place-items:center;margin:0 3px;isolation:isolate}
 .inkword:before{content:"";position:absolute;inset:-12% 1%;clip-path:polygon(0 32%,8% 20%,34% 28%,30% 0,47% 20%,63% 3%,70% 20%,100% 12%,88% 40%,100% 58%,77% 69%,92% 100%,64% 79%,45% 96%,33% 74%,7% 87%,17% 60%,0 57%);background:var(--tone);opacity:.82;z-index:-1}
 .inkword svg{width:100%;height:100%;max-width:171px;overflow:visible;filter:drop-shadow(2px 2px var(--ink));transform:rotate(-7deg)}
 .inkword path{fill:#ffe08a;stroke:var(--ink);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
 .move{display:flex;gap:4px}.move button{font:900 14px/1 monospace;width:28px;height:30px;background:#e3bb70;color:var(--ink);border:2px solid var(--ink);box-shadow:1px 2px var(--ink);cursor:pointer;padding:0}.move button:disabled{opacity:.45;cursor:default}.move button:focus-visible{outline:3px dashed var(--accent);outline-offset:2px}
 .footer{margin:12px 3px 0;display:flex;justify-content:space-between;gap:5px;font:800 10px monospace}.footer output{color:#962b20}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="folio"><div class="head"><span>INK PANEL ORDER / 07</span><b>REORDER</b></div><ol class="strips" aria-label="Reading order">${panels.map(p=>`<li class="strip" draggable="true" data-id="${p.id}" style="--tone:${p.ink}"><span class="num" aria-hidden="true">01</span><div class="inkword" aria-hidden="true"><svg viewBox="0 0 182 65"><path fill-rule="evenodd" d="${p.glyph}"/></svg></div><div class="move"><button type="button" data-step="-1" aria-label="Move ${p.word} earlier">↑</button><button type="button" data-step="1" aria-label="Move ${p.word} later">↓</button></div></li>`).join('')}</ol><div class="footer"><span>DRAG A WORD OR USE ARROWS</span><output aria-live="polite">BAP / ZING / POW</output></div></section>`;
 for(const row of this.#r.querySelectorAll('.strip')){
  for(const b of row.querySelectorAll('button'))b.addEventListener('click',()=>this.#move(row.dataset.id,Number(b.dataset.step),b));
  row.addEventListener('dragstart',e=>{if(this.#blocked()){e.preventDefault();return}this.#drag=row.dataset.id;row.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',this.#drag)});
  row.addEventListener('dragover',e=>{if(!this.#drag||this.#drag===row.dataset.id||this.#blocked())return;e.preventDefault();e.dataTransfer.dropEffect='move';row.classList.add('drag-over')});
  row.addEventListener('dragleave',()=>row.classList.remove('drag-over'));
  row.addEventListener('drop',e=>{if(!this.#drag||this.#blocked())return;e.preventDefault();const from=this.#drag,to=row.dataset.id,arr=this.value,idx=arr.indexOf(to);arr.splice(arr.indexOf(from),1);arr.splice(idx,0,from);this.#clearDrag();this.#assign(arr,true)});
  row.addEventListener('dragend',()=>this.#clearDrag());
 }
 }
 connectedCallback(){this.#paint(false)}disconnectedCallback(){this.#clearDrag();this.#r.querySelectorAll('.strip').forEach(x=>x.getAnimations().forEach(a=>a.cancel()))}
 attributeChangedCallback(n,o,v){if(n==='value')this.value=v??ids;else{if(this.#blocked())this.#clearDrag();this.#paint(false)}}
 get value(){return [...this.#v]}set value(v){this.#assign(v,false)}get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}formDisabledCallback(v){this.#formDisabled=v;if(v)this.#clearDrag();this.#paint(false)}formResetCallback(){this.value=this.getAttribute('value')??ids}formStateRestoreCallback(v){try{this.value=JSON.parse(String(v))}catch{this.value=ids}}
 #blocked(){return this.disabled||this.#formDisabled}
 #move(id,step,focus){if(this.#blocked())return;const arr=this.value,i=arr.indexOf(id),j=i+step;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];this.#assign(arr,true);if(focus.disabled)focus.parentElement.querySelector('button:not(:disabled)')?.focus();else focus.focus()}
 #assign(v,user){if(user&&this.#blocked())return;const next=normalize(v);if(JSON.stringify(next)===JSON.stringify(this.#v))return;this.#v=next;this.#paint(user);if(user)for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}))}
 #clearDrag(){this.#drag=null;this.#r.querySelectorAll('.strip').forEach(x=>x.classList.remove('dragging','drag-over'))}
 #paint(animate){if(!this.#r)return;const r=this.#r,ol=r.querySelector('.strips'),rows=new Map([...ol.children].map(x=>[x.dataset.id,x])),old=new Map([...rows].map(([id,x])=>[id,x.getBoundingClientRect().top]));
  this.#v.forEach((id,index)=>{const row=rows.get(id);row.getAnimations().forEach(a=>a.cancel());ol.append(row);row.querySelector('.num').textContent=String(index+1).padStart(2,'0');row.querySelector('[data-step="-1"]').disabled=this.#blocked()||index===0;row.querySelector('[data-step="1"]').disabled=this.#blocked()||index===ids.length-1;row.draggable=!this.#blocked()});
  if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const [id,x] of rows){const dy=old.get(id)-x.getBoundingClientRect().top;if(Math.abs(dy)>1)x.animate([{transform:'translateY('+dy+'px) rotate(-2deg)'},{transform:'translateY(0)'}],{duration:250,easing:'cubic-bezier(.2,.8,.2,1)'})}
  r.querySelector('output').textContent=this.#v.map(id=>panels.find(p=>p.id===id).word).join(' / ');this.#internals.setFormValue(JSON.stringify(this.#v));
 }
}
if(!customElements.get('ii-panel-order'))customElements.define('ii-panel-order',PanelOrder);
