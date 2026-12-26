/** Ink Impact UI · Ink Window — MIT original software. */
const defaults=[25,75];
const normal=n=>Number.isFinite(Number(n))?Math.max(0,Math.min(100,Math.round(Number(n)))):null;
const pair=(v)=>{const a=Array.isArray(v)?v:String(v??'').split(/[\s,]+/),x=normal(a[0]),y=normal(a[1]);if(x===null||y===null||a.length<2)return [...defaults];return [Math.min(x,y),Math.max(x,y)]};
export class InkWindow extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];#internals;#r;#v=[...defaults];#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;max-width:510px;min-width:0;container-type:inline-size;color:#20180f;font:14px system-ui;--ink:#21190f;--paper:#efe1bd;--red:#b93727}
 *{box-sizing:border-box}.folio{border:2px solid var(--ink);box-shadow:4px 4px var(--ink);padding:12px 10px;background:repeating-linear-gradient(4deg,#3b281012 0 1px,transparent 1px 7px),var(--paper)}
 .head{display:flex;justify-content:space-between;gap:7px;font:800 10px monospace;letter-spacing:.12em;margin:0 3px 10px}.head b{color:#9b2d22}
 .stage{position:relative;isolation:isolate;height:clamp(105px,36cqi,167px);border:2px solid var(--ink);background:repeating-linear-gradient(90deg,#35210e28 0 1px,transparent 1px 10%),#ccaa6c;overflow:visible;padding:0 7px}
 .scale{position:absolute;inset:0 7px;overflow:hidden}.scale:before{content:"";position:absolute;top:47%;left:0;right:0;height:2px;background:var(--ink);transform:skewY(-2deg)}
 .selection{position:absolute;left:calc(var(--lo,.25)*100%);width:calc((var(--hi,.75) - var(--lo,.25))*100%);top:13%;height:71%;min-width:1px;background:repeating-linear-gradient(135deg,#23190e21 0 2px,transparent 2px 8px),#bc382a;clip-path:polygon(0 7%,100% 0,100% 100%,0 93%);transition:left .15s,width .15s;display:grid;place-items:center;overflow:hidden}
 .selection svg{width:100%;height:80%;overflow:visible;filter:drop-shadow(2px 3px var(--ink));opacity:clamp(.15,calc((var(--hi,.75) - var(--lo,.25))*3),1)}.selection path{fill:#ffe08a;stroke:var(--ink);stroke-width:3;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
 .gate{position:absolute;top:0;bottom:0;width:6px;transform:translateX(-50%);background:#251a10;border:1px solid #e0b76b;box-shadow:2px 1px #21190f;transition:left .15s;z-index:2}.gate.lo{left:calc(var(--lo,.25)*100%)}.gate.hi{left:calc(var(--hi,.75)*100%)}
 .gate:before,.gate:after{content:"";position:absolute;left:-5px;width:14px;height:12px;background:#c69a52;border:2px solid var(--ink);transform:skew(-8deg)}.gate:before{top:-1px}.gate:after{bottom:-1px}
 .ends{display:flex;justify-content:space-between;font:800 10px monospace;margin:7px 3px 11px}.ends output{color:#9c281d}
 .fields{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin:0 2px}.fields label{display:block;font:800 10px monospace;color:var(--ink);letter-spacing:.08em}.fields input{width:100%;min-width:0;accent-color:var(--red);margin:3px 0 0;height:27px}
 .fields input:focus-visible{outline:3px dashed var(--red);outline-offset:3px}.fields input:disabled{opacity:.48}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="folio"><div class="head"><span>INK WINDOW / 09</span><b>TWO BOUNDS</b></div><div class="stage" aria-hidden="true"><div class="scale"><div class="selection"><svg viewBox="0 0 178 73" preserveAspectRatio="none"><path d="M1 11 49 1 48 15 23 51 48 42 47 60 0 71 2 52 29 18 0 27Z"/><path d="M54 7 100 0 99 16 75 50 99 41 98 61 52 71 54 51 80 17 52 25Z"/><path d="M107 6 124 0 121 67 104 73Z"/><path fill-rule="evenodd" d="M131 7 162 1 176 15 172 38 155 43 146 43 143 67 128 72ZM148 18 147 30 162 28 163 17Z"/></svg></div><div class="gate lo"></div><div class="gate hi"></div></div></div><div class="ends"><span>0</span><output>25 — 75</output><span>100</span></div><div class="fields"><label>LOWER BOUND<input aria-label="Lower bound" type="range" min="0" max="75" step="1"></label><label>UPPER BOUND<input aria-label="Upper bound" type="range" min="25" max="100" step="1"></label></div></section>`;
 for(const [i,e] of [...this.#r.querySelectorAll('input')].entries()){e.addEventListener('input',ev=>{ev.stopPropagation();const v=this.value;v[i]=Number(e.value);this.#assign(v,true,false)});e.addEventListener('change',ev=>{ev.stopPropagation();this.#emit('change')})}
 }
 connectedCallback(){this.#paint()}attributeChangedCallback(n,o,v){if(n==='value')this.value=v??defaults;else this.#paint()}
 get value(){return [...this.#v]}set value(v){this.#assign(v,false,false)}get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}formDisabledCallback(v){this.#formDisabled=v;this.#paint()}formResetCallback(){this.value=this.getAttribute('value')??defaults}formStateRestoreCallback(v){try{this.value=JSON.parse(String(v))}catch{this.value=defaults}}
 #assign(v,user,commit){if(user&&(this.disabled||this.#formDisabled))return;const p=pair(v);if(JSON.stringify(p)===JSON.stringify(this.#v))return;this.#v=p;this.#paint();if(user)this.#emit('input');if(user&&commit)this.#emit('change')}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}))}
 #paint(){if(!this.#r)return;const r=this.#r,[lo,hi]=this.#v,[a,b]=r.querySelectorAll('input');a.max=String(hi);b.min=String(lo);a.value=String(lo);b.value=String(hi);a.disabled=b.disabled=this.disabled||this.#formDisabled;const stage=r.querySelector('.stage');stage.style.setProperty('--lo',String(lo/100));stage.style.setProperty('--hi',String(hi/100));r.querySelector('output').textContent=lo+' — '+hi;this.#internals.setFormValue(JSON.stringify(this.#v))}
}
if(!customElements.get('ii-ink-window'))customElements.define('ii-ink-window',InkWindow);
