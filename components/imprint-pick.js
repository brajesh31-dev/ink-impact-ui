/** Ink Impact UI · Imprint Pick — MIT original software. */
const items=[{value:'tick',word:'TIK',tone:'fine',glyph:'I'},{value:'tack',word:'TAK',tone:'medium',glyph:'A'},{value:'tock',word:'TOK',tone:'heavy',glyph:'O'}];
const forms={
 T:'M5 10 47 0 51 16 34 20 31 76 13 81 17 23 2 28Z',
 I:'M7 9 34 3 31 18 27 18 28 57 32 57 34 75 2 80 1 63 11 61 12 22 5 23Z',
 A:'M22 2 42 0 58 76 37 81 34 62 19 65 14 83 0 77 13 14ZM25 26 22 48 31 45Z',
 O:'M20 2 43 3 56 18 53 61 38 80 13 77 0 58 1 20ZM23 19 18 29 19 52 27 64 34 59 39 31 32 18Z',
 K:'M4 9 23 3 21 34 41 0 60 7 35 43 57 72 40 84 21 54 18 77 1 82Z'};
const wordSvg=(mid,tag)=>`<svg viewBox="0 0 170 93" aria-hidden="true"><defs><g id="glyph-${tag}"><path fill-rule="evenodd" d="${forms.T}"/><path transform="translate(53 0)" fill-rule="evenodd" d="${forms[mid]}"/><path transform="translate(110 0)" fill-rule="evenodd" d="${forms.K}"/></g></defs><use class="offset" href="#glyph-${tag}" transform="translate(3 5)"/><use class="face" href="#glyph-${tag}"/><path class="scratch" d="M12 15 39 10M23 61 21 70M119 13 128 10M147 59 154 69"/></svg>`;
const normalize=v=>{const raw=Array.isArray(v)?v:String(v??'').split(/[\s,]+/);return items.map(x=>x.value).filter(x=>raw.includes(x))};
export class ImprintPick extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','name','disabled'];#internals;#r;#v=[];#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;max-width:510px;min-width:0;container-type:inline-size;color:#211810;font:14px system-ui;--paper:#efe0bf;--ink:#261c13;--accent:#b63629}
 *{box-sizing:border-box}.folio{position:relative;border:2px solid var(--ink);box-shadow:4px 4px var(--ink);padding:13px 10px 10px;background:linear-gradient(174deg,#e6c68a66 0 1%,transparent 1% 98%,#a37a3333 98%),repeating-linear-gradient(3deg,#3727180c 0 1px,transparent 1px 7px),var(--paper)}
 .head{display:flex;justify-content:space-between;gap:6px;align-items:center;margin:0 3px 12px;font:800 10px monospace;letter-spacing:.15em}.head b{color:#9b2e23}
 .ribbons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch;gap:5px;border:0;padding:0;min-width:0;margin:0}.ribbons legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 .unit{position:relative;display:block;min-width:0;cursor:pointer}.unit input{position:absolute;opacity:0;z-index:2;width:100%;height:100%;top:0;left:0;margin:0;cursor:pointer}
 .plate{min-width:0;aspect-ratio:.74;position:relative;display:grid;place-items:center;background:repeating-linear-gradient(135deg,#3624181f 0 1px,transparent 1px 5px),#ddc28c;border:2px solid var(--ink);overflow:hidden;transition:transform .2s cubic-bezier(.2,.9,.2,1.15),box-shadow .2s;box-shadow:3px 4px var(--ink)}
 .plate:before{content:"";position:absolute;inset:16% -10% 16%;background:#d2a460;clip-path:polygon(0 20%,31% 17%,38% 0,53% 15%,77% 2%,73% 30%,100% 31%,83% 52%,98% 77%,68% 69%,55% 100%,36% 77%,10% 94%,17% 65%,0 60%,23% 42%);transform:scale(.8);opacity:.4;transition:opacity .2s,transform .2s}
 .tab{position:absolute;top:8%;left:10%;right:10%;border-bottom:1px solid var(--ink);font:800 clamp(7px,2.4cqi,10px) monospace;text-transform:uppercase}
 .plate svg{width:94%;height:auto;position:relative;z-index:1;transform:rotate(-12deg) scale(.85);transition:transform .25s cubic-bezier(.17,.8,.3,1.4);overflow:visible}
 .face{fill:#f5d578;stroke:var(--ink);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.offset{fill:#745326;stroke:var(--ink);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.scratch{fill:none;stroke:#38200e;stroke-width:1;stroke-linecap:round}
 .slug{position:absolute;bottom:8%;left:5%;right:5%;font:800 clamp(8px,2.5cqi,11px) monospace;text-align:center;letter-spacing:.05em;z-index:1}
 .unit input:checked+.plate{background:repeating-linear-gradient(135deg,#21181033 0 2px,transparent 2px 6px),#b83c2a;color:#fff6ca;box-shadow:0 1px var(--ink);transform:translate(2px,3px)}
 .unit input:checked+.plate:before{background:#ffdf66;opacity:.85;transform:scale(1.2) rotate(-8deg)}.unit input:checked+.plate svg{transform:rotate(-4deg) scale(1.02)}.unit input:checked+.plate .face{fill:#ffec9d}.unit input:checked+.plate .tab{border-color:#fff2c6}
 .unit input:focus-visible+.plate{outline:3px dashed #a82c20;outline-offset:3px;z-index:2}.unit input:disabled+.plate{opacity:.45;cursor:not-allowed}
 .ledger{margin:14px 3px 0;padding-top:9px;border-top:2px dashed var(--ink);display:flex;justify-content:space-between;align-items:center;gap:6px;font:800 10px monospace}.ledger output{color:#982b20}.clear{background:#e5c27b;color:#211810;border:2px solid var(--ink);box-shadow:2px 2px var(--ink);font:800 10px monospace;padding:5px 9px;cursor:pointer}.clear:disabled{opacity:.45;cursor:default}.clear:focus-visible{outline:3px dashed #a82c20;outline-offset:3px}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="folio"><div class="head"><span>INK IMPRESSIONS / 06</span><b>SELECT ANY</b></div><fieldset class="ribbons"><legend>Impression marks</legend>${items.map(x=>`<label class="unit"><input type="checkbox" value="${x.value}" aria-label="${x.word}"><span class="plate"><span class="tab">${x.tone}</span>${wordSvg(x.glyph,x.value)}<span class="slug">${x.word}</span></span></label>`).join('')}</fieldset><div class="ledger"><span>ACTIVE IMPRESSIONS</span><output aria-live="polite">0 / 3</output><button type="button" class="clear">CLEAR</button></div></section>`;for(const e of this.#r.querySelectorAll('input')){e.addEventListener('input',ev=>ev.stopPropagation());e.addEventListener('change',ev=>{ev.stopPropagation();this.#assign([...this.#r.querySelectorAll('input:checked')].map(x=>x.value),true)})}this.#r.querySelector('.clear').addEventListener('click',()=>this.#assign([],true))}
 connectedCallback(){this.#paint()}attributeChangedCallback(n,o,v){if(n==='value')this.value=v??[];else this.#paint()}
 get value(){return [...this.#v]}set value(v){this.#assign(v,false)}get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#formDisabled=v;this.#paint()}formResetCallback(){this.value=this.getAttribute('value')??[]}
 formStateRestoreCallback(v){try{this.value=JSON.parse(String(v))}catch{this.value=[]}}
 #assign(v,user){if(user&&(this.disabled||this.#formDisabled))return;const next=normalize(v);if(JSON.stringify(next)===JSON.stringify(this.#v))return;this.#v=next;this.#paint();if(user)for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}))}
 #paint(){if(!this.#r)return;const r=this.#r,off=this.disabled||this.#formDisabled;r.querySelectorAll('input').forEach(e=>{e.checked=this.#v.includes(e.value);e.disabled=off});r.querySelector('output').textContent=this.#v.length+' / 3';r.querySelector('.clear').disabled=off||this.#v.length===0;const data=new FormData(),name=this.getAttribute('name');if(name)for(const v of this.#v)data.append(name,v);this.#internals.setFormValue(data,JSON.stringify(this.#v))}
}
if(!customElements.get('ii-imprint-pick'))customElements.define('ii-imprint-pick',ImprintPick);
