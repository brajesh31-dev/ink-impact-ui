/** Ink Impact UI · Snap Clack — MIT original software. */
export class SnapClack extends HTMLElement{
 static formAssociated=true;static observedAttributes=['checked','disabled'];#internals;#checked=false;#formDisabled=false;#r;
 constructor(){super();this.#internals=this.attachInternals();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;max-width:500px;min-width:0;--ink:#201c18;--paper:#eee8d6;--red:#bc3023;font:14px/1.35 system-ui;color:var(--ink)}
 *{box-sizing:border-box}.sheet{padding:12px;border:2px solid var(--ink);box-shadow:4px 4px 0 var(--ink);background:var(--paper)}
 .toggle{display:grid;position:relative;width:100%;height:clamp(160px,38vw,206px);border:2px solid var(--ink);background:repeating-linear-gradient(0deg,#201c1815 0 1px,transparent 1px 7px),#efe5c7;padding:0;overflow:hidden;cursor:pointer;isolation:isolate}
 .toggle:after{content:"";position:absolute;left:0;right:0;top:50%;height:2px;background:var(--ink);transform:rotate(-5deg);z-index:-1}
 .word{position:absolute;left:16%;top:32%;width:68%;height:48%;display:grid;place-items:center;font:1000 clamp(27px,11vw,63px)/.95 Impact,Haettenschweiler,"Arial Black",sans-serif;letter-spacing:-.05em;color:#e9cda0;-webkit-text-stroke:2px var(--ink);text-shadow:3px 3px var(--ink);transform:rotate(-15deg) translate(-9%,8%) scale(.83);transition:transform .32s cubic-bezier(.15,.91,.28,1.3),color .25s;z-index:3}
 .word:before{content:"";position:absolute;inset:4% -3%;border:2px solid var(--ink);border-radius:42% 25% 38% 15%;background:#e1d0a3;transform:skew(-12deg);z-index:-1;box-shadow:3px 3px var(--ink)}
 .rivet{position:absolute;top:50%;left:15%;width:13%;aspect-ratio:1;border:3px solid var(--ink);border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle,#e6c170 0 17%,#a78342 18% 45%,#28211b 46% 53%,#d2aa65 54%);z-index:4}
 .slot{position:absolute;right:3%;top:17%;width:21%;height:66%;border:3px solid var(--ink);background:repeating-linear-gradient(135deg,var(--ink) 0 2px,#bba881 2px 7px);clip-path:polygon(0 4%,100% 0,100% 100%,0 96%,26% 50%)}
 .burst{opacity:0;position:absolute;right:-8%;top:-12%;width:60%;height:112%;background:repeating-conic-gradient(from 3deg at 40% 60%,#292116 0deg 3deg,transparent 3deg 18deg);clip-path:polygon(50% 4%,62% 34%,92% 0,80% 42%,100% 49%,79% 56%,97% 91%,65% 67%,47% 100%,42% 68%,10% 90%,25% 60%,0 40%,37% 39%);transition:opacity .18s}
 .toggle[aria-checked=true]{background:radial-gradient(ellipse at 74% 50%,#ffde79,#cd9c53 48%,#a92e21 100%)}.toggle[aria-checked=true] .word{transform:rotate(0) translate(17%,-2%) scale(1.02);color:#ffdf61}.toggle[aria-checked=true] .word:before{background:#e7432b}.toggle[aria-checked=true] .burst{opacity:.65}
 .badge{position:absolute;z-index:5;left:6px;top:6px;background:var(--ink);color:#fff1d7;padding:4px 7px;font:700 10px/1 monospace;letter-spacing:.11em;transform:rotate(-3deg)}
 .foot{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-top:9px;font:700 11px monospace}.foot output{border:2px solid var(--ink);background:#e2c17b;padding:5px 10px;min-width:100px;text-align:center;box-shadow:2px 2px 0 var(--ink)}
 .toggle:focus-visible{outline:3px dashed #be3023;outline-offset:4px}.toggle:disabled{opacity:.55;cursor:not-allowed}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="sheet"><button class="toggle" role="switch" aria-checked="false" aria-label="Ink relay" type="button"><span class="badge">INK LATCH / 02</span><span class="slot"></span><span class="burst" aria-hidden="true"></span><span class="word" aria-hidden="true">CLACK!</span><span class="rivet"></span></button><div class="foot"><span>TOGGLE THE INK LEVER</span><output>RELEASED</output></div></section>`;this.#r.querySelector('button').addEventListener('click',()=>{if(this.disabled||this.#formDisabled)return;this.checked=!this.checked;for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{checked:this.checked}}))})}
 connectedCallback(){this.#render()}attributeChangedCallback(n,o,v){if(n==='checked')this.checked=v!==null;else this.#render()}
 get checked(){return this.#checked}set checked(v){this.#checked=!!v;this.#render()}get value(){return this.checked?'on':'off'}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#formDisabled=v;this.#render()}formResetCallback(){this.checked=this.hasAttribute('checked')}formStateRestoreCallback(v){this.checked=v==='on'}
 #render(){const b=this.#r.querySelector('button');b.setAttribute('aria-checked',String(this.checked));b.disabled=this.disabled||this.#formDisabled;this.#r.querySelector('output').textContent=this.checked?'LATCHED':'RELEASED';this.#internals.setFormValue(this.value)}
}
if(!customElements.get('ii-snap-clack'))customElements.define('ii-snap-clack',SnapClack);
