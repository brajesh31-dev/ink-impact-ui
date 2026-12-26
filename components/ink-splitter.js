/** Ink Impact UI · Ink Splitter — MIT original software. */
const clamp=n=>Number.isFinite(Number(n))?Math.max(20,Math.min(80,Math.round(Number(n)))):50;
export class InkSplitter extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];#internals;#r;#v=50;#formDisabled=false;#drag=null;#initial=50;
 constructor(){super();this.#internals=this.attachInternals();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;max-width:510px;min-width:0;container-type:inline-size;color:#211810;font:14px system-ui;--ink:#241910;--paper:#efdfb6;--red:#b13627}
 *{box-sizing:border-box}.folio{padding:11px 10px;border:2px solid var(--ink);background:repeating-linear-gradient(4deg,#3b281012 0 1px,transparent 1px 7px),var(--paper);box-shadow:4px 4px var(--ink)}
 .head{display:flex;justify-content:space-between;gap:6px;font:800 10px monospace;letter-spacing:.12em;margin:0 3px 10px}.head b{color:#9b2b20}
 .split{min-width:0;display:grid;grid-template-columns:minmax(0,50fr) 25px minmax(0,50fr);min-height:clamp(116px,40cqi,171px);border:2px solid var(--ink);overflow:hidden;background:#e9d29c;position:relative}
 .pane{min-width:0;overflow:auto;overflow-wrap:anywhere;padding:10px 6px;background:repeating-linear-gradient(165deg,#492e1624 0 1px,transparent 1px 8px),#e5c589;font:650 clamp(10px,3.1cqi,13px)/1.4 system-ui}.pane.right{background:repeating-linear-gradient(0deg,#492e161a 0 1px,transparent 1px 7px),#f5e8bc}
 .pane h3{font:900 clamp(13px,4cqi,18px) Georgia,serif;margin:0 0 5px}.pane p{margin:3px 0}
 .separator{position:relative;display:grid;place-items:center;z-index:2;border:0;border-inline:2px solid var(--ink);background:#b83a29;color:var(--ink);padding:0;cursor:ew-resize;touch-action:none;isolation:isolate;min-width:0}
 .separator:before{content:"";position:absolute;inset:0 -2px;background:repeating-linear-gradient(145deg,#26190e 0 1px,transparent 1px 8px);opacity:.5;z-index:-1}
 .separator svg{position:absolute;width:86px;height:19px;transform:rotate(-90deg);overflow:visible;filter:drop-shadow(2px 2px var(--ink))}
 .separator path{fill:#ffe19a;stroke:var(--ink);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}.separator:active{background:#e15832}
 .separator[aria-disabled=true]{cursor:not-allowed;opacity:.55}.separator:focus-visible{outline:3px dashed #f9d875;outline-offset:-3px}
 .adjust{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:6px;margin:10px 3px 1px;font:800 10px monospace}.adjust input{width:100%;min-width:0;height:28px;accent-color:var(--red)}.adjust input:focus-visible{outline:3px dashed var(--red);outline-offset:3px}.adjust input:disabled{opacity:.5}.adjust output{color:#a52e22;white-space:nowrap}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><section class="folio"><div class="head"><span>INK SPLITTER / 13</span><b>DRAG THE LETTERING</b></div><div class="split"><section class="pane" id="pane-before"><slot name="before"><h3>Panel A</h3><p>Drag the ink glyph to resize this actual content pane.</p></slot></section><button class="separator" type="button" role="separator" aria-label="Resize ink panels" aria-orientation="vertical" aria-controls="pane-before pane-after" aria-valuemin="20" aria-valuemax="80" aria-valuenow="50"><svg viewBox="0 0 240 58" aria-hidden="true"><path d="M1 8 38 0 42 12 18 19 18 27 33 23 46 34 41 50 5 58 2 43 27 36 10 34 0 23Z M51 7 65 1 63 23 79 0 94 7 78 29 94 47 78 58 64 38 61 53 48 58Z M103 6 140 0 152 13 146 26 134 30 151 47 135 58 119 38 117 53 100 58ZM118 16 117 24 136 21 137 13Z M158 7 194 0 192 13 173 17 173 24 190 21 188 34 172 37 171 44 193 38 191 53 155 58Z M200 7 237 0 235 13 216 17 216 24 233 21 231 34 215 37 214 44 238 38 236 53 197 58Z"/></svg></button><section class="pane right" id="pane-after"><slot name="after"><h3>Panel B</h3><p>This pane changes its real layout in response to the same ratio.</p></slot></section></div><label class="adjust">LEFT SHARE<input type="range" min="20" max="80" step="1" aria-label="Left panel size"><output>50%</output></label></section>`;
 const s=this.#r.querySelector('.separator'),range=this.#r.querySelector('input');
 s.addEventListener('pointerdown',e=>{if(e.button!==0||this.#blocked())return;e.preventDefault();s.focus({preventScroll:true});this.#drag=e.pointerId;this.#initial=this.#v;s.setPointerCapture(e.pointerId)});
 s.addEventListener('pointermove',e=>{if(e.pointerId!==this.#drag)return;const rect=this.#r.querySelector('.split').getBoundingClientRect();this.#set((e.clientX-rect.left)/rect.width*100,true,false)});
 s.addEventListener('pointerup',e=>{if(e.pointerId!==this.#drag)return;this.#finishDrag(true)});
 for(const t of ['pointercancel','lostpointercapture'])s.addEventListener(t,e=>{if(e.pointerId===this.#drag)this.#finishDrag(false)});
 s.addEventListener('keydown',e=>{const k=e.key;if(!['ArrowLeft','ArrowRight','Home','End'].includes(k))return;e.preventDefault();if(this.#blocked())return;this.#set(k==='Home'?20:k==='End'?80:this.#v+(k==='ArrowRight'?5:-5),true,true)});
 range.addEventListener('input',e=>{e.stopPropagation();this.#set(range.value,true,false)});range.addEventListener('change',e=>{e.stopPropagation();this.#emit('change')})
 }
 connectedCallback(){this.#paint()}disconnectedCallback(){this.#finishDrag(false)}attributeChangedCallback(n,o,v){if(n==='value')this.value=v??50;else{if(this.#blocked())this.#finishDrag(false);this.#paint()}}
 get value(){return this.#v}set value(v){if(this.#drag!==null)this.#finishDrag(false);this.#set(v,false,false)}get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#formDisabled=v;if(v)this.#finishDrag(false);this.#paint()}formResetCallback(){this.value=this.getAttribute('value')??50}formStateRestoreCallback(v){this.value=v}
 #blocked(){return this.disabled||this.#formDisabled}
 #finishDrag(commit){if(this.#drag===null)return;const id=this.#drag;this.#drag=null;const s=this.#r.querySelector('.separator');if(s.hasPointerCapture(id))s.releasePointerCapture(id);if(commit){if(this.#v!==this.#initial)this.#emit('change')}else{const changed=this.#v!==this.#initial;this.#set(this.#initial,false,false);if(changed&&this.isConnected&&!this.#blocked())this.#emit('input')}}
 #set(v,user,commit){if(user&&this.#blocked())return;const n=clamp(v);if(n===this.#v)return;this.#v=n;this.#paint();if(user)this.#emit('input');if(user&&commit)this.#emit('change')}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.#v}}))}
 #paint(){if(!this.#r)return;const r=this.#r,v=this.#v,off=this.#blocked();r.querySelector('.split').style.gridTemplateColumns='minmax(0,'+v+'fr) 25px minmax(0,'+(100-v)+'fr)';const s=r.querySelector('.separator');s.setAttribute('aria-valuenow',String(v));s.setAttribute('aria-valuetext','Left pane '+v+' percent');s.setAttribute('aria-disabled',String(off));s.disabled=off;const range=r.querySelector('input');range.value=String(v);range.disabled=off;r.querySelector('output').textContent=v+'%';this.#internals.setFormValue(String(v))}
}
if(!customElements.get('ii-ink-splitter'))customElements.define('ii-ink-splitter',InkSplitter);
