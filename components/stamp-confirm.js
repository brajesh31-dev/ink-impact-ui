/** Ink Impact UI · Stamp Confirm — MIT original software. */
export class StampConfirm extends HTMLElement{
 static formAssociated=true;static observedAttributes=['confirmed','disabled','duration'];#internals;#r;#ok=false;#disabled=false;#frame=0;#start=0;#holding=false;#pointer=null;#key=null;
 constructor(){super();this.#internals=this.attachInternals();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;max-width:510px;min-width:0;color:#211810;font:14px system-ui;--paper:#f0dfba;--ink:#211810;--rust:#b63727;container-type:inline-size}
 *{box-sizing:border-box}.folio{position:relative;padding:13px 12px 11px;background:var(--paper);border:2px solid var(--ink);box-shadow:4px 4px var(--ink);overflow:hidden}
 .stamp{width:100%;aspect-ratio:1.9;position:relative;display:block;border:0;background:transparent;padding:0;margin:0;cursor:pointer;isolation:isolate;color:inherit;touch-action:none;overflow:hidden}
 .stamp:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(162deg,#20161027 0 1px,transparent 1px 7px),repeating-radial-gradient(circle at 15% 40%,#4a31191d 0 1px,transparent 2px 4px);clip-path:polygon(1% 7%,96% 0,100% 94%,0 99%);z-index:-2}
 .inkspot{position:absolute;inset:8% 2% 7%;clip-path:polygon(0 42%,20% 32%,9% 3%,34% 25%,51% 0,58% 26%,94% 6%,81% 36%,100% 49%,80% 63%,94% 90%,61% 72%,51% 100%,36% 72%,7% 96%,20% 66%);background:#c1462d;transform:scale(calc(.66 + var(--progress,0)*.34)) rotate(-6deg);opacity:calc(.12 + var(--progress,0)*.78);z-index:-1;transition:opacity .2s}
 svg{position:absolute;inset:9% 3% 10%;width:94%;height:81%;overflow:visible;filter:drop-shadow(3px 4px 0 #221810);transform:translateY(calc(8px - var(--progress,0)*10px)) scale(calc(.9 + var(--progress,0)*.1));transition:transform .12s ease-out}
 .lower{fill:#8e3021;stroke:var(--ink);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.letters{fill:#f7d778;stroke:#211810;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.filled{fill:#e9582e;stroke:#211810;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;}
 .scratch{fill:none;stroke:#36230d;stroke-width:1.2;stroke-linecap:round;opacity:.68}.streak{fill:#211810}.streak.small{opacity:.6}
 .stamp[data-ok=true] .inkspot{transform:scale(1.2) rotate(8deg);opacity:1}.stamp[data-ok=true] .letters,.stamp[data-ok=true] .filled{fill:#ffdd72}
 .stamp[data-ok=true] svg{transform:scale(1.04) rotate(-3deg)}.stamp:focus-visible{outline:3px dashed #a72d1e;outline-offset:3px}.stamp:disabled{opacity:.55;cursor:not-allowed}
 .caption{position:absolute;left:6px;top:5px;z-index:3;padding:3px 6px;background:#211810;color:#f9e7bd;font:800 9px monospace;letter-spacing:.16em;transform:rotate(-4deg)}
 .meter{height:11px;background:#211810;border:2px solid #211810;position:relative;transform:skew(-12deg);box-shadow:2px 2px #5e3b26;margin:8px 7px 12px}
 .meter span{display:block;height:100%;width:calc(var(--progress,0)*100%);background:repeating-linear-gradient(125deg,#b83b2b 0 7px,#f9c85f 7px 10px)}
 .base{display:flex;align-items:center;justify-content:space-between;gap:8px;font:800 10px monospace;letter-spacing:.05em}.base output{color:#98291d}.clear{background:#ead090;border:2px solid #211810;font:800 10px monospace;color:#211810;padding:6px 9px;box-shadow:2px 2px #211810;cursor:pointer}.clear:disabled{opacity:.5;cursor:default}.clear:focus-visible{outline:3px dashed #a72d1e;outline-offset:3px}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="folio"><button class="stamp" type="button" aria-label="Hold to confirm" data-ok="false"><span class="caption">INK STAMP / 05</span><span class="inkspot" aria-hidden="true"></span>
 <svg viewBox="0 0 340 156" aria-hidden="true">
 <defs><g id="glyphs">
 <path d="M10 16 104 5 99 35 70 39 63 131 33 140 40 44 8 49Z"/>
 <path d="M111 8 140 2 137 54 162 51 172 1 200 11 182 132 154 129 159 80 132 83 126 136 98 143Z"/>
 <path d="M209 20 231 13 222 91 227 111 244 106 256 11 285 4 270 107 257 130 236 142 210 136 192 114Z"/>
 <path fill-rule="evenodd" d="M290 10 319 4 335 22 334 93 322 122 282 137 275 115 290 10ZM310 39 307 103 319 92 320 53Z"/>
 </g><clipPath id="stamp-fill"><rect class="fill-rect" x="0" y="156" width="340" height="0"/></clipPath></defs>
 <path class="streak" d="M0 129 29 116 18 137Z M6 71 25 60 9 80Z M313 140 340 117 333 144Z M0 16 23 0 11 24Z"/>
 <path class="streak small" d="M77 143 111 139 99 148Z M232 0 258 2 247 8Z M303 0 335 3 321 9Z"/>
 <use href="#glyphs" class="lower" transform="translate(3 5)"/><use href="#glyphs" class="letters"/><use href="#glyphs" class="filled" clip-path="url(#stamp-fill)"/>
 <path class="scratch" d="M23 26 87 18M116 20 130 17M166 63 175 26M202 104 209 113M261 29 254 70M291 119 305 111 M42 113 39 126"/>
 </svg></button><div class="meter" aria-hidden="true"><span></span></div><div class="base"><span>HOLD UNTIL THE LETTERS FILL</span><output aria-live="polite">READY</output><button type="button" class="clear" aria-label="Clear confirmation">CLEAR</button></div></section>`;
 const b=this.#r.querySelector('.stamp');
 b.addEventListener('pointerdown',e=>{if(e.button!==0||this.#ok||this.#blocked())return;b.focus({preventScroll:true});b.setPointerCapture(e.pointerId);this.#pointer=e.pointerId;this.#begin()});
 b.addEventListener('pointerup',e=>{if(this.#pointer!==e.pointerId)return;this.#pointer=null;this.#cancel()});
 for(const type of ['pointercancel','lostpointercapture'])b.addEventListener(type,e=>{if(this.#pointer===e.pointerId){this.#pointer=null;this.#cancel()}});
 b.addEventListener('keydown',e=>{if(![' ','Enter','Escape'].includes(e.key))return;e.preventDefault();if(e.key==='Escape'){this.#cancel();return}if(e.repeat||this.#ok||this.#blocked()||this.#holding)return;this.#key=e.key;this.#begin()});
 b.addEventListener('keyup',e=>{if(this.#key===e.key){e.preventDefault();this.#key=null;this.#cancel()}});
 b.addEventListener('blur',()=>{this.#key=null;this.#pointer=null;this.#cancel()});
 this.#r.querySelector('.clear').addEventListener('click',()=>{if(this.#blocked()||!this.#ok)return;this.confirmed=false;this.#emit()})
 }
 connectedCallback(){this.#paint()}disconnectedCallback(){this.#cancel()}
 attributeChangedCallback(n,o,v){if(n==='confirmed')this.confirmed=v!==null;else if(n==='disabled'&&this.#blocked())this.#cancel();else if(n==='duration')this.#cancel();this.#paint()}
 get confirmed(){return this.#ok}set confirmed(v){this.#cancel();this.#ok=!!v;this.#paint()}get value(){return this.#ok?'confirmed':'pending'}
 get duration(){const n=Number(this.getAttribute('duration'));return this.hasAttribute('duration')&&Number.isFinite(n)?Math.max(400,Math.min(3000,Math.round(n))):800}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#disabled=v;if(v)this.#cancel();this.#paint()}formResetCallback(){this.confirmed=this.hasAttribute('confirmed')}formStateRestoreCallback(v){this.confirmed=v==='confirmed'}
 #blocked(){return this.disabled||this.#disabled}
 #begin(){if(this.#holding)return;this.#holding=true;this.#start=performance.now();this.#r.querySelector('output').textContent='HOLDING';this.#tick()}
 #tick(){if(!this.#holding)return;const progress=Math.min(1,(performance.now()-this.#start)/this.duration);this.#progress(progress);if(progress===1){this.#holding=false;this.#ok=true;this.#frame=0;this.#paint();this.#emit();return}this.#frame=requestAnimationFrame(()=>this.#tick())}
 #cancel(){this.#holding=false;if(this.#frame)cancelAnimationFrame(this.#frame);this.#frame=0;this.#paint()}
 #emit(){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{confirmed:this.#ok}}))}
 #progress(value){const r=this.#r;r.querySelector('.folio').style.setProperty('--progress',String(value));const rect=r.querySelector('.fill-rect');rect.setAttribute('y',String(156*(1-value)));rect.setAttribute('height',String(156*value))}
 #paint(){if(!this.#r)return;const off=this.#blocked(),b=this.#r.querySelector('.stamp');b.disabled=off;b.dataset.ok=String(this.#ok);b.setAttribute('aria-label',this.#ok?'Confirmation complete':'Hold to confirm');this.#r.querySelector('.clear').disabled=off||!this.#ok;this.#r.querySelector('output').textContent=this.#ok?'CONFIRMED':this.#holding?'HOLDING':'READY';if(!this.#holding)this.#progress(this.#ok?1:0);this.#internals.setFormValue(this.value)}
}
if(!customElements.get('ii-stamp-confirm'))customElements.define('ii-stamp-confirm',StampConfirm);
