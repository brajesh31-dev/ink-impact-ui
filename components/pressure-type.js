/** Ink Impact UI · Pressure Type — MIT original software. */
export class PressureType extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];
 #internals;#v=50;#formDisabled=false;#r;
 constructor(){super();this.#internals=this.attachInternals();this.#r=this.attachShadow({mode:'open'});
 this.#r.innerHTML=`<style>
 :host{display:block;max-width:500px;min-width:0;font:14px/1.3 system-ui;color:#15130f;--ink:#211c16;--paper:#f2eddd;--red:#b72920}
 *{box-sizing:border-box}.sheet{border:2px solid var(--ink);background:var(--paper);padding:12px;box-shadow:4px 4px 0 var(--ink);position:relative;overflow:hidden}
 .scene{height:clamp(155px,36vw,206px);position:relative;overflow:hidden;background:repeating-linear-gradient(164deg,#25201714 0 1px,transparent 1px 6px),radial-gradient(ellipse at center,#faf2dc 0 28%,#cfc4a9 100%);border:2px solid var(--ink)}
 .scene:before,.scene:after{content:"";position:absolute;z-index:1;left:50%;top:50%;height:4px;width:95%;background:var(--ink);transform:translate(-50%,-50%) rotate(-8deg);opacity:.2}
 .scene:after{transform:translate(-50%,-50%) rotate(12deg)}
 .caption{position:absolute;top:6px;left:8px;z-index:4;background:var(--ink);color:var(--paper);padding:3px 8px;font:700 10px/1.15 monospace;letter-spacing:.13em;transform:rotate(-2deg)}
 .press{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;perspective:400px;pointer-events:none}
 .word{--compression:1;--spread:0px;--tilt:-10deg;display:flex;align-items:center;justify-content:center;gap:var(--spread);font:1000 clamp(30px,11.5vw,68px)/.9 Impact,Haettenschweiler,"Arial Black",sans-serif;letter-spacing:-.06em;color:#fdf4da;-webkit-text-stroke:2px var(--ink);text-shadow:3px 3px 0 var(--ink),-2px 2px 0 var(--ink);transform:rotate(var(--tilt)) scaleX(var(--compression));transition:transform .22s cubic-bezier(.15,.9,.25,1.2),gap .22s;z-index:3}
 .word i{font-style:normal;display:inline-block;transform:translateY(calc(var(--offset,0)*1px))}
 .jaw{position:absolute;height:79%;top:10.5%;width:20%;border:3px solid var(--ink);background:repeating-linear-gradient(135deg,var(--ink) 0 3px,#ae9e7b 3px 10px);z-index:2;transition:transform .2s cubic-bezier(.2,.8,.2,1);clip-path:polygon(0 0,100% 9%,83% 50%,100% 91%,0 100%)}
 .jaw.left{left:-16%;transform:translateX(var(--jaw,0px))}.jaw.right{right:-16%;transform:translateX(calc(var(--jaw,0px)*-1)) scaleX(-1)}
 .scene.high{background:radial-gradient(circle,#eed48f 0 12%,#e3b765 42%,#b32920 100%)}.high .word{color:#ffdf63}
 .readout{position:absolute;bottom:6px;right:7px;background:var(--paper);border:2px solid var(--ink);z-index:4;padding:4px 6px;font:900 11px/1 monospace;transform:rotate(3deg)}
 .bar{display:grid;grid-template-columns:32px 1fr 32px;gap:8px;align-items:center;margin-top:12px}.bar button{height:33px;border:2px solid var(--ink);background:#e3d4ac;color:var(--ink);font-size:20px;font-weight:900;box-shadow:2px 2px 0 var(--ink);cursor:pointer}.bar button:active{transform:translate(2px,2px);box-shadow:none}
 input{width:100%;min-width:0;accent-color:var(--red);height:28px;cursor:pointer}.legend{display:flex;justify-content:space-between;margin:7px 0 0;font:700 10px monospace;letter-spacing:.08em}.legend output{color:var(--red)}
 :focus-visible{outline:3px dashed var(--red);outline-offset:4px}button:disabled,input:disabled{opacity:.5;cursor:not-allowed}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="sheet"><div class="scene"><span class="caption">INK PRESS / 01</span><div class="jaw left"></div><div class="press" aria-hidden="true"><div class="word"><i>G</i><i>R</i><i>R</i><i>R</i><i>M</i></div></div><div class="jaw right"></div><span class="readout" aria-hidden="true">50%</span></div><div class="bar"><button type="button" data-step="-5" aria-label="Decrease pressure">−</button><input aria-label="Ink pressure" type="range" min="0" max="100" step="1"><button type="button" data-step="5" aria-label="Increase pressure">+</button></div><div class="legend"><span>RELEASE</span><output>50%</output><span>COMPRESS</span></div></section>`;
 const input=this.#r.querySelector('input');input.addEventListener('input',e=>{e.stopPropagation();this.#set(input.value,true,false)});input.addEventListener('change',e=>{e.stopPropagation();this.#emit('change')});this.#r.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>this.#set(this.#v+Number(b.dataset.step),true,true)));
 }
 connectedCallback(){this.#render()}
 attributeChangedCallback(n,o,v){if(n==='value')this.value=v??50;else this.#render()}
 get value(){return this.#v}set value(v){this.#set(v,false,false)}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#formDisabled=v;this.#render()}formResetCallback(){this.value=this.getAttribute('value')??50}
 formStateRestoreCallback(v){this.value=v}
 #set(v,emit,commit){if(emit&&(this.disabled||this.#formDisabled))return;const n=Number(v),next=Number.isFinite(n)?Math.round(Math.min(100,Math.max(0,n))):50;if(next===this.#v)return;this.#v=next;this.#render();if(emit)this.#emit('input');if(emit&&commit)this.#emit('change')}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.#v}}))}
 #render(){const r=this.#r,v=this.#v,off=this.disabled||this.#formDisabled;this.#internals.setFormValue(String(v));r.querySelector('input').value=String(v);r.querySelectorAll('input,button').forEach(x=>x.disabled=off);r.querySelector('output').textContent=v+'%';r.querySelector('.readout').textContent=v+'%';const w=r.querySelector('.word');w.style.setProperty('--compression',String(1.12-v*.0063));w.style.setProperty('--spread',Math.max(0,9-v*.13)+'px');w.style.setProperty('--tilt',(-8+v*.045)+'deg');r.querySelector('.scene').style.setProperty('--jaw',(v*.46)+'px');r.querySelector('.scene').classList.toggle('high',v>=80);w.querySelectorAll('i').forEach((e,i)=>e.style.setProperty('--offset',String(Math.round((i-2)*v*.034))))}
}
if(!customElements.get('ii-pressure-type'))customElements.define('ii-pressure-type',PressureType);
