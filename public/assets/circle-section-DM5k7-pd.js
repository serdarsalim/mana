import{a as V,n as y,c as Z,b as a,d as E,A as l,_ as K}from"./index-Dpdjdjv3.js";import{r as d,T as P}from"./tailwind-element-CAjgIkNU.js";import{e as W}from"./query-C-S87uso.js";import{m as Q}from"./mana-store-m_L1_OQG.js";var X=Object.defineProperty,ee=Object.getOwnPropertyDescriptor,_=(e,t,n,i)=>{for(var s=i>1?void 0:i?ee(t,n):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(s=(i?o(t,n,s):o(s))||s);return i&&s&&X(t,n,s),s};let T=class extends Z{constructor(){super(...arguments),this.open=!1,this.label="",this.noHeader=!1,this.onClose=()=>{this.open=!1},this.onBackdropClick=e=>{e.target===this.dialogEl&&this.hide()}}updated(e){e.has("open")&&(this.open?this.show():this.hide())}show(){this.dialogEl&&(this.dialogEl.open||(this.dialogEl.showModal(),this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0}))))}hide(){this.dialogEl&&this.dialogEl.open&&(this.dialogEl.close(),this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})))}render(){return a`
      <dialog
        @close=${this.onClose}
        @click=${this.onBackdropClick}
        aria-label=${this.label}
      >
        <div class="panel">
          ${this.noHeader?null:a`
                <header class="header">
                  <slot name="label">
                    <span class="title">${this.label}</span>
                  </slot>
                  <button
                    class="close"
                    type="button"
                    aria-label="Close"
                    @click=${()=>this.hide()}
                  >
                    &times;
                  </button>
                </header>
              `}
          <div class="body"><slot></slot></div>
          <footer class="footer"><slot name="footer"></slot></footer>
        </div>
      </dialog>
    `}};T.styles=V`
    :host {
      display: contents;
    }
    dialog {
      border: none;
      padding: 0;
      border-radius: var(--sc-dialog-radius, 12px);
      /* Honor app theme tokens (set on <html data-theme>). */
      background: var(--surface, #ffffff);
      color: var(--ink, #111827);
      border: 1px solid var(--line, #e5e7eb);
      max-width: min(calc(100vw - 32px), var(--sc-dialog-width, 480px));
      width: 100%;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.4);
    }
    .panel {
      display: flex;
      flex-direction: column;
      max-height: calc(100vh - 64px);
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 14px 16px;
      border-bottom: 1px solid var(--line, #e5e7eb);
    }
    .title {
      font-weight: 600;
      font-size: 15px;
      color: var(--ink, #111827);
    }
    .close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: var(--muted, inherit);
      padding: 4px 8px;
      border-radius: 4px;
    }
    .close:hover {
      background: var(--hover, rgba(0, 0, 0, 0.06));
      color: var(--ink, inherit);
    }
    .body {
      padding: 16px;
      overflow: auto;
      color: var(--ink, inherit);
    }
    .footer {
      padding: 12px 16px;
      border-top: 1px solid var(--line, #e5e7eb);
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    .footer:empty {
      display: none;
    }
  `;_([y({type:Boolean,reflect:!0})],T.prototype,"open",2);_([y()],T.prototype,"label",2);_([y({attribute:"no-header",type:Boolean})],T.prototype,"noHeader",2);_([W("dialog")],T.prototype,"dialogEl",2);T=_([E("sc-dialog")],T);var te=Object.defineProperty,ne=Object.getOwnPropertyDescriptor,w=(e,t,n,i)=>{for(var s=i>1?void 0:i?ne(t,n):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(s=(i?o(t,n,s):o(s))||s);return i&&s&&te(t,n,s),s};const U=864e5,ie=6,B=272,se=228,M="en-GB";function R(e){return Date.parse(`${e}T00:00:00Z`)}function ae(e){return new Date(e).toISOString().slice(0,10)}function q(){const e=new Date,t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function re(e){const t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),1)}function Y(e,t){const n=new Date(e);return Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+t,1)}const oe=new Intl.DateTimeFormat(M,{weekday:"short",timeZone:"UTC"}),le=Array.from({length:7},(e,t)=>oe.format(Date.UTC(2024,0,1+t))),ce=new Intl.DateTimeFormat(M,{month:"short",timeZone:"UTC"}),de=Array.from({length:12},(e,t)=>ce.format(Date.UTC(2024,t,1))),ue={left:"m15 18-6-6 6-6",right:"m9 18 6-6-6-6",down:"m6 9 6 6 6-6"};let $=class extends P{constructor(){super(...arguments),this.value="",this.name="",this.placeholder="Pick a date",this.label="Date",this.clearable=!1,this.headless=!1,this.fieldClass="px-2 py-1 text-sm bg-surface border border-line rounded",this.open=!1,this.view="days",this.month=0,this.yearsFrom=0,this.anchor=null,this.anchorPressedAt=0,this.onToggle=e=>{e.newState==="closed"&&(this.open=!1,this.detach())},this.onPress=e=>{e.target instanceof Node&&this.anchor?.contains(e.target)&&(this.anchorPressedAt=Date.now())},this.onScroll=e=>{e.target instanceof Node&&this.panel?.contains(e.target)||this.place()},this.place=()=>{const e=this.panel;if(!e||!this.anchor)return;const t=this.anchor.getBoundingClientRect(),n=e.offsetHeight,i=6;let s=t.bottom+i;s+n>window.innerHeight-8&&t.top-i-n>8&&(s=t.top-i-n);const r=Math.min(Math.max(8,t.left),window.innerWidth-B-8);e.style.top=`${Math.max(8,s)}px`,e.style.left=`${Math.max(8,r)}px`}}async show(e){const t=Date.now()-this.anchorPressedAt<500;if(this.anchorPressedAt=0,this.open||t)return;this.anchor=e??this.querySelector(".dp-field")??this;const n=R(this.value);this.month=re(Number.isNaN(n)?R(q()):n),this.view="days",this.open=!0,await this.updateComplete;const i=this.panel;i&&(i.showPopover(),this.place(),window.addEventListener("resize",this.place),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("pointerdown",this.onPress,!0))}hide(){this.panel?.matches(":popover-open")&&this.panel.hidePopover()}disconnectedCallback(){super.disconnectedCallback(),this.detach()}get panel(){return this.querySelector(".dp-panel")}detach(){window.removeEventListener("resize",this.place),window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("pointerdown",this.onPress,!0)}pick(e){this.value=e,this.dispatchEvent(new Event("change",{bubbles:!0})),this.hide()}step(e){this.view==="days"?this.month=Y(this.month,e):this.view==="months"?this.month=Y(this.month,e*12):this.yearsFrom+=e*12}words(e){const t=R(e);if(Number.isNaN(t))return this.placeholder;const n=new Date(t).getUTCFullYear()!==new Date().getFullYear();return new Intl.DateTimeFormat(M,{...n?{year:"numeric"}:{weekday:"short"},day:"numeric",month:"short",timeZone:"UTC"}).format(t)}render(){return a`
      ${this.name?a`<input type="hidden" name=${this.name} .value=${this.value} />`:l}
      ${this.headless?l:this.renderField()}
      ${this.open?this.renderPanel():l}
    `}renderField(){const e=Number.isNaN(R(this.value));return a`<button
      type="button"
      class="dp-field inline-flex min-w-0 items-center gap-2 whitespace-nowrap text-left ${this.fieldClass} ${this.open?"!border-accent":""}"
      aria-haspopup="dialog"
      aria-expanded=${this.open}
      aria-label=${`${this.label}: ${this.words(this.value)}`}
      @click=${t=>{t.stopPropagation(),this.show()}}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0 text-muted">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
      <span class="truncate ${e?"text-muted":"text-ink"}">${this.words(this.value)}</span>
    </button>`}renderPanel(){const e=new Date(this.month).getUTCFullYear(),t=this.view==="days"?new Intl.DateTimeFormat(M,{month:"long",year:"numeric",timeZone:"UTC"}).format(this.month):this.view==="months"?String(e):`${this.yearsFrom}–${this.yearsFrom+11}`,n=q();return a`<div
      class="dp-panel m-0 rounded-xl border border-line bg-surface p-3 text-ink shadow-lg"
      style="position:fixed;inset:auto;width:${B}px;max-width:calc(100vw - 16px);"
      popover="auto"
      role="dialog"
      aria-label=${this.label}
      @toggle=${this.onToggle}
      @click=${i=>i.stopPropagation()}
      @pointerdown=${i=>i.stopPropagation()}
    >
      <div class="mb-2 flex items-center justify-between">
        <button
          type="button"
          class="flex items-center gap-1 rounded-md px-1.5 py-1 text-sm font-medium transition-colors hover:bg-hover disabled:hover:bg-transparent"
          ?disabled=${this.view==="years"}
          @click=${()=>{this.view==="months"&&(this.yearsFrom=e-1),this.view=this.view==="days"?"months":"years"}}
        >
          ${t} ${this.view!=="years"?this.chevron("down"):l}
        </button>
        <span class="flex items-center gap-0.5">
          ${this.navButton("Previous","left",-1)} ${this.navButton("Next","right",1)}
        </span>
      </div>
      <div style="height:${se}px">
        ${this.view==="days"?this.renderDays(n):this.view==="months"?this.renderGrid(de.map((i,s)=>({key:s,label:i,selected:this.value.startsWith(`${e}-${String(s+1).padStart(2,"0")}`),current:n.startsWith(`${e}-${String(s+1).padStart(2,"0")}`)})),i=>{this.month=Date.UTC(e,i,1),this.view="days"}):this.renderGrid(Array.from({length:12},(i,s)=>this.yearsFrom+s).map(i=>({key:i,label:String(i),selected:i===e,current:n.startsWith(String(i))})),i=>{this.month=Date.UTC(i,new Date(this.month).getUTCMonth(),1),this.view="months"})}
      </div>
      <div class="mt-2 flex items-center justify-between px-1 text-xs">
        <button type="button" class="text-accent hover:underline" @click=${()=>this.pick(n)}>Today</button>
        ${this.clearable&&this.value?a`<button type="button" class="text-muted hover:text-ink" @click=${()=>this.pick("")}>Clear</button>`:l}
      </div>
    </div>`}renderDays(e){const t=new Date(this.month),n=this.month-(t.getUTCDay()+6)%7*U,i=t.getUTCMonth();return a`<div class="grid grid-cols-7 text-center">
      ${le.map(s=>a`<span class="pb-1 text-[11px] font-medium text-muted">${s}</span>`)}
      ${Array.from({length:ie*7},(s,r)=>n+r*U).map(s=>{const r=ae(s),o=r===this.value,p=o?"bg-accent font-medium text-white":r===e?"font-semibold text-accent hover:bg-hover":new Date(s).getUTCMonth()===i?"text-ink hover:bg-hover":"text-muted/60 hover:bg-hover";return a`<div class="py-px">
          <button
            type="button"
            aria-pressed=${o}
            class="mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm tabular-nums transition-colors ${p}"
            @click=${()=>this.pick(r)}
          >
            ${new Date(s).getUTCDate()}
          </button>
        </div>`})}
    </div>`}renderGrid(e,t){return a`<div class="grid h-full grid-cols-3 grid-rows-4 gap-1">
      ${e.map(n=>a`<button
          type="button"
          class="rounded-lg text-sm transition-colors ${n.selected?"bg-accent font-medium text-white":n.current?"font-semibold text-accent hover:bg-hover":"text-ink hover:bg-hover"}"
          @click=${()=>t(n.key)}
        >
          ${n.label}
        </button>`)}
    </div>`}navButton(e,t,n){return a`<button
      type="button"
      aria-label=${e}
      class="grid h-7 w-7 place-items-center rounded-md transition-colors hover:bg-hover"
      @click=${()=>this.step(n)}
    >
      ${this.chevron(t)}
    </button>`}chevron(e){const t=e==="down"?14:16;return a`<svg width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-muted">
      <path d=${ue[e]} />
    </svg>`}};w([y()],$.prototype,"value",2);w([y()],$.prototype,"name",2);w([y()],$.prototype,"placeholder",2);w([y()],$.prototype,"label",2);w([y({type:Boolean})],$.prototype,"clearable",2);w([y({type:Boolean})],$.prototype,"headless",2);w([y({attribute:"field-class"})],$.prototype,"fieldClass",2);w([d()],$.prototype,"open",2);w([d()],$.prototype,"view",2);w([d()],$.prototype,"month",2);w([d()],$.prototype,"yearsFrom",2);$=w([E("mana-date-picker")],$);var he=Object.defineProperty,pe=Object.getOwnPropertyDescriptor,O=(e,t,n,i)=>{for(var s=i>1?void 0:i?pe(t,n):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(s=(i?o(t,n,s):o(s))||s);return i&&s&&he(t,n,s),s};let A=class extends P{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label=""}toggle(){this.disabled||(this.checked=!this.checked,this.dispatchEvent(new CustomEvent("sc-change",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){return a`
      <button
        type="button"
        role="switch"
        aria-label=${this.label||l}
        aria-checked=${this.checked?"true":"false"}
        ?disabled=${this.disabled}
        @click=${this.toggle}
        class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${this.disabled?"opacity-50 cursor-not-allowed":"cursor-pointer"} ${this.checked?"bg-accent":"bg-line"}"
      >
        <span
          class="inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${this.checked?"translate-x-[22px]":"translate-x-[2px]"}"
        ></span>
      </button>
    `}};O([y({type:Boolean})],A.prototype,"checked",2);O([y({type:Boolean})],A.prototype,"disabled",2);O([y({type:String})],A.prototype,"label",2);A=O([E("sc-toggle")],A);var me=Object.defineProperty,fe=Object.getOwnPropertyDescriptor,L=(e,t,n,i)=>{for(var s=i>1?void 0:i?fe(t,n):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(s=(i?o(t,n,s):o(s))||s);return i&&s&&me(t,n,s),s};let N=class extends P{constructor(){super(...arguments),this.config=null,this.height="200px",this.label="Finance chart",this.chart=null,this.gen=0}render(){return this.height==="fill"?a`<div style="position:absolute;inset:0"><canvas role="img" aria-label=${this.label}></canvas></div>`:a`<div style="position:relative;height:${this.height};width:100%"><canvas role="img" aria-label=${this.label}></canvas></div>`}async updated(){const e=++this.gen,t=this.querySelector("canvas");if(!t||(this.chart&&(this.chart.destroy(),this.chart=null),!this.config))return;const{Chart:n}=await K(async()=>{const{Chart:i}=await import("./auto-DhYMk4xX.js");return{Chart:i}},[]);e!==this.gen||!this.isConnected||(this.chart=new n(t,{...this.config,options:{...this.config.options,animation:!1}}))}disconnectedCallback(){super.disconnectedCallback(),this.chart?.destroy(),this.chart=null}};L([y({attribute:!1})],N.prototype,"config",2);L([y({type:String})],N.prototype,"height",2);L([y({type:String})],N.prototype,"label",2);N=L([E("finance-chart")],N);var ge=Object.defineProperty,be=Object.getOwnPropertyDescriptor,D=(e,t,n,i)=>{for(var s=i>1?void 0:i?be(t,n):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(s=(i?o(t,n,s):o(s))||s);return i&&s&&ge(t,n,s),s};const ye=240,xe=160;let k=class extends P{constructor(){super(...arguments),this.value="EUR",this.name="currency",this.options=[],this.saved=[],this.open=!1,this.q="",this.px=0,this.py=0,this.flipUp=!1,this._onDoc=e=>{this.open&&!this.contains(e.target)&&this.close()},this._onReflow=e=>{this.open&&(e&&e.target instanceof Node&&this.contains(e.target)||this.close())}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDoc),window.addEventListener("scroll",this._onReflow,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDoc),window.removeEventListener("scroll",this._onReflow,!0)}close(){this.open=!1,this.q=""}toggle(e){if(e.stopPropagation(),this.open){this.close();return}const t=e.currentTarget.getBoundingClientRect(),n=window.innerWidth,s=window.innerHeight-t.bottom,r=t.top;this.flipUp=s<ye+8&&r>s,this.py=this.flipUp?Math.max(8,t.top-4):t.bottom+4,this.px=Math.max(8,Math.min(t.left,n-xe-8)),this.open=!0}pick(e){this.value=e,this.close(),this.dispatchEvent(new CustomEvent("currency-pick",{detail:e,bubbles:!0,composed:!0}))}updated(){this.open&&!window.matchMedia("(pointer: coarse)").matches&&this.querySelector("input.cs-search")?.focus()}render(){const e=this.q.trim().toUpperCase(),t=this.options.length?this.options:this.saved,n=e?t.filter(i=>i.includes(e)):[...this.saved.filter(i=>t.includes(i)),...t.filter(i=>!this.saved.includes(i))];return a`
      <input type="hidden" name=${this.name} .value=${this.value} />
      <button type="button" class="inline-flex h-8 items-center gap-1 px-2 text-xs uppercase bg-surface border border-line rounded hover:border-ink"
        @click=${i=>this.toggle(i)}>${this.value||"—"} <span class="text-[8px] text-muted">▾</span></button>
      ${this.open?a`<div class="rounded-lg border border-line bg-surface shadow-lg w-40"
            style="position:fixed;left:${this.px}px;${this.flipUp?`bottom:${window.innerHeight-this.py}px`:`top:${this.py}px`};z-index:50"
            @click=${i=>i.stopPropagation()}>
            <input type="text" class="cs-search w-full px-2 py-1.5 text-xs border-b border-line bg-bg focus:outline-none" placeholder="Search currency…"
              .value=${this.q} @input=${i=>{this.q=i.target.value}}
              @keydown=${i=>{i.key==="Enter"?(i.preventDefault(),n[0]&&this.pick(n[0])):i.key==="Escape"&&this.close()}} />
            <div class="max-h-52 overflow-y-auto py-1">
              ${n.length?n.map(i=>a`<button type="button"
                    class="flex w-full items-center justify-between px-3 py-1.5 text-sm hover:bg-hover ${i===this.value?"font-semibold text-ink":"text-ink"}"
                    @click=${()=>this.pick(i)}><span>${i}</span>${this.saved.includes(i)?a`<span class="text-[9px] text-muted">saved</span>`:l}</button>`):a`<div class="px-3 py-2 text-xs text-muted">No match</div>`}
            </div>
          </div>`:l}
    `}};D([y({type:String})],k.prototype,"value",2);D([y({type:String})],k.prototype,"name",2);D([y({attribute:!1})],k.prototype,"options",2);D([y({attribute:!1})],k.prototype,"saved",2);D([d()],k.prototype,"open",2);D([d()],k.prototype,"q",2);D([d()],k.prototype,"px",2);D([d()],k.prototype,"py",2);D([d()],k.prototype,"flipUp",2);k=D([E("currency-select")],k);var ve=Object.defineProperty,$e=Object.getOwnPropertyDescriptor,h=(e,t,n,i)=>{for(var s=i>1?void 0:i?$e(t,n):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(s=(i?o(t,n,s):o(s))||s);return i&&s&&ve(t,n,s),s};const we=["expenses","fixed","savings","donut"],H=["#6366f1","#8b5cf6","#ec4899","#f59e0b","#10b981","#06b6d4","#ef4444","#84cc16","#f97316","#14b8a6","#a855f7","#3b82f6","#eab308","#22c55e","#e11d48","#0ea5e9","#d946ef","#65a30d"],z=e=>H[e%H.length],ke=["🍎","🛒","🍕","🍔","☕","🍺","🚗","⛽","🏠","💡","💧","❤️","💊","🏥","🛍️","👕","🎬","🎮","🎵","✈️","🏖️","💻","📱","📶","🐤","👶","🎓","🎁","💰","🏦","📈","🐱","⚽","🏋️","🔧","📚","🎉","✂️","🌳","🚌"],F=[{key:"type",label:"Type"},{key:"category",label:"Category"},{key:"amount",label:"Amount"},{key:"frequency",label:"Frequency"},{key:"next",label:"Next due"},{key:"account",label:"Account"},{key:"end",label:"End"}],Ce=["type","amount","frequency","next","category"];function C(){return new Date().toISOString().slice(0,7)}function G(e,t){const[n,i]=e.split("-").map(Number),s=new Date(Date.UTC(n,i-1+t,1));return`${s.getUTCFullYear()}-${String(s.getUTCMonth()+1).padStart(2,"0")}`}function I(e){const[t,n]=e.split("-").map(Number);return!t||!n?e:new Date(Date.UTC(t,n-1,1)).toLocaleDateString(void 0,{month:"short",year:"numeric",timeZone:"UTC"})}let u=class extends P{constructor(){super(...arguments),this.tab="budget",this.month=C(),this.loading=!0,this.loadError=!1,this.loadRevision=0,this.base="EUR",this.budget=null,this.expandedCat=null,this.catTxns=[],this.newCat="",this.newCatIcon="",this.emojiPickerFor=null,this.showHidden=!1,this.logDay=new Date().getDate(),this.networth=null,this.recurring=[],this.recurringLoaded=!1,this.recurringIncome=null,this.year=null,this.yearN=new Date().getUTCFullYear(),this.expandedYearMonth=null,this.yearMonthTxns=[],this.editingSavings=!1,this.editingGoals=!1,this.editingTxnId=null,this.savingTxn=!1,this.saveError="",this.savingAccount=!1,this.confirmDelete=null,this.showIncome=!1,this.incomeTxns=[],this.showAccountAdd=!1,this.editingBalanceId=null,this.showRecurringAdd=!1,this.editingRecurId=null,this.cancelingRecurId=null,this.recurringColumns=[...Ce],this.currencies=["EUR"],this.supportedCurrencies=[],this.lastCurrency="EUR",this.showSettings=!1,this.demoMode=!1,this.cards={savingsGoal:!0,fixedPayments:!0,expenseDonut:!0},this.recurringAsPaid=!1,this.showEnded=!1,this.budgetLayout=null,this.dragCardId=null,this.dropTarget=null,this._onOps=e=>{e.detail?.action==="refresh"&&this.refresh()},this._onCurrencyPick=e=>{const t=e.detail;t&&(this.lastCurrency=t,!this.currencies.includes(t)&&this.supportedCurrencies.includes(t)&&this.saveCurrencies([...this.currencies,t]))},this.onCardDragEnd=()=>{this.dragCardId=null,this.dropTarget=null}}connectedCallback(){super.connectedCallback(),this.loadSettings(),this.refresh(),document.addEventListener("ops-event",this._onOps),this.addEventListener("currency-pick",this._onCurrencyPick)}async loadSettings(){try{const e=await fetch("/api/finance/settings");if(!e.ok)return;const t=await e.json();Array.isArray(t.currencies)&&t.currencies.length&&(this.currencies=t.currencies),Array.isArray(t.supportedCurrencies)&&(this.supportedCurrencies=t.supportedCurrencies),t.lastCurrency&&(this.lastCurrency=t.lastCurrency),t.baseCurrency&&(this.base=t.baseCurrency),t.recurringColumns&&t.recurringColumns.length&&(this.recurringColumns=t.recurringColumns),t.cards&&(this.cards={...this.cards,...t.cards}),typeof t.recurringAsPaid=="boolean"&&(this.recurringAsPaid=t.recurringAsPaid),Array.isArray(t.budgetLayout)&&t.budgetLayout.length&&(this.budgetLayout=t.budgetLayout)}catch{}}renderCurrencySelect(e){const t=this.supportedCurrencies.length?this.supportedCurrencies:this.currencies;return a`<currency-select name="currency" .value=${e} .saved=${this.currencies}
      .options=${t.includes(e)?t:[e,...t]}></currency-select>`}async changeBaseCurrency(e){await this.post("/base-currency",{currency:e}),await this.loadSettings(),await this.refresh()}async saveCurrencies(e){await this.post("/currencies",{currencies:e}),await this.loadSettings()}addCurrency(e){!e||this.currencies.includes(e)||this.saveCurrencies([...this.currencies,e])}removeCurrency(e){e!==this.base&&this.saveCurrencies(this.currencies.filter(t=>t!==e))}toggleCard(e){this.cards={...this.cards,[e]:!this.cards[e]},this.post("/cards",{cards:{[e]:this.cards[e]}})}toggleRecurringAsPaid(){this.recurringAsPaid=!this.recurringAsPaid,(async()=>(await this.post("/recurring-as-paid",{value:this.recurringAsPaid}),await this.refresh()))()}renderSettings(){const e=this.supportedCurrencies.filter(n=>!this.currencies.includes(n)),t=[["savingsGoal","Savings goal"],["fixedPayments","Fixed payments"],["expenseDonut","Expense breakdown"]];return a`
      <section class="mana-card fin-settings" id="finance-settings">
        <div class="fin-card-header">
          <h2>Finance settings</h2>
          <button type="button" class="fin-icon-btn" aria-label="Close Finance settings"
            @click=${()=>{this.showSettings=!1}}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>
        </div>
        <div class="fin-settings-grid">
          <label for="finance-base">Base currency</label>
          <select id="finance-base" class="fin-field"
            @change=${n=>void this.changeBaseCurrency(n.target.value)}>
            ${(this.supportedCurrencies.length?this.supportedCurrencies:this.currencies).map(n=>a`<option value=${n} ?selected=${n===this.base}>${n}</option>`)}
          </select>
          <span>My currencies</span>
          <div class="fin-currencies">
            ${this.currencies.map(n=>a`<span>
              ${n}
              ${n!==this.base?a`<button type="button" class="fin-icon-btn" aria-label=${`Remove ${n}`}
                @click=${()=>this.removeCurrency(n)}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>`:l}
            </span>`)}
            ${e.length?a`<select class="fin-field" aria-label="Add currency"
              @change=${n=>{const i=n.target;i.value&&this.addCurrency(i.value),i.value=""}}>
              <option value="">Add currency</option>
              ${e.map(n=>a`<option value=${n}>${n}</option>`)}
            </select>`:l}
          </div>
          <h3>Budget</h3>
          <span>Expense categories</span>
          <button type="button" class="fin-text-btn justify-self-start" aria-label="Edit categories"
            @click=${()=>{this.showSettings=!1,this.setTab("budget"),this.editingGoals||this.toggleEditGoals()}}>Edit</button>
          ${t.map(([n,i])=>a`<span>${i}</span>
            <sc-toggle .label=${i} .checked=${this.cards[n]} @sc-change=${()=>this.toggleCard(n)}></sc-toggle>`)}
          <span class="fin-settings-info">Count recurring payments as spent
            <button type="button" class="fin-icon-btn" aria-label="About counting recurring payments as spent"
              popovertarget="finance-recurring-help"><sc-icon name="lucide-info" aria-hidden="true"></sc-icon></button>
            <span id="finance-recurring-help" popover="auto" class="fin-info-popover">Include this month’s recurring expenses in Spent from day one. Otherwise, they appear as due until paid.</span>
          </span>
          <sc-toggle label="Count recurring payments as spent" .checked=${this.recurringAsPaid} @sc-change=${()=>this.toggleRecurringAsPaid()}></sc-toggle>
          <h3>Recurring</h3>
          <span>Table columns</span>
          <div class="fin-column-choices" role="group" aria-label="Recurring table columns">
            ${F.map(n=>{const i=this.recurringColumns.includes(n.key);return a`<button type="button" class="fin-text-btn" aria-pressed=${i} @click=${()=>this.toggleColumn(n.key)}>
                <sc-icon name="lucide-${i?"check":"plus"}" aria-hidden="true"></sc-icon>${n.label}</button>`})}
          </div>
        </div>
      </section>`}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("ops-event",this._onOps),this.removeEventListener("currency-pick",this._onCurrencyPick)}updated(e){["tab","month","yearN","expandedCat","showIncome","budget"].some(n=>e.has(n))&&this.publishView()}publishView(){const e={budget:"Budget",recurring:"Recurring",networth:"Net worth",year:"Year"};let t;if(this.tab==="budget"){if(t=`${I(this.month)}`,this.showIncome&&(t+=", income panel open"),this.expandedCat!=null){const n=this.budget?.categories.find(i=>i.id===this.expandedCat);t+=`, expanded category "${n?.name??this.expandedCat}" (this month's transactions listed)`}}else this.tab==="year"?t=`${this.yearN} · spending-by-category chart + monthly income/spent/saved table`:this.tab==="networth"?t=`${I(this.month)} · accounts grouped by bucket + net-worth trend`:t="recurring income/expenses table";Q.getState().setViewContext({tool:"finance",summary:`Finance · ${e[this.tab]} tab · ${t}`})}async refresh(){const e=++this.loadRevision,{tab:t,month:n,yearN:i}=this,s=()=>e===this.loadRevision,r=async o=>{const p=await fetch(`/api/finance${o}`);if(!p.ok)throw new Error("Finance request failed");return p.json()};this.loading=!0,this.loadError=!1;try{if(t==="budget"){const o=await r(`/budget?month=${n}`);if(!s())return;this.budget=o,this.base=o.baseCurrency,await Promise.all([this.expandedCat==null?void 0:this.loadCatTxns(this.expandedCat),this.showIncome?this.loadIncomeTxns():void 0])}else if(t==="networth"){const o=await r(`/networth?month=${n}`);if(!s())return;this.networth=o,this.base=o.baseCurrency}else if(t==="recurring"){const[o,p,m]=await Promise.all([r("/recurring"),r("/settings").catch(()=>null),r(`/budget?month=${C()}`).catch(()=>null)]);if(!s())return;this.recurring=o.items,this.recurringLoaded=!0,p?.recurringColumns?.length&&(this.recurringColumns=p.recurringColumns),this.recurringIncome=m?m.income.actual+(m.income.committed??0):null,m&&(this.base=m.baseCurrency)}else{const o=await r(`/year?year=${i}`);if(!s())return;this.year=o,this.base=o.baseCurrency}}catch{s()&&(this.loadError=!0)}finally{s()&&(this.loading=!1)}}async loadCatTxns(e){const t=this.month;try{const n=await fetch(`/api/finance/transactions?month=${t}&categoryId=${e}`);if(!n.ok)return;const{items:i}=await n.json();this.month===t&&this.expandedCat===e&&(this.catTxns=i)}catch{}}async loadIncomeTxns(){const e=this.month;try{const t=await fetch(`/api/finance/transactions?month=${e}&type=income`);if(!t.ok)return;const{items:n}=await t.json();this.month===e&&this.showIncome&&(this.incomeTxns=n)}catch{}}async toggleIncome(){this.showIncome=!this.showIncome,this.showIncome&&(this.incomeTxns=[],await this.loadIncomeTxns())}async post(e,t){await fetch(`/api/finance${e}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}async del(e){await fetch(`/api/finance${e}`,{method:"DELETE"})}async patch(e,t){await fetch(`/api/finance${e}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}fmt(e,t=this.base,n=0){try{return new Intl.NumberFormat(void 0,{style:"currency",currency:t,currencyDisplay:"narrowSymbol",minimumFractionDigits:0,maximumFractionDigits:n}).format(e)}catch{return`${Math.round(e)} ${t}`}}fmtShort(e){const t=Math.abs(e),n=t>=1e3?`${(e/1e3).toFixed(t>=1e4?0:1)}k`:String(Math.round(e));return`${this.base==="EUR"?"€":""}${n}`}infoTip(e,t){return a`<button type="button" class="fin-info-btn" title=${t} aria-label=${t} popovertarget=${e}>
        <sc-icon name="lucide-info" aria-hidden="true"></sc-icon></button>
      <span id=${e} popover="auto" class="fin-info-popover">${t}</span>`}stat(e,t,n=""){return a`<div class="fin-stat">
      <span>${e}${n?this.infoTip(`fin-info-${e.replace(/\W+/g,"-").toLowerCase()}`,n):l}</span>
      <strong class="tabular-nums">${this.fmt(t,this.base,2)}</strong>
    </div>`}renderUtilities(){return a`<div class="fin-utilities">
      <button type="button" class="fin-icon-btn" aria-label="Hide amounts" aria-pressed=${this.demoMode}
        @click=${()=>{this.demoMode=!this.demoMode}}><sc-icon name="lucide-${this.demoMode?"eye-off":"eye"}" aria-hidden="true"></sc-icon></button>
      <button type="button" class="fin-icon-btn" aria-label="Finance settings" aria-expanded=${this.showSettings}
        @click=${()=>this.toggleSettings()}><sc-icon name="lucide-settings" aria-hidden="true"></sc-icon></button>
    </div>`}summary(e,t,n=l,i=""){return a`<section class="fin-summary" aria-label=${e}>
      ${this.renderUtilities()}
      ${this.renderPeriod()}
      ${n}
      <div class="fin-headline">
        <span>${e}${i?this.infoTip("fin-info-headline",i):l}</span>
        <strong class="tabular-nums ${t<0?"fin-negative":""}">${this.fmt(t,this.base,2)}</strong>
      </div>
    </section>`}renderPeriod(){if(this.tab==="recurring")return a`<div class="fin-period"><span class="fin-period-label">${I(C())}</span></div>`;const e=this.tab==="year",t=e?String(this.yearN):I(this.month),n=e?"year":"month",i=s=>e?this.gotoYear(s):this.gotoMonth(s);return a`<div class="fin-period" role="group" aria-label=${`Browse by ${n}`}>
      <button type="button" class="fin-icon-btn" aria-label=${`Previous ${n}`} @click=${()=>i(-1)}>
        <sc-icon name="lucide-chevron-left" aria-hidden="true"></sc-icon>
      </button>
      ${!e&&this.month!==C()?a`<button type="button" class="fin-period-label" aria-label=${`${t}. Jump to current month`}
            @click=${()=>this.toCurrentMonth()}>${t}</button>`:a`<span class="fin-period-label">${t}</span>`}
      <button type="button" class="fin-icon-btn" aria-label=${`Next ${n}`} @click=${()=>i(1)}>
        <sc-icon name="lucide-chevron-right" aria-hidden="true"></sc-icon>
      </button>
    </div>`}iconUrl(e){if(!/\p{Extended_Pictographic}/u.test(e))return null;const n=[.../\u200D/.test(e)?e:e.replace(/\uFE0F/g,"")].map(i=>i.codePointAt(0).toString(16)).join("-");return n?`/twemoji/${n}.svg`:null}renderIcon(e){if(!e)return a`<span class="text-muted text-sm">•</span>`;const t=this.iconUrl(e);return t?a`<img src=${t} alt="" class="w-5 h-5 select-none" draggable="false"
          @error=${n=>{n.target.replaceWith(Object.assign(document.createElement("span"),{className:"text-sm",textContent:e}))}} />`:a`<span class="text-sm">${e}</span>`}setTab(e){this.tab!==e&&(this.tab=e,this.saveError="",this.querySelector(".fin-scroll")?.scrollTo({top:0}),this.refresh())}toggleSettings(){this.showSettings=!this.showSettings,this.showSettings&&this.updateComplete.then(()=>{this.querySelector(".fin-scroll")?.scrollTo({top:0})})}gotoMonth(e){this.month=G(this.month,e),this.logDay=this.defaultLogDay(),this.expandedCat=null,this.editingSavings=!1,this.refresh()}toCurrentMonth(){const e=C();this.month!==e&&(this.month=e,this.logDay=this.defaultLogDay(),this.expandedCat=null,this.editingSavings=!1,this.refresh())}daysInMonth(e){const[t,n]=e.split("-").map(Number);return new Date(Date.UTC(t,n,0)).getUTCDate()}defaultLogDay(){return this.month===C()?new Date().getDate():this.daysInMonth(this.month)}stepDay(e){const t=this.daysInMonth(this.month);this.logDay=Math.min(t,Math.max(1,this.logDay+e))}fmtLogDay(){const[e,t]=this.month.split("-").map(Number),n=Math.min(this.logDay,this.daysInMonth(this.month));return new Date(Date.UTC(e,t-1,n)).toLocaleDateString(void 0,{weekday:"short",day:"numeric",timeZone:"UTC"})}renderDayPicker(){return a`
      <div class="fin-day-picker" role="group" aria-label="Transaction date">
        <button type="button" class="fin-icon-btn" aria-label="Earlier day"
          @click=${()=>this.stepDay(-1)}>‹</button>
        <span class="min-w-[3.25rem] text-center text-sm tabular-nums text-ink select-none">${this.fmtLogDay()}</span>
        <button type="button" class="fin-icon-btn" aria-label="Later day"
          @click=${()=>this.stepDay(1)}>›</button>
      </div>
    `}async toggleCat(e){if(this.expandedCat===e){this.expandedCat=null,this.catTxns=[];return}this.catTxns=[],this.expandedCat=e,await this.loadCatTxns(e)}async addCategory(){const e=this.newCat.trim();e&&(await this.post("/category",{name:e,icon:this.newCatIcon||null}),this.newCat="",this.newCatIcon="",this.emojiPickerFor=null,await this.refresh())}pickEmoji(e,t){if(e==="new"){this.newCatIcon=t,this.emojiPickerFor=null;return}(async()=>(await this.patch(`/category/${e}`,{icon:t||null}),this.emojiPickerFor=null,await this.refresh()))()}saveCatName(e,t){const n=t.trim();n&&this.patch(`/category/${e}`,{name:n})}renderEmojiPalette(e){return a`
      <div class="px-4 py-2 border-t border-line bg-bg/40 flex flex-wrap gap-1" @click=${t=>t.stopPropagation()}>
        ${ke.map(t=>a`<button type="button" class="w-7 h-7 rounded hover:bg-hover flex items-center justify-center text-lg leading-none"
            @click=${()=>this.pickEmoji(e,t)}>${t}</button>`)}
        <button type="button" class="px-2 text-[11px] text-muted hover:text-ink self-center" @click=${()=>this.pickEmoji(e,"")}>none</button>
      </div>
    `}async logTxn(e,t,n,i,s,r){if(!Number.isFinite(n)||n<=0)return;if(!(await fetch("/api/finance/transaction",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({type:t,amount:n,currency:i||this.base,categoryId:e,name:s,date:r})})).ok)throw new Error("Transaction save failed");await this.refresh()}async setBudget(e,t){Number.isFinite(t)&&(await this.post("/budget",{categoryId:e,amount:t,month:this.month}),await this.refresh())}toggleEditGoals(){this.editingGoals=!this.editingGoals,this.emojiPickerFor=null,this.editingGoals?this.expandedCat=null:this.refresh()}saveGoalInline(e,t){!Number.isFinite(t)||t<0||this.post("/budget",{categoryId:e,amount:t,month:this.month})}async deleteTxn(e){await this.del(`/transaction/${e}`),await this.refresh()}startEditTxn(e){e.recurring_id==null&&(this.editingTxnId=e.id)}onSaveTxn(e,t){e.preventDefault();const n=e.target,i=n.elements.namedItem("date")?.value||t.date,s=n.elements.namedItem("name")?.value.trim()??"",r=Number(n.elements.namedItem("amount")?.value),o=(n.elements.namedItem("currency")?.value||t.original_currency).toUpperCase().trim();!Number.isFinite(r)||r<=0||this.saveTxnEdit(t.id,{date:i,name:s,amount:r,currency:o})}async saveTxnEdit(e,t){await this.patch(`/transaction/${e}`,t),this.editingTxnId=null,await this.refresh()}async archiveCategory(e){await this.patch(`/category/${e.id}`,{active:0}),this.expandedCat=null,await this.refresh()}async restoreCategory(e){await this.patch(`/category/${e}`,{active:1}),await this.refresh()}deleteCategoryHard(e){this.confirmDelete={path:`/category/${e.id}`,title:`Delete ${e.name}?`,detail:"This permanently removes the category."}}async removeConfirmed(){const e=this.confirmDelete;if(e)try{if(!(await fetch(`/api/finance${e.path}`,{method:"DELETE"})).ok)throw new Error("Delete failed");this.confirmDelete=null,this.editingRecurId=null,await this.refresh()}catch{this.confirmDelete=null,this.saveError="Couldn’t delete the item. Try again."}}onQuickAdd(e,t,n){e.preventDefault();const i=e.target,s=Number(i.elements.namedItem("amount")?.value),r=(i.elements.namedItem("currency")?.value||this.base).toUpperCase().trim(),o=i.elements.namedItem("name")?.value.trim()||"";this.lastCurrency=r;const p=Math.min(this.logDay,this.daysInMonth(this.month)),m=`${this.month}-${String(p).padStart(2,"0")}`;!Number.isFinite(s)||s<=0||this.savingTxn||(this.savingTxn=!0,this.saveError="",this.logTxn(t,n,s,r,o,m).then(()=>i.reset()).catch(()=>{this.saveError="Couldn’t log the transaction. Try again."}).finally(()=>{this.savingTxn=!1}))}renderBar(e){return a`
      <div class="h-1.5 w-full rounded-full bg-line overflow-hidden">
        <div class="h-full rounded-full bg-accent-auto" style="width:${Math.min(100,e)}%"></div>
      </div>
    `}renderQuickAdd(e,t){return a`
      <form class="fin-quick-add" @submit=${n=>this.onQuickAdd(n,e,t)}>
        <div>
          <label>Amount<input name="amount" type="number" min="0.01" step="any" inputmode="decimal" required class="fin-field" /></label>
          ${this.renderCurrencySelect(this.lastCurrency)}
          ${this.renderDayPicker()}
        </div>
        <div>
          <label>Description<input name="name" type="text" class="fin-field" /></label>
          <button type="submit" class="fin-primary" ?disabled=${this.savingTxn}>Log ${t}</button>
        </div>
      </form>
    `}renderTxnRow(e){const t=e.recurring_id!=null;return this.editingTxnId===e.id?a`
        <li class="py-1">
          <form class="flex flex-wrap items-center gap-1.5 text-sm" @submit=${n=>this.onSaveTxn(n,e)}>
            <mana-date-picker name="date" label="Date" .value=${e.date}
              field-class="px-1.5 py-1 text-xs bg-surface border border-line rounded"></mana-date-picker>
            <input name="name" type="text" .value=${e.name??""} placeholder="what for…"
              class="flex-1 min-w-[5rem] px-2 py-1 bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            <input name="amount" type="number" step="0.01" inputmode="decimal" .value=${String(e.original_amount)}
              class="w-20 px-2 py-1 text-right bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            ${this.renderCurrencySelect(e.original_currency)}
            <button type="submit" class="px-2 py-1 text-xs rounded border border-ink text-ink hover:bg-hover">Save</button>
            <button type="button" class="sm:hidden px-2 py-1 text-xs text-muted hover:text-red-500" @click=${()=>{this.editingTxnId=null,this.deleteTxn(e.id)}}>Delete</button>
            <button type="button" class="px-2 py-1 text-xs text-muted hover:text-ink" @click=${()=>{this.editingTxnId=null}}>Cancel</button>
          </form>
        </li>
      `:a`
      <li class="group flex items-center gap-2 py-1 text-sm ${t?"italic":""}">
        <span class="text-muted text-xs w-16 shrink-0 ${t?"":"cursor-pointer"}" @click=${()=>this.startEditTxn(e)}>${e.date.slice(5)}</span>
        <span class="flex-1 min-w-0 truncate ${t?"text-muted":"text-ink cursor-pointer hover:underline decoration-dotted underline-offset-2"}"
          @click=${()=>this.startEditTxn(e)} title=${t?"":"Edit"}>
          ${t?a`<span class="not-italic" title="Recurring — manage in the Recurring tab">↻ </span>`:l}${e.name||(e.type==="income"?"income":"—")}
        </span>
        <span class="shrink-0 tabular-nums ${t?"":"cursor-pointer"} ${e.type==="income"?"text-green-600":t?"text-muted":"text-ink"}"
          @click=${()=>this.startEditTxn(e)}>
          ${e.base!=null?this.fmt(e.base,this.base,2):this.fmt(e.original_amount,e.original_currency,2)}
        </span>
        ${e.original_currency!==e.baseCurrency?a`<span class="text-[10px] text-muted shrink-0">${e.original_amount} ${e.original_currency}</span>`:l}
        ${t?a`<span class="w-3 shrink-0"></span>`:a`<button type="button" class="text-[10px] text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 shrink-0"
              @click=${()=>void this.deleteTxn(e.id)} title="Delete">×</button>`}
      </li>
    `}renderCatTxns(){return this.catTxns.length?a`
      <ul class="px-3 pb-1">
        ${this.catTxns.map(e=>this.renderTxnRow(e))}
      </ul>
    `:a`<p class="px-3 py-2 text-xs text-muted">No transactions this month.</p>`}renderCategory(e,t=!1){const n=this.editingGoals,i=this.expandedCat===e.id&&!n&&!t,s=e.committed??0,r=e.spent+s,o=e.budget>0&&r>e.budget,m=e.budget>0&&r>0?a`<span class="fin-category-progress" aria-hidden="true">
          <span class=${o?"fin-over":""} style="width:${Math.min(100,100*r/e.budget)}%"></span>
        </span>`:l,f=a`
      ${this.renderIcon(e.icon)}
      <span class="fin-category-name">${e.name}${m}</span>`;return a`
      <li class="fin-row-item" data-category=${e.id}>
        <div class="fin-category-row ${i?"fin-row-open":""}">
          ${n?a`<div class="fin-category-identity">
            <button type="button" class="fin-icon-btn" aria-label=${`Change icon for ${e.name}`}
              @click=${c=>{c.stopPropagation(),this.emojiPickerFor=this.emojiPickerFor===e.id?null:e.id}}>${this.renderIcon(e.icon)}</button>
            <input class="fin-field" type="text" aria-label=${`Name of ${e.name}`} .value=${e.name}
              @change=${c=>this.saveCatName(e.id,c.target.value)} />
          </div>`:t?a`<div class="fin-category-identity">${f}</div>`:a`<button type="button" class="fin-category-identity fin-category-trigger" aria-expanded=${i}
                @click=${()=>void this.toggleCat(e.id)}>${f}</button>`}
          <div class="fin-category-bar">${n||t?l:m}</div>
          <div class="fin-category-actual">
            ${e.spent||s?a`<strong class="tabular-nums ${o?"fin-negative":""}">${this.fmt(e.spent,this.base,2)}</strong>`:l}
            ${s>0?a`<small class="tabular-nums">${this.fmt(s,this.base,2)} due</small>`:l}
          </div>
          ${n?a`<input class="fin-field fin-goal-field tabular-nums" type="number" min="0" step="any" inputmode="decimal"
            aria-label=${`Budget goal for ${e.name}`} .value=${e.budget>0?String(e.budget):""}
            @change=${c=>this.saveGoalInline(e.id,Number(c.target.value))} />`:a`<span class="fin-category-goal tabular-nums">${e.budget>0?this.fmt(e.budget):l}</span>`}
          ${t?a`<div class="fin-category-actions">
            <button type="button" class="fin-text-btn" @click=${()=>void this.restoreCategory(e.id)}>Unhide</button>
            <button type="button" class="fin-text-btn fin-negative" @click=${()=>void this.deleteCategoryHard(e)}>Delete</button>
          </div>`:n?a`<div class="fin-category-actions">
            <button type="button" class="fin-text-btn" @click=${()=>void this.archiveCategory(e)}>Hide</button>
          </div>`:l}
        </div>
        ${n&&this.emojiPickerFor===e.id?this.renderEmojiPalette(e.id):l}
        ${i?a`<div class="fin-category-detail">
          ${this.renderQuickAdd(e.id,"expense")}
          ${this.renderCatTxns()}
        </div>`:l}
      </li>
    `}renderIncomePanel(){const e=this.budget?.income.committedItems??[],t=this.incomeTxns.reduce((s,r)=>s+(r.base??0),0),n=e.reduce((s,r)=>s+r.base,0),i=s=>new Date(`${s}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"});return a`
      <div class="mana-card overflow-hidden">
        <div class="flex items-center justify-between px-4 py-2 border-b border-line bg-bg/40">
          <span class="text-[10px] text-muted">Income · ${I(this.month)}</span>
          <span class="text-sm font-semibold tabular-nums text-emerald-600">${this.fmt(t+n)}</span>
        </div>
        ${this.incomeTxns.length||e.length?a`<ul class="px-3 py-1">
              ${this.incomeTxns.map(s=>this.renderTxnRow(s))}
              ${e.map(s=>a`
                <li class="flex items-center gap-2 py-1 text-sm italic text-muted" title="Expected recurring income">
                  <span class="text-xs w-16 shrink-0">${i(s.date)}</span>
                  <span class="flex-1 min-w-0 truncate"><span class="not-italic">↻ </span>${s.name}</span>
                  <span class="shrink-0 tabular-nums text-emerald-600/70">${this.fmt(s.base)}</span>
                  <span class="text-[10px] shrink-0">expected</span>
                </li>`)}
            </ul>`:a`<p class="px-4 py-2 text-xs text-muted">No income logged this month.</p>`}
        <div class="border-t border-line">${this.renderQuickAdd(null,"income")}</div>
      </div>
    `}presentCards(e){const t=this.cards.expenseDonut&&e.categories.some(n=>n.spent>0);return we.filter(n=>n==="expenses"?!0:n==="savings"?this.cards.savingsGoal:n==="fixed"?this.cards.fixedPayments&&e.fixedPayments.count>0:t)}effectiveLayout(e){const t=this.presentCards(e),n=new Set(t),i=(this.budgetLayout??[]).filter(r=>n.has(r.id)).map(r=>({id:r.id,span:1})),s=new Set(i.map(r=>r.id));for(const r of t)s.has(r)||i.push({id:r,span:1});return i}async saveBudgetLayout(e){this.budgetLayout=e,await this.post("/budget-layout",{layout:e})}onCardDragStart(e,t){if(this.dragCardId=t,e.dataTransfer){e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",t);const n=e.currentTarget.closest("[data-card]");n&&e.dataTransfer.setDragImage(n,24,16)}}dropModeFor(e,t){const n=t.getBoundingClientRect();return(e.clientY-n.top)/n.height<.5?"stack-before":"stack-after"}onCardDragOver(e,t){if(!this.dragCardId||t===this.dragCardId||t==="expenses")return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");const n=this.dropModeFor(e,e.currentTarget);(this.dropTarget?.id!==t||this.dropTarget?.mode!==n)&&(this.dropTarget={id:t,mode:n})}onCardDrop(e,t){e.preventDefault();const n=this.dragCardId,i=this.dropTarget?.mode;if(this.dragCardId=null,this.dropTarget=null,!n||!i||n===t||!this.budget)return;const s=this.effectiveLayout(this.budget),r=s.find(m=>m.id===n);if(!r)return;const o=s.filter(m=>m.id!==n),p=o.findIndex(m=>m.id===t);p<0||(o.splice(i==="stack-before"?p:p+1,0,r),this.saveBudgetLayout(o))}cardContent(e,t,n){return e==="expenses"?this.renderExpensesCard(t):e==="savings"?this.renderSavingsCard(t,n):e==="fixed"?this.renderFixedCard(t,n):this.renderExpenseDonut(t)}renderDropIndicator(e){const t="pointer-events-none absolute z-20 rounded-full bg-blue-500",n=e==="stack-before"?`${t} -top-2 left-2 right-2 h-1`:`${t} -bottom-2 left-2 right-2 h-1`;return a`<div class=${n}></div>`}renderCardTile(e,t,n,i=!1){const s=this.dropTarget?.id===e?this.dropTarget.mode:null;return a`
      <div data-card=${e} class="group relative min-w-0 w-full ${i?"fin-fill":""}"
        @dragover=${r=>this.onCardDragOver(r,e)}
        @drop=${r=>this.onCardDrop(r,e)}>
        ${t}
        ${n?a`<button type="button" draggable="true" title="Drag to rearrange"
          class="hidden @2xl:flex absolute top-1.5 right-full z-10 h-6 w-4 items-center justify-center rounded-md
                 text-sm text-muted/60 hover:text-ink hover:bg-hover cursor-grab active:cursor-grabbing
                 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
          aria-label="Drag to rearrange"
          @dragstart=${r=>this.onCardDragStart(r,e)}
          @dragend=${this.onCardDragEnd} @click=${r=>r.stopPropagation()}>
          <sc-icon name="lucide-grip-vertical"></sc-icon>
        </button>`:l}
        ${s?this.renderDropIndicator(s):l}
      </div>
    `}renderCardGrid(e,t){const n=this.effectiveLayout(e).filter(s=>s.id!=="expenses"),i=(s,r=!1)=>this.renderCardTile(s,this.cardContent(s,e,t),s!=="expenses"&&n.length>1,r);return a`
      <div class="fin-card-grid ${n.length?"":"fin-card-grid-solo"}">
        <div class="min-w-0 w-full">${i("expenses")}</div>
        ${n.length?a`<div class="fin-side-column">
          ${n.map((s,r)=>i(s.id,r===n.length-1))}
        </div>`:l}
      </div>
    `}renderExpensesCard(e){const t=e.categories.filter(i=>i.active===1),n=e.categories.filter(i=>i.active===0);return a`
      <section class="mana-card fin-expenses" aria-label="Expenses">
        <div class="fin-card-header">
          <h2>Expenses</h2>
          ${this.editingGoals?a`<button type="button" class="fin-text-btn"
            @click=${()=>this.toggleEditGoals()}>Done</button>`:l}
        </div>
        ${this.editingGoals?a`
              ${this.emojiPickerFor==="new"?this.renderEmojiPalette("new"):l}
              <div class="flex gap-2 px-3 py-2 border-t border-line">
                <button type="button" class="w-9 h-9 shrink-0 rounded-lg border border-line flex items-center justify-center hover:bg-hover"
                  aria-label="Pick an icon" @click=${()=>{this.emojiPickerFor=this.emojiPickerFor==="new"?null:"new"}}>
                  ${this.newCatIcon?this.renderIcon(this.newCatIcon):a`<sc-icon name="lucide-image-plus" class="text-muted" aria-hidden="true"></sc-icon>`}
                </button>
                <input type="text" placeholder="Category name" aria-label="Category name" .value=${this.newCat}
                  class="flex-1 min-w-0 px-3 py-1.5 text-sm bg-bg border border-line rounded-lg focus:outline-none focus:border-ink"
                  @input=${i=>{this.newCat=i.target.value}}
                  @keydown=${i=>{i.key==="Enter"&&(i.preventDefault(),this.addCategory())}} />
                <button type="button" class="fin-primary"
                  @click=${()=>void this.addCategory()}>Add category</button>
              </div>`:l}
        ${t.length?a`<div class="fin-category-row fin-category-head">
          <span>Category</span><span class="fin-category-bar"></span><span>Spent</span><span>Goal</span>
        </div>`:l}
        <ul>
          ${t.length?t.map(i=>this.renderCategory(i)):a`<li class="fin-empty">Add a category to start logging expenses.</li>`}
        </ul>
        ${n.length?a`
              <div class="fin-hidden-section">
                <button type="button" class="px-4 py-2 text-[11px] ${this.showHidden?"text-ink":"text-muted"} hover:text-ink"
                  @click=${()=>{this.showHidden=!this.showHidden}}>Hidden categories (${n.length})</button>
                ${this.showHidden?a`<ul>${n.map(i=>this.renderCategory(i,!0))}</ul>`:l}
              </div>`:l}
      </section>
    `}renderBudget(){const e=this.budget;if(!e)return l;const t=e.income.actual+(e.income.committed??0);return a`
      ${this.summary("Left to spend",e.leftToSpend,a`<div class="fin-stats">
        <button type="button" class="fin-stat fin-income" aria-expanded=${this.showIncome} aria-label="View and log income"
          @click=${()=>void this.toggleIncome()}>
          <span>Income <sc-icon name="lucide-${this.showIncome?"chevron-up":"chevron-down"}" aria-hidden="true"></sc-icon></span>
          <strong class="tabular-nums">${this.fmt(t)}</strong>
        </button>
        ${this.stat("Spent",e.totalSpent)}
      </div>`)}
      ${this.showIncome?this.renderIncomePanel():l}
      ${this.renderCardGrid(e,t)}
    `}onSaveSavings(e){e.preventDefault();const t=e.target,n=Number(t.elements.namedItem("amount").value);!Number.isFinite(n)||n<0||(async()=>(await this.post("/savings-goal",{month:this.month,amount:n}),this.editingSavings=!1,await this.refresh()))()}renderSavingsCard(e,t){const n=e.savingsGoal,i=t-e.totalSpent-e.totalCommitted,s=n&&n>0?Math.round(i/n*100):0;return a`
      <div class="mana-card px-4 py-3">
        <div class="flex items-baseline justify-between">
          <h2 class="fin-card-subtitle">Savings goal</h2>
          ${n!=null&&!this.editingSavings?a`<span class="text-[11px] tabular-nums ${i>=n?"text-emerald-600":"text-muted"}">${s}%</span>`:l}
        </div>
        ${this.editingSavings?a`
              <form class="mt-1 flex items-center gap-1.5" @submit=${r=>this.onSaveSavings(r)}>
                <input name="amount" type="number" step="1" inputmode="decimal" .value=${n!=null?String(n):""} placeholder="0" autofocus
                  class="w-24 px-2 py-1 text-sm bg-bg border border-line rounded focus:outline-none focus:border-ink" />
                <span class="text-xs text-muted">${this.base}</span>
                <button type="submit" class="ml-auto text-[11px] text-ink hover:underline">Save</button>
                <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.editingSavings=!1}}>cancel</button>
              </form>`:a`
              <button type="button" class="mt-1 block text-left group" title="Edit savings goal" @click=${()=>{this.editingSavings=!0}}>
                ${n!=null?a`<span class="text-lg font-bold tabular-nums text-ink">${this.fmt(Math.max(0,i))}</span><span class="text-xs font-normal text-muted"> / ${this.fmt(n)}</span> <span class="text-[10px] text-muted group-hover:text-ink">✎</span>`:a`<span class="text-sm text-muted group-hover:text-ink">Set a savings goal ✎</span>`}
              </button>
              ${n!=null?a`<div class="mt-1.5">${this.renderBar(Math.max(0,s))}</div>`:l}`}
      </div>
    `}renderFixedCard(e,t){const n=e.fixedPayments,i=t>0?Math.round(n.total/t*100):0,s=r=>new Date(`${r}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"});return a`
      <div class="mana-card px-4 py-3">
        <div class="flex items-baseline justify-between gap-2">
          <h2 class="fin-chart-title">Fixed payments</h2>
          ${t>0?a`<span class="text-xs tabular-nums text-muted">${i}% of income</span>`:l}
        </div>
        <div class="mt-1 text-lg font-bold tabular-nums text-ink">${this.fmt(n.total)}</div>
        ${n.items.length?a`<ul class="fin-fixed-list">
              ${n.items.map(r=>a`<li>
                <span class="text-muted tabular-nums">${s(r.date)}</span>
                <span class="truncate text-ink">${r.name}</span>
                <span class="tabular-nums text-muted text-right">${this.fmt(r.base)}</span>
              </li>`)}
            </ul>`:l}
      </div>
    `}renderExpenseDonut(e){const t=e.categories.filter(i=>i.spent>0).sort((i,s)=>s.spent-i.spent);if(!t.length)return l;const n={type:"doughnut",data:{labels:t.map(i=>i.name),datasets:[{data:t.map(i=>Math.round(i.spent)),backgroundColor:t.map((i,s)=>z(s)),borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:"62%",plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,font:{size:11},padding:8}},tooltip:{callbacks:{label:i=>`${i.label}: ${this.fmt(Number(i.parsed))}`}}}}};return a`
      <div class="mana-card px-4 py-3 flex flex-col">
        <div class="flex items-baseline justify-between mb-1">
          <h2 class="fin-card-subtitle">Expense breakdown</h2>
          <span class="text-[11px] tabular-nums text-muted">${this.fmt(e.totalSpent)}</span>
        </div>
        <finance-chart class="relative block flex-1 min-h-[200px] @2xl:min-h-[160px]" label="Spending by category" .config=${n} height="fill"></finance-chart>
      </div>
    `}onAddAccount(e){e.preventDefault();const t=e.target,n=t.elements.namedItem("name").value.trim(),i=(t.elements.namedItem("currency").value||this.base).toUpperCase().trim(),s=t.elements.namedItem("bucket").value,r=t.elements.namedItem("subtype").value.trim(),o=Number(t.elements.namedItem("openingBalance").value);if(!n||!i||!Number.isFinite(o)||o<=0||this.savingAccount)return;const p=`${this.month}-${String(this.month===C()?new Date().getDate():1).padStart(2,"0")}`,m=s==="Debts"?"debt":"asset";(async()=>{this.savingAccount=!0,this.saveError="";try{if(!(await fetch("/api/finance/account",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:n,currency:i,type:m,bucket:s,subtype:r||null,openingBalance:o,date:p})})).ok)throw new Error("Account save failed");this.showAccountAdd=!1,await this.refresh()}catch{this.saveError="Couldn’t save the account. Try again."}finally{this.savingAccount=!1}})()}onSetBalance(e,t){t.preventDefault();const n=t.target,i=Number(n.elements.namedItem("amount").value);Number.isFinite(i)&&(async()=>(await this.post("/networth",{accountId:e,amount:i}),this.editingBalanceId=null,await this.refresh()))()}renderNwAccount(e){const t=this.editingBalanceId===e.id;return a`
      <li class="border-b border-line/60 last:border-0">
        <button type="button" class="fin-account-row" aria-expanded=${t}
          @click=${()=>{this.editingBalanceId=t?null:e.id}}>
          <span class="flex-1 min-w-0 truncate">
            <span class="text-sm text-ink">${e.name}</span>
            ${e.subtype?a`<span class="ml-1.5 text-[10px] text-muted">${e.subtype}</span>`:l}
          </span>
          <span class="text-sm font-semibold shrink-0 tabular-nums ${e.type==="debt"?"text-red-500":"text-ink"}">
            ${e.base!=null?this.fmt(e.base,this.base,2):this.fmt(e.original,e.currency,2)}
          </span>
        </button>
        ${t?a`
              <form class="fin-form flex gap-2 items-center flex-wrap px-4 py-2 bg-bg/40 border-t border-line"
                @submit=${n=>this.onSetBalance(e.id,n)}>
                <span class="text-[10px] text-muted">Balance</span>
                <input name="amount" type="number" step="any" inputmode="decimal" aria-label="Balance" .value=${String(e.original)}
                  class="w-28 px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <span class="text-xs text-muted">${e.currency}</span>
                <span class="text-[10px] text-muted">last: ${e.asOf}</span>
                <button type="submit" class="ml-auto px-2.5 py-1 text-sm rounded-lg border border-ink text-ink hover:bg-hover">Save (today)</button>
              </form>`:l}
      </li>
    `}renderNetworth(){const e=this.networth;return e?a`
      ${this.summary("Net worth",e.total,a`<div class="fin-stats">
        ${this.stat("Assets",e.groups.filter(t=>t.bucket!=="Debts").reduce((t,n)=>t+n.total,0))}
        ${this.stat("Debts",Math.abs(e.groups.find(t=>t.bucket==="Debts")?.total??0))}
      </div>`)}

      <section aria-label="Accounts">
        <div class="fin-card-header fin-section-header">
          <h2>Accounts</h2>
          <button type="button" class="fin-primary" aria-expanded=${this.showAccountAdd}
            @click=${()=>{this.showAccountAdd=!this.showAccountAdd}}>
            <sc-icon name="lucide-plus" aria-hidden="true"></sc-icon> Add account</button>
        </div>
        ${this.showAccountAdd?a`
              <form class="fin-form flex flex-wrap gap-2 items-center px-3 py-2 rounded-xl border border-line bg-bg/40" @submit=${t=>this.onAddAccount(t)}>
                <input name="name" aria-label="Account name" placeholder="Account name" required autofocus
                  class="flex-1 min-w-[8rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                ${this.renderCurrencySelect(this.lastCurrency)}
                <select name="bucket" aria-label="Account group" class="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="Liquid Assets">Liquid Assets</option>
                  <option value="Investments">Investments</option>
                  <option value="Physical Assets">Physical Assets</option>
                  <option value="Debts">Debts</option>
                </select>
                <input name="subtype" aria-label="Account type" list="nw-subtypes" placeholder="Account type (optional)"
                  class="flex-1 min-w-[7rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <datalist id="nw-subtypes">
                  <option value="Bank Account"></option><option value="Cash"></option><option value="Crypto"></option>
                  <option value="Stocks"></option><option value="Gold Investment"></option><option value="Vehicles"></option>
                  <option value="Primary Residence"></option><option value="Silver"></option>
                </datalist>
                <input name="openingBalance" type="number" inputmode="decimal" min="0.01" step="any" required
                  aria-label="Opening balance" placeholder="Opening balance" class="fin-field fin-opening-balance" />
                <button type="submit" class="fin-primary" ?disabled=${this.savingAccount}>Add account</button>
                <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.showAccountAdd=!1}}>Cancel</button>
              </form>`:l}
        ${e.groups.length?a`<div class="fin-account-grid">
          ${e.groups.map(t=>a`<section class="mana-card">
            <div class="fin-card-header"><h3>${t.bucket}</h3>
              <strong class="tabular-nums ${t.total<0?"fin-negative":""}">${this.fmt(t.total)}</strong>
            </div>
            <ul>${t.accounts.map(n=>this.renderNwAccount(n))}</ul>
          </section>`)}
        </div>`:a`<p class="fin-empty">Add an account to track its balance.</p>`}
      </section>
      ${this.renderNetworthChart(e)}
    `:a`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`}renderNetworthChart(e){if(e.series.length<2)return l;const t=e.series.slice(-24),n=["Liquid Assets","Investments","Physical Assets","Debts"],i={"Liquid Assets":"#6366f1",Investments:"#10b981","Physical Assets":"#f59e0b",Debts:"#ef4444"},s={type:"bar",data:{labels:t.map(r=>r.month),datasets:n.map(r=>({label:r,data:t.map(o=>Math.round(o.buckets[r]??0)),backgroundColor:i[r]}))},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!0,position:"bottom",labels:{boxWidth:10,font:{size:10}}},tooltip:{callbacks:{label:r=>`${r.dataset.label}: ${this.fmt(Number(r.parsed.y))}`}}},scales:{x:{stacked:!0,ticks:{maxTicksLimit:8,font:{size:10}},grid:{display:!1}},y:{stacked:!0,ticks:{callback:r=>this.fmtShort(Number(r)),font:{size:10},maxTicksLimit:5},grid:{color:"rgba(0,0,0,0.05)"}}}}};return a`
      <div class="mana-card fin-chart-card">
        <h2 class="fin-chart-title">Net worth over time</h2>
        <finance-chart label="Net worth by account group over time" .config=${s} height="220px"></finance-chart>
      </div>
    `}onAddRecurring(e){e.preventDefault();const t=e.target,n=t.elements.namedItem("name").value.trim(),i=Number(t.elements.namedItem("amount").value),s=(t.elements.namedItem("currency").value||this.base).toUpperCase().trim(),r=t.elements.namedItem("type").value,o=t.elements.namedItem("frequency").value,p=t.elements.namedItem("category").value.trim();if(!n||!Number.isFinite(i)||i<=0)return;const m={name:n,amount:i,currency:s,type:r,frequency:o};r==="expense"&&p&&(m.category=p),(async()=>(await this.post("/recurring",m),this.showRecurringAdd=!1,await this.refresh()))()}nextDue(e){const t=new Date().toISOString().slice(0,10),n=c=>!e.end_date||c<=e.end_date,[i,s,r]=e.start_date.split("-").map(Number);if(!i||!s||!r)return null;const o=c=>String(c).padStart(2,"0");if(e.frequency==="weekly"){let c=new Date(`${e.start_date}T00:00:00Z`);const x=new Date(`${t}T00:00:00Z`);if(c<x){const S=Math.ceil((x.getTime()-c.getTime())/6048e5);c=new Date(c.getTime()+S*7*864e5)}const v=c.toISOString().slice(0,10);return n(v)?v:null}const p=e.frequency==="yearly"?12:e.frequency==="quarterly"?3:1;let m=i,f=s;for(let c=0;c<2400;c++){const x=new Date(Date.UTC(m,f,0)).getUTCDate(),v=`${m}-${o(f)}-${o(Math.min(r,x))}`;if(v>=t)return n(v)?v:null;for(f+=p;f>12;)f-=12,m+=1}return null}toggleColumn(e){const t=this.recurringColumns.includes(e)?this.recurringColumns.filter(n=>n!==e):[...this.recurringColumns,e];this.recurringColumns=t,this.post("/recurring-columns",{columns:t})}toggleEditRecur(e){this.editingRecurId=this.editingRecurId===e?null:e,this.cancelingRecurId=null}startCancel(e){this.cancelingRecurId=this.cancelingRecurId===e?null:e,this.editingRecurId=null}onSaveRecur(e,t){e.preventDefault();const n=e.target,i=p=>n.elements.namedItem(p)?.value??"",s=i("type")==="income"?"income":"expense",r=Number(i("amount"));if(!i("name").trim()||!Number.isFinite(r)||r<=0)return;const o={name:i("name").trim(),amount:r,currency:(i("currency")||this.base).toUpperCase().trim(),type:s,frequency:i("frequency"),start:i("start"),category:s==="expense"&&i("category").trim()||null,end:i("end")||null};(async()=>(await this.patch(`/recurring/${t}`,o),this.editingRecurId=null,await this.refresh()))()}onConfirmCancel(e,t){e.preventDefault();const n=e.target.elements.namedItem("end")?.value;n&&(async()=>(await this.patch(`/recurring/${t}`,{end:n}),this.cancelingRecurId=null,await this.refresh()))()}async resumeRecur(e){await this.patch(`/recurring/${e}`,{end:null}),await this.refresh()}deleteRecur(e){this.confirmDelete={path:`/recurring/${e}`,title:"Delete recurring item?",detail:"Previously logged transactions stay in your history."}}cancelIcon(){return a`<svg viewBox="0 0 16 16" class="w-3.5 h-3.5 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="8" cy="8" r="6"></circle><line x1="4" y1="4" x2="12" y2="12"></line></svg>`}renderRecurRow(e){const t=e.type==="income",n=new Date().toISOString().slice(0,10),i=this.nextDue(e),s=c=>new Date(`${c}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"}),r=!!e.end_date&&e.end_date>=n,o="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink",p=({key:c,label:x})=>{const S={type:t?"Income":"Expense",category:e.category_name,amount:`${t?"+":""}${this.fmt(e.original_amount,e.original_currency,2)}`,frequency:e.frequency,next:i?s(i):"Ended",account:e.account_name,end:e.end_date?s(e.end_date):null}[c];return a`<td role="cell" class="fin-recur-cell ${c==="amount"?"fin-recur-amount tabular-nums":""}
          ${S==null?"fin-cell-empty":""}">
        <span class="fin-cell-label" aria-hidden="true">${x}</span>
        <span>${S??l}</span>
      </td>`},m=2+F.filter(c=>this.recurringColumns.includes(c.key)).length,f=(c,x)=>c===x?"selected":"";return a`
      <tr role="row" class="fin-recur-row ${this.editingRecurId===e.id?"fin-row-open":""}">
        <th scope="row" role="rowheader" class="fin-recur-name">
          <button type="button" class="fin-row-button" aria-expanded=${this.editingRecurId===e.id}
            @click=${()=>this.toggleEditRecur(e.id)}>${e.name}</button>
          ${r?a`<small>Ends ${s(e.end_date)}</small>`:l}
        </th>
        ${F.filter(c=>this.recurringColumns.includes(c.key)).map(p)}
        <td role="cell" class="fin-recur-actions">
          <button type="button" class="fin-icon-btn" aria-label=${`Set end date for ${e.name}`}
            @click=${()=>this.startCancel(e.id)}>${this.cancelIcon()}</button>
        </td>
      </tr>
      ${this.cancelingRecurId===e.id?a`<tr class="fin-table-detail"><td colspan=${m} class="px-3 py-2 bg-bg/40 border-b border-line" @click=${c=>c.stopPropagation()}>
            <form class="fin-form flex flex-wrap items-center gap-2" @submit=${c=>this.onConfirmCancel(c,e.id)}>
              <span class="text-[11px] text-muted">Cancel from</span>
              <mana-date-picker name="end" label="Cancel from" .value=${e.end_date||i||n} field-class=${o}></mana-date-picker>
              <button type="submit" class="px-2.5 py-1 text-sm rounded border border-ink text-ink hover:bg-hover">Confirm</button>
              ${e.end_date?a`<button type="button" class="text-[11px] text-ink/60 hover:text-ink" @click=${()=>void this.resumeRecur(e.id)}>resume</button>`:l}
              <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.cancelingRecurId=null}}>close</button>
              <span class="text-[11px] text-muted">A payment due on/after this date still runs, then it ends.</span>
            </form>
          </td></tr>`:l}
      ${this.editingRecurId===e.id?a`<tr class="fin-table-detail"><td colspan=${m} class="px-3 py-2 bg-bg/40 border-b border-line" @click=${c=>c.stopPropagation()}>
            <form class="fin-form flex flex-wrap items-center gap-2" @submit=${c=>this.onSaveRecur(c,e.id)}>
              <input name="name" aria-label="Name" .value=${e.name} class="flex-1 min-w-[7rem] ${o}" />
              <input name="amount" type="number" step="any" inputmode="decimal" aria-label="Amount" .value=${String(e.original_amount)} class="w-20 ${o}" />
              ${this.renderCurrencySelect(e.original_currency)}
              <select name="type" aria-label="Type" class=${o}><option value="expense" ?selected=${!t}>expense</option><option value="income" ?selected=${t}>income</option></select>
              <select name="frequency" aria-label="Frequency" class=${o}>
                <option value="monthly" ?selected=${f(e.frequency,"monthly")==="selected"}>monthly</option>
                <option value="weekly" ?selected=${f(e.frequency,"weekly")==="selected"}>weekly</option>
                <option value="quarterly" ?selected=${f(e.frequency,"quarterly")==="selected"}>quarterly</option>
                <option value="yearly" ?selected=${f(e.frequency,"yearly")==="selected"}>yearly</option>
              </select>
              <input name="category" aria-label="Category" placeholder="category" .value=${e.category_name||""} class="flex-1 min-w-[6rem] ${o}" />
              <label class="flex items-center gap-1 text-[10px] text-muted">start<mana-date-picker name="start" label="Start" .value=${e.start_date} field-class=${o}></mana-date-picker></label>
              <label class="flex items-center gap-1 text-[10px] text-muted">cancel from<mana-date-picker name="end" clearable label="Cancel from" placeholder="never" .value=${e.end_date||""} field-class=${o}></mana-date-picker></label>
              <button type="submit" class="px-3 py-1 text-sm rounded-lg border border-ink text-ink hover:bg-hover">Save</button>
              <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.editingRecurId=null}}>close</button>
              ${e.end_date?a`<button type="button" class="ml-auto text-[11px] text-muted hover:text-red-500" @click=${()=>void this.deleteRecur(e.id)}>Delete</button>`:a`<span class="ml-auto text-[10px] text-muted">set a cancel date to enable delete</span>`}
              <span class="basis-full text-[10px] text-muted">A payment due on/after the cancel date still runs, then it ends. Deleting keeps logged transactions.</span>
            </form>
          </td></tr>`:l}
    `}monthlyEquiv(e){const t=e.base??e.original_amount;switch(e.frequency){case"weekly":return t*(52/12);case"quarterly":return t/3;case"yearly":return t/12;default:return t}}renderRecurringChart(){const e=this.recurring.filter(o=>o.type==="expense");if(!e.length)return l;const t=C(),n=[];for(let o=-11;o<=5;o++)n.push(G(t,o));const i=n.indexOf(t),s=n.map(o=>{const p=`${o}-31`,m=`${o}-01`;let f=0;for(const c of e)c.start_date>p||c.end_date&&c.end_date<m||(f+=this.monthlyEquiv(c));return Math.round(f)});return a`
      <div class="mana-card fin-chart-card">
        <h2 class="fin-chart-title">Recurring payments over time</h2>
        <finance-chart label="Monthly recurring payments, including future projections" .config=${{type:"line",data:{labels:n,datasets:[{data:s,borderColor:"#8b5cf6",backgroundColor:"rgba(139,92,246,0.10)",borderWidth:2,fill:!0,tension:.25,pointRadius:0,pointHoverRadius:4,segment:{borderDash:o=>o.p1DataIndex>i?[5,4]:void 0}}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{callbacks:{label:o=>`${this.fmt(Number(o.parsed.y))}/mo`}}},scales:{x:{ticks:{maxTicksLimit:6,font:{size:10}},grid:{display:!1}},y:{ticks:{callback:o=>this.fmtShort(Number(o)),font:{size:10},maxTicksLimit:5},grid:{color:"rgba(0,0,0,0.05)"},beginAtZero:!0}}}}} height="180px"></finance-chart>
      </div>
    `}renderRecurringHeader(){const e=`${C()}-31`,t=`${C()}-01`,n=this.recurring.filter(p=>p.start_date<=e&&(!p.end_date||p.end_date>=t));let i=0,s=0;for(const p of n)p.type==="income"?s+=this.monthlyEquiv(p):i+=this.monthlyEquiv(p);const r=this.recurringIncome??s,o=r>0?Math.round(i/r*100):0;return this.summary("Monthly net recurring",s-i,a`<div class="fin-stats">
      ${this.stat("Monthly income",s)}
      ${this.stat("Monthly payments",i,r>0?`${o}% of income goes to recurring payments`:"")}
    </div>`)}renderRecurring(){const e=new Date().toISOString().slice(0,10),t=s=>!!s.end_date&&s.end_date<e,n=this.recurring.filter(t),i=this.showEnded?this.recurring:this.recurring.filter(s=>!t(s));return a`
      ${this.renderRecurringHeader()}
      <section class="mana-card fin-recurring" aria-label="Recurring items">
        <div class="fin-card-header fin-card-header-end">
          <div class="fin-action-group">
            <button type="button" class="fin-primary" aria-expanded=${this.showRecurringAdd}
              @click=${()=>{this.showRecurringAdd=!this.showRecurringAdd,this.showRecurringAdd&&this.updateComplete.then(()=>this.querySelector(".fin-recur-add input[name=name]")?.focus())}}>
              <sc-icon name="lucide-plus" aria-hidden="true"></sc-icon> Add recurring</button>
          </div>
        </div>
        ${this.showRecurringAdd?a`
              <form class="fin-form fin-recur-add flex flex-wrap gap-2 items-center px-3 py-2 border-t border-line bg-bg/40" @submit=${s=>this.onAddRecurring(s)}>
                <input name="name" aria-label="Name" placeholder="Name" required autofocus
                  class="flex-1 min-w-[7rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <input name="amount" type="number" min="0.01" step="any" inputmode="decimal" aria-label="Amount" placeholder="Amount" required
                  class="w-20 px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                ${this.renderCurrencySelect(this.lastCurrency)}
                <select name="type" aria-label="Type" class="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="expense">expense</option>
                  <option value="income">income</option>
                </select>
                <select name="frequency" aria-label="Frequency" class="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="monthly">monthly</option>
                  <option value="weekly">weekly</option>
                  <option value="quarterly">quarterly</option>
                  <option value="yearly">yearly</option>
                </select>
                <input name="category" aria-label="Category" placeholder="category (expense)"
                  class="flex-1 min-w-[6rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <button type="submit" class="fin-primary">Add item</button>
                <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.showRecurringAdd=!1}}>Cancel</button>
              </form>`:l}
        ${i.length?a`
          <table role="table" class="fin-table fin-recur-table" aria-label="Recurring items">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Name</th>
                ${F.filter(s=>this.recurringColumns.includes(s.key)).map(s=>a`<th scope="col" role="columnheader" class=${s.key==="amount"?"text-right":""}>${s.label}</th>`)}
                <th scope="col" role="columnheader"><span class="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody role="rowgroup">${i.map(s=>this.renderRecurRow(s))}</tbody>
          </table>`:a`<p class="fin-empty">${n.length?"No active recurring items.":"Add a recurring income or payment."}</p>`}
        ${n.length?a`<div class="fin-card-footer">
          <button type="button" class="fin-text-btn" aria-expanded=${this.showEnded}
            @click=${()=>{this.showEnded=!this.showEnded}}>${this.showEnded?"Hide ended items":`Show ended items (${n.length})`}</button>
        </div>`:l}
      </section>
      ${this.recurring.length?this.renderRecurringChart():l}
    `}gotoYear(e){this.yearN+=e,this.expandedYearMonth=null,this.refresh()}async toggleYearMonth(e){if(this.expandedYearMonth===e){this.expandedYearMonth=null;return}this.yearMonthTxns=[],this.expandedYearMonth=e;try{const t=await fetch(`/api/finance/transactions?month=${e}`);if(t.ok){const{items:n}=await t.json();this.expandedYearMonth===e&&(this.yearMonthTxns=n)}}catch{}}renderYearMonthDetail(){const e=this.yearMonthTxns;if(!e.length)return a`<p class="text-xs text-muted">No transactions.</p>`;const t=s=>{const r=s.recurring_id!=null;return a`<li class="flex items-center gap-2 py-0.5 text-xs ${r?"italic text-muted":""}">
        <span class="text-muted w-11 shrink-0 tabular-nums">${s.date.slice(5)}</span>
        <span class="flex-1 min-w-0 truncate">${r?"↻ ":""}${s.name||"—"}</span>
        <span class="shrink-0 tabular-nums ${s.type==="income"?"text-emerald-600":"text-ink"}">${s.base!=null?this.fmt(s.base,this.base,2):this.fmt(s.original_amount,s.original_currency,2)}</span>
      </li>`},n=e.filter(s=>s.type==="income"),i=e.filter(s=>s.type==="expense");return a`
      <div class="grid sm:grid-cols-2 gap-x-6 gap-y-2">
        ${n.length?a`<div><h3 class="text-xs font-medium text-muted">Income</h3><ul>${n.map(t)}</ul></div>`:l}
        ${i.length?a`<div><h3 class="text-xs font-medium text-muted">Expenses</h3><ul>${i.map(t)}</ul></div>`:l}
      </div>
    `}renderYear(){const e=this.year;if(!e)return a`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`;const t=e.months.map(c=>new Date(`${c.month}-01T00:00:00`).toLocaleDateString(void 0,{month:"short"})),n=8,i=e.categories.slice(0,n),s=e.categories.slice(n),r=s.length?Array.from({length:12},(c,x)=>s.reduce((v,S)=>v+(S.monthly[x]??0),0)):null,o=i.map((c,x)=>({type:"bar",label:c.name,data:c.monthly.map(v=>Math.round(v)),backgroundColor:z(x),stack:"spend",borderWidth:0}));r&&o.push({type:"bar",label:"Other",data:r.map(c=>Math.round(c)),backgroundColor:"#94a3b8",stack:"spend",borderWidth:0});const p={type:"line",label:"Income",data:e.months.map(c=>Math.round(c.income)),borderColor:"#10b981",backgroundColor:"#10b981",borderWidth:2,tension:.3,pointRadius:0,pointHoverRadius:4,fill:!1,stack:"income"},m={type:"bar",data:{labels:t,datasets:[...o,p]},options:{responsive:!0,maintainAspectRatio:!1,interaction:{mode:"index",intersect:!1},plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,font:{size:10},padding:6}},tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${this.fmt(Number(c.parsed.y))}`}}},scales:{x:{stacked:!0,grid:{display:!1},ticks:{font:{size:10}}},y:{stacked:!0,ticks:{callback:c=>this.fmtShort(Number(c)),font:{size:10},maxTicksLimit:6},grid:{color:"rgba(0,0,0,0.05)"},beginAtZero:!0}}}},f=e.totals;return a`
      ${this.summary("Saved",f.saved,a`<div class="fin-stats">
        ${this.stat("Income",f.income)}
        ${this.stat("Spent",f.spent)}
      </div>`,f.income>0?`Savings rate ${Math.round(f.savingsRate*100)}% of income`:"")}

      ${e.months.some(c=>c.income||c.spent)?a`
        <section class="mana-card fin-chart-card">
          <h2 class="fin-chart-title">Spending and income</h2>
          <finance-chart label="Monthly spending and income for the selected year" .config=${m} height="240px"></finance-chart>
        </section>
        <section class="mana-card fin-year">
          <div class="fin-card-header"><h2>Monthly breakdown</h2></div>
          <table role="table" class="fin-table fin-year-table" aria-label="Monthly breakdown">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Month</th>
                ${["Income","Spent","Saved","Rate"].map(c=>a`<th scope="col" role="columnheader" class="text-right">${c}</th>`)}
              </tr>
            </thead>
            <tbody role="rowgroup">${e.months.map((c,x)=>{if(!c.income&&!c.spent)return l;const v=this.expandedYearMonth===c.month;return a`<tr role="row" class="fin-year-row ${v?"fin-row-open":""}">
                <th scope="row" role="rowheader">
                  <button type="button" class="fin-row-button" aria-expanded=${v}
                    @click=${()=>void this.toggleYearMonth(c.month)}>${t[x]}</button>
                </th>
                ${[["Income",c.income?this.fmt(c.income):""],["Spent",c.spent?this.fmt(c.spent):""],["Saved",this.fmt(c.saved)],["Rate",c.income>0?`${Math.round(100*c.saved/c.income)}%`:""]].map(([S,j])=>a`<td role="cell" class="fin-year-value tabular-nums ${j?"":"fin-cell-empty"}
                  ${S==="Saved"&&c.saved<0?"fin-negative":""}">
                  <span class="fin-cell-label" aria-hidden="true">${S}</span><span>${j}</span>
                </td>`)}
              </tr>
              ${v?a`<tr class="fin-table-detail"><td colspan="5" class="px-4 py-3 bg-bg/40">${this.renderYearMonthDetail()}</td></tr>`:l}`})}</tbody>
          </table>
        </section>`:a`<p class="fin-empty">No transactions recorded for ${e.year}.</p>`}

    `}render(){const e=(i,s)=>a`<button type="button" class="fin-tab"
      aria-pressed=${this.tab===i} @click=${()=>this.setTab(i)}>${s}</button>`,t=this.tab==="year",n=this.tab==="budget"?this.budget?.month===this.month:this.tab==="networth"?this.networth?.month===this.month:t?this.year?.year===this.yearN:this.recurringLoaded;return a`
      ${this.confirmDelete?a`<sc-dialog open label=${this.confirmDelete.title}
        @sc-hide=${()=>{this.confirmDelete=null}}
        @keydown=${i=>{i.key==="Escape"&&(this.confirmDelete=null)}}>
        <p>${this.confirmDelete.detail}</p>
        <div slot="footer" class="fin-action-group">
          <button type="button" class="fin-text-btn" autofocus @click=${()=>{this.confirmDelete=null}}>Cancel</button>
          <button type="button" class="fin-text-btn fin-negative" @click=${()=>void this.removeConfirmed()}>Delete</button>
        </div>
      </sc-dialog>`:l}
      <div class="fin-shell ${this.demoMode?"finance-demo":""}">
        <header class="fin-toolbar">
          <div class="fin-toolbar-inner">
            <nav class="fin-tabs" aria-label="Finance views">
              ${e("budget","Budget")} ${e("recurring","Recurring")}
              ${e("networth","Net worth")} ${e("year","Year")}
            </nav>
          </div>
        </header>
        <div class="fin-scroll">
          <div class="fin-page @container" aria-busy=${this.loading}>
            ${this.showSettings?this.renderSettings():l}
            ${this.saveError?a`<p class="fin-error" role="alert">${this.saveError}</p>`:l}
            ${this.loadError?a`<div class="fin-error" role="alert">${this.renderUtilities()}
              Couldn’t load Finance. <button type="button" class="fin-text-btn" @click=${()=>void this.refresh()}>Try again</button>
            </div>`:l}
            ${n?this.tab==="budget"?this.renderBudget():this.tab==="networth"?this.renderNetworth():t?this.renderYear():this.renderRecurring():this.loading?a`<section class="fin-summary" aria-label="Loading">${this.renderUtilities()}${this.renderPeriod()}</section>
                  <div class="fin-skeleton" role="status" aria-label="Loading finance"></div>`:l}
          </div>
        </div>
      </div>
    `}};h([d()],u.prototype,"tab",2);h([d()],u.prototype,"month",2);h([d()],u.prototype,"loading",2);h([d()],u.prototype,"loadError",2);h([d()],u.prototype,"base",2);h([d()],u.prototype,"budget",2);h([d()],u.prototype,"expandedCat",2);h([d()],u.prototype,"catTxns",2);h([d()],u.prototype,"newCat",2);h([d()],u.prototype,"newCatIcon",2);h([d()],u.prototype,"emojiPickerFor",2);h([d()],u.prototype,"showHidden",2);h([d()],u.prototype,"logDay",2);h([d()],u.prototype,"networth",2);h([d()],u.prototype,"recurring",2);h([d()],u.prototype,"recurringLoaded",2);h([d()],u.prototype,"year",2);h([d()],u.prototype,"yearN",2);h([d()],u.prototype,"expandedYearMonth",2);h([d()],u.prototype,"yearMonthTxns",2);h([d()],u.prototype,"editingSavings",2);h([d()],u.prototype,"editingGoals",2);h([d()],u.prototype,"editingTxnId",2);h([d()],u.prototype,"savingTxn",2);h([d()],u.prototype,"saveError",2);h([d()],u.prototype,"savingAccount",2);h([d()],u.prototype,"confirmDelete",2);h([d()],u.prototype,"showIncome",2);h([d()],u.prototype,"incomeTxns",2);h([d()],u.prototype,"showAccountAdd",2);h([d()],u.prototype,"editingBalanceId",2);h([d()],u.prototype,"showRecurringAdd",2);h([d()],u.prototype,"editingRecurId",2);h([d()],u.prototype,"cancelingRecurId",2);h([d()],u.prototype,"recurringColumns",2);h([d()],u.prototype,"currencies",2);h([d()],u.prototype,"supportedCurrencies",2);h([d()],u.prototype,"lastCurrency",2);h([d()],u.prototype,"showSettings",2);h([d()],u.prototype,"demoMode",2);h([d()],u.prototype,"cards",2);h([d()],u.prototype,"recurringAsPaid",2);h([d()],u.prototype,"showEnded",2);h([d()],u.prototype,"budgetLayout",2);h([d()],u.prototype,"dragCardId",2);h([d()],u.prototype,"dropTarget",2);u=h([E("finance-section")],u);async function De(e,t=400,n=.85){const i=await J(e,t);if(!i)return await Se(e);const s=i.toDataURL("image/webp",n);return s.startsWith("data:image/webp")?s:i.toDataURL("image/jpeg",n)}async function _e(e,t=1600,n=.85){let i;try{i=await J(e,t)}catch{return e}if(!i)return e;const s=o=>new Promise(p=>i.toBlob(p,o,n));let r=await s("image/webp");return(!r||r.type!=="image/webp")&&(r=await s("image/jpeg")),r&&r.size<e.size?r:e}async function J(e,t){const n=URL.createObjectURL(e);try{const i=await new Promise((f,c)=>{const x=new Image;x.onload=()=>f(x),x.onerror=()=>c(new Error("could not decode image")),x.src=n}),s=Math.min(1,t/Math.max(i.width,i.height)),r=Math.max(1,Math.round(i.width*s)),o=Math.max(1,Math.round(i.height*s)),p=document.createElement("canvas");p.width=r,p.height=o;const m=p.getContext("2d");return m?(m.drawImage(i,0,0,r,o),p):null}finally{URL.revokeObjectURL(n)}}function Se(e){return new Promise((t,n)=>{const i=new FileReader;i.onload=()=>t(i.result),i.onerror=()=>n(i.error),i.readAsDataURL(e)})}var Te=Object.defineProperty,Ee=Object.getOwnPropertyDescriptor,b=(e,t,n,i)=>{for(var s=i>1?void 0:i?Ee(t,n):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(s=(i?o(t,n,s):o(s))||s);return i&&s&&Te(t,n,s),s};let g=class extends P{constructor(){super(...arguments),this.view="list",this.circles=[],this.people=[],this.pendingCount=0,this.loading=!0,this.filter="all",this.selectedId=null,this.detail=null,this.adding=!1,this.pending=[],this.draftName="",this.draftCircle="",this.editingNote=null,this.creatingCircle=!1,this.editingField=null,this.settingsOpen=!1,this.showCompletedActions=!1,this.detailsOpen=!1,this.expandedNotes=[],this.photoMenuOpen=!1,this.onDocPointerDown=e=>{const t=e.composedPath();if(this.editingNote==="new"){const n=this.renderRoot.querySelector(".newnote-card");n&&!t.includes(n)&&this.saveNewNote()}if(this.editingField==="newfact"&&this.selectedId!=null){const n=this.renderRoot.querySelector(".newfact-form");n&&!t.includes(n)&&this.submitNewFact(this.selectedId)}else if(this.editingField==="newaction"&&this.selectedId!=null){const n=this.renderRoot.querySelector(".newaction-form");n&&!t.includes(n)&&this.submitAction(this.selectedId)}else if(this.editingField!=null){const n=this.renderRoot.querySelector(".inline-edit");n&&!t.includes(n)&&(n.blur(),n.dispatchEvent(new Event("blur")))}},this.onOpsEvent=e=>{const t=e.detail,n=t?.action;if(n==="open-person"&&typeof t?.person=="number"){this.open(t.person);return}n==="refresh"&&this.editingField==null&&this.editingNote==null&&this.refresh()},this.onOpenReviewIntent=()=>{try{localStorage.removeItem("circle.intent")}catch{}this.openReview()},this.onPaste=async e=>{const t=e;if(this.selectedId==null||!t.clipboardData)return;const n=document.activeElement;if(n&&/^(INPUT|TEXTAREA)$/.test(n.tagName))return;for(const s of Array.from(t.clipboardData.items))if(s.type.startsWith("image/")){const r=s.getAsFile();if(r){t.preventDefault(),await this.uploadPhotoFile(this.selectedId,r);return}}const i=t.clipboardData.getData("text").trim();if(/^https?:\/\/.+/i.test(i)){t.preventDefault();try{const s=await fetch(`/api/circle/person/${this.selectedId}/photo-url`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:i})});if(!s.ok){const r=await s.json().catch(()=>({}));alert(`Couldn't use that image URL: ${r.error??s.status}`);return}await this.refresh()}catch{alert("Couldn't fetch that image URL.")}}}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onDocPointerDown,!0),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener("circle-open-review",this.onOpenReviewIntent),document.addEventListener("paste",this.onPaste);const e=(()=>{try{return localStorage.getItem("circle.open")}catch{return null}})(),t=e?this.fetchDetail(Number(e)):null;this.refresh().then(()=>{this.restoreOpen(t),this.consumeReviewIntent()})}disconnectedCallback(){document.removeEventListener("pointerdown",this.onDocPointerDown,!0),document.removeEventListener("ops-event",this.onOpsEvent),document.removeEventListener("circle-open-review",this.onOpenReviewIntent),document.removeEventListener("paste",this.onPaste),this.reportFocus(null),super.disconnectedCallback()}consumeReviewIntent(){try{localStorage.getItem("circle.intent")==="review"&&(localStorage.removeItem("circle.intent"),this.openReview())}catch{}}async refresh(){try{const e=await fetch("/api/circle");if(e.ok){const t=await e.json();this.circles=t.circles,this.people=t.people,this.pendingCount=t.pending_count}}catch{}this.loading=!1,this.selectedId!=null&&await this.loadDetail(this.selectedId)}async fetchDetail(e){try{const t=await fetch(`/api/circle/person/${e}`);if(t.ok)return(await t.json()).person}catch{}return null}async loadDetail(e,t){const n=await(t??this.fetchDetail(e));n&&this.selectedId===e&&(this.detail=n)}open(e,t){this.selectedId=e,this.view="detail",this.editingNote=null,this.editingField=null,this.settingsOpen=!1,this.creatingCircle=!1,this.showCompletedActions=!1,this.expandedNotes=[],this.photoMenuOpen=!1,this.detailsOpen=!1;try{localStorage.setItem("circle.open",String(e))}catch{}this.reportFocus(e),this.loadDetail(e,t)}back(){this.view="list",this.selectedId=null,this.detail=null;try{localStorage.removeItem("circle.open")}catch{}this.reportFocus(null),this.refresh()}reportFocus(e){fetch("/api/circle/focus",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({id:e})}).catch(()=>{})}restoreOpen(e=null){try{const t=localStorage.getItem("circle.open");t&&this.people.some(n=>n.id===Number(t))&&this.open(Number(t),e??void 0)}catch{}}circleName(e){return e==null?"New":this.circles.find(t=>t.id===e)?.name??"New"}circleNames(e){const n=(e.circle_ids?.length?e.circle_ids:e.circle_id!=null?[e.circle_id]:[]).map(i=>this.circles.find(s=>s.id===i)?.name).filter(i=>!!i);return n.length?n:["New"]}primaryCircleName(e){return this.circleNames(e)[0]??"New"}async patchPerson(e,t){await fetch(`/api/circle/person/${e}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),await this.refresh()}async post(e,t){const n=await fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});await this.refresh();try{return await n.json()}catch{return null}}async patch(e,t){await fetch(e,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),await this.refresh()}async del(e){await fetch(e,{method:"DELETE"}),await this.refresh()}async createAndAssign(e,t){const n=t.trim();if(this.creatingCircle=!1,!n)return;const i=await this.post("/api/circle/circle",{name:n});i?.id&&await this.post(`/api/circle/person/${e}/circle`,{circle_id:i.id})}async addPerson(){const e=this.draftName.trim();if(!e)return;const t=await this.post("/api/circle/person",{name:e,circle:this.draftCircle||null});this.draftName="",this.draftCircle="",this.adding=!1,t?.id&&this.open(t.id)}async removePerson(e){confirm(`Remove ${e.name} and everything you've remembered about them?`)&&(await this.del(`/api/circle/person/${e.id}`),this.back())}async onPhotoFile(e,t){const n=t.target,i=n.files?.[0];n.value="",i&&await this.uploadPhotoFile(e.id,i)}async uploadPhotoFile(e,t){if(!t.type.startsWith("image/")){alert("That's not an image.");return}if(t.size>25*1024*1024){alert("That image is enormous (max 25MB).");return}this.photoMenuOpen=!1;try{const n=await De(t,400,.85);await this.patchPerson(e,{photo:n})}catch{alert("Couldn't process that image.")}}initials(e){const t=e.trim().split(/\s+/);return t.length===1?(t[0]?.slice(0,2)??"").toUpperCase():((t[0]?.[0]??"")+(t[t.length-1]?.[0]??"")).toUpperCase()}avatarStyle(e){let t=0;for(const n of e)t=(t*31+n.charCodeAt(0))%360;return`background:linear-gradient(135deg, hsl(${t} 68% 55%), hsl(${(t+48)%360} 70% 45%));`}renderAvatar(e,t="w-9 h-9",n="text-xs"){return e.photo?a`<img src=${e.photo} alt="" class="${t} rounded-full object-cover shrink-0" loading="lazy" />`:a`<span class="${t} ${n} rounded-full grid place-items-center text-white font-semibold shrink-0 shadow-sm" style=${this.avatarStyle(e.name)}>${this.initials(e.name)}</span>`}relTime(e){if(!e)return"never";const t=Math.floor((Date.now()/1e3-e)/86400);return t<=0?"today":t===1?"yesterday":t<30?`${t}d ago`:t<365?`${Math.floor(t/30)}mo ago`:`${Math.floor(t/365)}y ago`}fmtDate(e,t){const n=e?new Date(e+"T12:00:00"):new Date(t*1e3),i={month:"long",day:"numeric"};return n.getFullYear()!==new Date().getFullYear()&&(i.year="numeric"),n.toLocaleDateString(void 0,i)}fmtMeetDate(e){const t=new Date(e+"T12:00:00"),n={weekday:"long",month:"short",day:"numeric"};return t.getFullYear()!==new Date().getFullYear()&&(n.year="numeric"),t.toLocaleDateString(void 0,n)}filteredPeople(){return this.filter==="needs"?this.people.filter(e=>(e.open_actions??0)>0):this.filter==="all"?this.people:this.people.filter(e=>this.circleNames(e).includes(this.filter))}renderRow(e){const t=e.title&&e.company?`${e.title}, ${e.company}`:e.company??e.title??this.circleNames(e).join(", "),n=e.open_actions??0;return a`
      <li class="last:[&_.row-divider]:border-b-0">
        <button type="button" class="group w-full flex items-center gap-3 pl-3 text-left hover:bg-hover" @click=${()=>this.open(e.id)}>
          ${this.renderAvatar(e,"w-10 h-10","text-sm")}
          <span class="row-divider flex-1 min-w-0 flex items-center gap-3 py-2.5 pr-3 border-b border-line">
            <span class="flex-1 min-w-0">
              <span class="block text-sm font-medium text-ink truncate">${e.name}</span>
              <span class="block text-xs text-muted truncate">${t}</span>
            </span>
            ${n>0?a`<span class="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-600 text-white">${n} to do</span>`:l}
            <span class="shrink-0 text-muted opacity-0 group-hover:opacity-100">›</span>
          </span>
        </button>
      </li>`}renderListBody(){const e=this.filteredPeople();if(e.length===0)return a`<p class="px-4 py-3 text-xs text-muted">${this.filter==="needs"?"Nothing open. You're caught up.":"No one here yet. Add someone, or tell the Circle keeper about a person you met."}</p>`;if(this.filter!=="all")return a`<ul>${e.map(s=>this.renderRow(s))}</ul>`;const t=[...this.circles.map(s=>s.name),"New"],n=new Set,i=t.filter(s=>!n.has(s)&&(n.add(s),!0)).map(s=>({name:s,people:e.filter(r=>this.primaryCircleName(r)===s)})).filter(s=>s.people.length>0);return a`${i.map(s=>a`
      <section>
        <h3 class="px-4 py-2 text-xs font-semibold tracking-wide text-muted bg-surface sticky top-0 z-10">${s.name} (${s.people.length})</h3>
        <ul>${s.people.map(r=>this.renderRow(r))}</ul>
      </section>`)}`}renderList(){const e=this.people.some(r=>(r.open_actions??0)>0),t=[{key:"all",label:"All"}];e&&t.push({key:"needs",label:"Needs you"});const n=this.circles.filter(r=>r.id<=9),i=this.circles.filter(r=>r.id>9),s=r=>a`<button type="button" class="shrink-0 px-2.5 py-1 text-xs rounded-full border transition-colors ${this.filter===r.key?"border-accent bg-accent text-white":"border-line text-muted hover:bg-hover"}" @click=${()=>this.filter=r.key}>${r.label}</button>`;return a`
      <header class="px-4 py-3 border-b border-line shrink-0">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-lg font-semibold text-ink">Circles</h2>
          <div class="flex items-center gap-2">
            ${this.pendingCount>0?a`<button type="button" class="text-xs px-2 py-1 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-400 hover:bg-violet-500/25" @click=${()=>void this.openReview()}>${this.pendingCount} to confirm</button>`:l}
            <button type="button" class="text-xs px-2.5 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>{this.adding=!this.adding}}>+ Add</button>
          </div>
        </div>
        ${this.adding?a`
          <div class="flex flex-wrap gap-1.5 mt-2.5">
            <input type="text" placeholder="Name" class="flex-1 min-w-[8rem] px-2 py-1.5 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
              .value=${this.draftName} @input=${r=>this.draftName=r.target.value}
              @keydown=${r=>{r.key==="Enter"&&this.addPerson(),r.key==="Escape"&&(this.adding=!1)}} autofocus />
            <input type="text" list="circle-options" placeholder="Circle" class="w-32 px-2 py-1.5 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
              .value=${this.draftCircle} @input=${r=>this.draftCircle=r.target.value}
              @keydown=${r=>{r.key==="Enter"&&this.addPerson()}} />
            <datalist id="circle-options">${this.circles.map(r=>a`<option value=${r.name}></option>`)}</datalist>
            <button type="button" class="text-sm px-3 py-1.5 rounded bg-ink text-bg hover:opacity-90 disabled:opacity-40" ?disabled=${!this.draftName.trim()} @click=${()=>void this.addPerson()}>Add</button>
          </div>`:l}
        <div class="flex items-center gap-1.5 mt-2.5 overflow-x-auto -mx-1 px-1 pb-0.5 no-scrollbar">
          ${t.map(s)}
          ${n.map(r=>s({key:r.name,label:r.name}))}
          ${i.length>0?a`<span class="shrink-0 w-px h-4 bg-line mx-0.5 self-center"></span>`:l}
          ${i.map(r=>s({key:r.name,label:r.name}))}
        </div>
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto">
        ${this.loading?a`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`:this.renderListBody()}
      </div>`}section(e,t,n){return a`
      <section class="px-4 pt-4 pb-1">
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-[11px] font-medium tracking-wide text-muted">${e}</h3>
          ${n??l}
        </div>
        ${t}
      </section>`}collapsibleSection(e,t,n,i){return a`
      <section class="px-4 pt-4 pb-1">
        <button type="button" class="flex items-center gap-1 mb-2 group/sec" @click=${n}>
          <span class="text-[11px] font-medium tracking-wide text-muted group-hover/sec:text-ink">${e}</span>
          <span class="text-[10px] text-muted group-hover/sec:text-ink transition-transform ${t?"rotate-90":""}">›</span>
        </button>
        ${t?i:l}
      </section>`}headerInput(e,t,n,i){return a`<input type="text" placeholder=${t} class="${n} bg-transparent w-full focus:outline-none focus:bg-surface rounded px-1 -mx-1"
      .value=${e??""} @change=${s=>i(s.target.value.trim())} />`}toggleNoteExpand(e){this.expandedNotes=this.expandedNotes.includes(e)?this.expandedNotes.filter(t=>t!==e):[...this.expandedNotes,e]}noteRows(e){const t=e.split(`
`).reduce((n,i)=>n+Math.max(1,Math.ceil(i.length/65)),0);return Math.min(40,Math.max(3,t+1))}autoGrow(e){e.style.height="auto",e.style.height=`${e.scrollHeight}px`}truncateBody(e){const t=e.split(`
`);if(t.length>=6)return t.slice(0,5).join(`
`).trimEnd();if(e.length<=280)return e;const n=e.slice(0,260),i=n.lastIndexOf(" ");return(i>200?n.slice(0,i):n).trimEnd()}renderNoteCard(e,t){const n=t.body.length>280||(t.body.match(/\n/g)?.length??0)>=6,i=this.expandedNotes.includes(t.id);return a`
      <article class="group/note rounded-lg border border-line p-3 mb-2">
        <div class="flex items-start justify-between gap-2">
          <div class="flex-1 min-w-0">
            ${this.editingField===`ntitle:${t.id}`?a`<input class="inline-edit w-full text-sm font-semibold text-ink bg-transparent focus:outline-none" .value=${t.title??""} autofocus
                  @blur=${s=>{this.patch(`/api/circle/note/${t.id}`,{title:s.target.value.trim()||null}),this.editingField=null}}
                  @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(this.editingField=null)}} />`:a`<h4 class="text-sm font-semibold text-ink cursor-text hover:bg-hover rounded px-1 -mx-1 truncate" @click=${()=>{this.editingField=`ntitle:${t.id}`}}>${t.title||a`<span class="text-muted/50 font-normal italic">Add a title</span>`}</h4>`}
          </div>
          <button type="button" class="opacity-0 group-hover/note:opacity-100 text-muted hover:text-red-500 text-xs shrink-0" @click=${()=>void this.del(`/api/circle/note/${t.id}`)}>✕</button>
        </div>
        <div class="text-[10px] text-muted mt-0.5">${this.fmtDate(t.occurred_on,t.created_at)}</div>
        ${this.editingField===`nbody:${t.id}`?a`<textarea class="inline-edit w-full text-sm text-ink/90 bg-transparent focus:outline-none leading-relaxed resize-none overflow-hidden mt-2" rows=${this.noteRows(t.body)} autofocus
              @input=${s=>this.autoGrow(s.target)}
              @blur=${s=>{this.patch(`/api/circle/note/${t.id}`,{body:s.target.value.trim()}),this.editingField=null}}>${t.body}</textarea>`:a`
              <p class="text-sm text-ink/90 mt-2 whitespace-pre-wrap leading-relaxed cursor-text hover:bg-hover rounded px-1 -mx-1" @click=${()=>{this.editingField=`nbody:${t.id}`}}>${i||!n?t.body:this.truncateBody(t.body)}${n?a`<button type="button" class="text-xs font-medium text-ink/70 hover:text-ink ml-1 align-baseline" @click=${s=>{s.stopPropagation(),this.toggleNoteExpand(t.id)}}>${i?" Show less":"… Read more"}</button>`:l}</p>`}
      </article>`}renderNewNoteCard(){return a`
      <article class="newnote-card rounded-lg border border-ink/40 p-3 mb-2">
        <input id="nn-title" type="text" placeholder="Title" class="w-full text-sm font-semibold text-ink bg-transparent focus:outline-none" />
        <div class="text-[10px] text-muted mt-0.5">${this.fmtDate(new Date().toISOString().slice(0,10),0)}</div>
        <textarea id="nn-body" rows="4" placeholder="What happened, what you talked about, your read on them…"
          class="w-full text-sm text-ink/90 bg-transparent focus:outline-none leading-relaxed resize-none mt-2" autofocus></textarea>
      </article>`}async saveNewNote(){if(this.editingNote!=="new"||this.selectedId==null)return;const e=this.renderRoot.querySelector("#nn-title")?.value.trim()||null,t=this.renderRoot.querySelector("#nn-body")?.value.trim();this.editingNote=null,t&&await this.post(`/api/circle/person/${this.selectedId}/note`,{title:e,body:t,kind:"talk",date:new Date().toISOString().slice(0,10)})}renderFacts(e){return a`
      ${e.facts.length===0?a`<p class="text-xs text-muted italic mb-1">Nothing yet. Add a detail, or it fills in as you talk about them.</p>`:l}
      <div class="space-y-1">
        ${e.facts.map(t=>a`
          <div class="flex items-center gap-2 group/f">
            <input type="text" placeholder="label" class="w-28 shrink-0 text-[11px] text-muted bg-transparent px-1 py-0.5 rounded focus:outline-none focus:bg-surface focus:text-ink"
              .value=${t.label??""} @change=${n=>void this.patch(`/api/circle/fact/${t.id}`,{label:n.target.value.trim()||null})} />
            <input type="text" class="flex-1 min-w-0 text-sm text-ink bg-transparent px-1 py-0.5 rounded focus:outline-none focus:bg-surface"
              .value=${t.value} @change=${n=>{const i=n.target.value.trim();i?this.patch(`/api/circle/fact/${t.id}`,{value:i}):this.del(`/api/circle/fact/${t.id}`)}} />
            <button type="button" class="opacity-0 group-hover/f:opacity-100 text-muted hover:text-red-500 text-xs" @click=${()=>void this.del(`/api/circle/fact/${t.id}`)}>✕</button>
          </div>`)}
      </div>
      <div class="flex gap-1.5 mt-2">
        <input id="fact-label" type="text" placeholder="label" class="w-28 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" />
        <input id="fact-value" type="text" placeholder="add a detail…" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink"
          @keydown=${t=>{t.key==="Enter"&&this.submitFact(e.id)}} />
        <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitFact(e.id)}>Add</button>
      </div>`}parseTags(e){if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t.map(String):[]}catch{return[]}}async setTags(e,t){await this.patch(`/api/circle/person/${e}`,{tags:t})}renderTags(e){const t=this.parseTags(e.tags);return a`
      <div class="flex flex-wrap items-center gap-1.5">
        ${t.map(n=>a`<span class="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-surface border border-line text-ink">${n}
          <button type="button" class="text-muted hover:text-red-500" @click=${()=>void this.setTags(e.id,t.filter(i=>i!==n))}>✕</button></span>`)}
        <input type="text" placeholder="+ tag" class="w-20 text-xs bg-transparent px-1 py-0.5 focus:outline-none focus:bg-surface rounded text-ink"
          @keydown=${n=>{if(n.key==="Enter"){const i=n.target,s=i.value.trim();s&&!t.includes(s)&&(this.setTags(e.id,[...t,s]),i.value="")}}} />
      </div>`}submitFact(e){const t=this.renderRoot.querySelector("#fact-label"),n=this.renderRoot.querySelector("#fact-value"),i=n?.value.trim();i&&(this.post(`/api/circle/person/${e}/fact`,{value:i,label:t?.value.trim()||null}),t&&(t.value=""),n&&(n.value=""))}renderCheck(e,t){return a`<button type="button"
      class="shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${e?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
      style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
      aria-label=${e?"Mark not done":"Mark done"}
      @click=${t}>
      ${e?a`<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`:l}
    </button>`}renderActions(e){const t=e.actions.filter(s=>s.done!==1),n=e.actions.filter(s=>s.done===1),i=this.showCompletedActions?[...t,...n]:t;return a`
      <ul class="space-y-0.5">${i.map(s=>a`
        <li class="flex items-center gap-2 group/a text-sm">
          ${this.renderCheck(s.done===1,()=>void this.patch(`/api/circle/action/${s.id}`,{done:s.done!==1}))}
          ${this.editingField===`action:${s.id}`?a`<input type="text" class="flex-1 px-1 py-0 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
                .value=${s.body}
                @blur=${r=>{const o=r.target.value.trim();o&&o!==s.body&&this.patch(`/api/circle/action/${s.id}`,{body:o}),this.editingField=null}}
                @keydown=${r=>{r.key==="Enter"?r.target.blur():r.key==="Escape"&&(this.editingField=null)}}
                @click=${r=>r.stopPropagation()} />`:a`<span class="flex-1 cursor-text ${s.done?"line-through text-muted":"text-ink"}" @click=${()=>{this.editingField=`action:${s.id}`}}>${s.body}</span>`}
          <button type="button" class="opacity-0 group-hover/a:opacity-100 text-muted hover:text-red-500 text-xs" @click=${()=>void this.del(`/api/circle/action/${s.id}`)}>✕</button>
        </li>`)}</ul>
      ${this.editingField==="newaction"?a`<div class="newaction-form flex gap-1.5 mt-1.5">
            <input id="action-body" type="text" placeholder="something you owe them…" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" autofocus
              @keydown=${s=>{s.key==="Enter"?this.submitAction(e.id):s.key==="Escape"&&(this.editingField=null)}} />
            <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitAction(e.id)}>Add</button>
          </div>`:a`<div class="flex items-center gap-4 ${t.length?"mt-1.5":""}">
            <button type="button" class="text-xs text-muted hover:text-ink" @click=${()=>{this.editingField="newaction"}}>+ add</button>
            ${n.length?a`<button type="button" class="text-xs hover:text-ink ${this.showCompletedActions?"text-ink":"text-muted"}" @click=${()=>{this.showCompletedActions=!this.showCompletedActions}}>done (${n.length})</button>`:l}
          </div>`}`}submitAction(e){const n=this.renderRoot.querySelector("#action-body")?.value.trim();this.editingField=null,n&&this.post(`/api/circle/person/${e}/action`,{body:n})}inlineField(e,t,n){return a`
      <label class="block">
        <span class="text-[10px] text-muted">${e}</span>
        <input type="text" class="w-full px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
          .value=${t??""} @change=${i=>n(i.target.value.trim())} />
      </label>`}readKeepingInTouch(e){return e.next_meet_date?a`<div class="px-4 pt-1 pb-2 text-xs text-muted">Next meet · ${this.fmtDate(e.next_meet_date,0)}</div>`:l}readFacts(e){if(!e.facts.length)return l;const t=e.facts.filter(i=>i.label),n=e.facts.filter(i=>!i.label);return this.section("Details",a`
      ${t.map(i=>a`<div class="flex gap-3 py-0.5 text-sm">
        <span class="text-[11px] text-muted w-28 shrink-0 pt-0.5">${i.label}</span>
        <span class="text-ink flex-1">${i.value}</span></div>`)}
      ${n.length?a`<ul class="mt-1 space-y-0.5">${n.map(i=>a`<li class="text-sm text-ink flex gap-2"><span class="text-muted">•</span>${i.value}</li>`)}</ul>`:l}`)}readTags(e){const t=this.parseTags(e.tags);return t.length?this.section("Tags",a`<div class="flex flex-wrap gap-1.5">${t.map(n=>a`<span class="text-xs px-2 py-0.5 rounded-full bg-surface border border-line text-ink">${n}</span>`)}</div>`):l}readActions(e){return e.actions.length?this.section("Action items",a`<ul class="space-y-0.5">${e.actions.map(t=>a`
      <li class="flex items-center gap-2 text-sm">
        ${this.renderCheck(t.done===1,()=>void this.patch(`/api/circle/action/${t.id}`,{done:t.done!==1}))}
        <span class="${t.done?"line-through text-muted":"text-ink"}">${t.body}</span>
      </li>`)}</ul>`):l}readContact(e){const t=[];return e.email&&t.push(["Email",e.email]),e.phone&&t.push(["Phone",e.phone]),t.length?this.section("Details",a`${t.map(([n,i])=>a`<div class="flex gap-3 py-0.5 text-sm"><span class="text-[11px] text-muted w-28 shrink-0 pt-0.5">${n}</span><span class="text-ink flex-1">${i}</span></div>`)}`):l}renderDetailAvatar(e){return a`
      <div class="relative shrink-0">
        <button type="button" class="relative group/av w-16 h-16 rounded-full overflow-hidden block" title="Set photo" @click=${()=>{this.photoMenuOpen=!this.photoMenuOpen}}>
          ${e.photo?a`<img src=${e.photo} alt="" class="w-16 h-16 rounded-full object-cover" />`:a`<span class="w-16 h-16 text-xl rounded-full grid place-items-center text-white font-semibold shadow-sm" style=${this.avatarStyle(e.name)}>${this.initials(e.name)}</span>`}
          <span class="absolute inset-0 rounded-full bg-black/45 text-white text-[10px] grid place-items-center opacity-0 group-hover/av:opacity-100 transition-opacity">${e.photo?"Change":"Photo"}</span>
        </button>
        <input id="photo-file" type="file" accept="image/*" class="hidden" @change=${t=>void this.onPhotoFile(e,t)} />
        ${this.photoMenuOpen?this.renderPhotoMenu(e):l}
      </div>`}renderPhotoMenu(e){return a`
      <div class="fixed inset-0 z-20" @click=${()=>{this.photoMenuOpen=!1}}></div>
      <div class="absolute top-full left-0 mt-1.5 z-30 w-64 rounded-lg border border-line bg-bg shadow-lg p-3 text-sm" @click=${t=>t.stopPropagation()}>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-ink" @click=${()=>this.photoInput?.click()}>Upload from computer</button>
        <div class="my-2 text-[11px] text-muted text-center">or paste an image URL</div>
        <div class="flex gap-1.5">
          <input id="photo-url-input" type="text" placeholder="https://…" class="flex-1 min-w-0 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink"
            @keydown=${t=>{t.key==="Enter"&&this.setPhotoFromUrl(e.id)}} />
          <button type="button" class="text-xs px-2 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>void this.setPhotoFromUrl(e.id)}>Set</button>
        </div>
        <p class="text-[11px] text-muted mt-2">Tip: copy any image (⌘C) and press ⌘V right here.</p>
        ${e.photo?a`<button type="button" class="text-xs text-muted hover:text-red-500 mt-2" @click=${()=>{this.patchPerson(e.id,{photo:null}),this.photoMenuOpen=!1}}>Remove photo</button>`:l}
      </div>`}async setPhotoFromUrl(e){const n=this.renderRoot.querySelector("#photo-url-input")?.value.trim();if(n)try{const i=await fetch(`/api/circle/person/${e}/photo-url`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:n})});if(!i.ok){const s=await i.json().catch(()=>({}));alert(`Couldn't use that image URL: ${s.error??i.status}`);return}this.photoMenuOpen=!1,await this.refresh()}catch{alert("Couldn't fetch that image URL.")}}editable(e,t,n,i,s=""){return this.editingField===e?a`<input type="text" class="inline-edit ${n} bg-surface rounded px-1 -mx-1 ring-1 ring-ink focus:outline-none w-full"
        .value=${t??""} autofocus
        @blur=${r=>{i(r.target.value.trim()),this.editingField=null}}
        @keydown=${r=>{r.key==="Enter"?r.target.blur():r.key==="Escape"&&(this.editingField=null)}} />`:t?a`<span class="${n} cursor-text hover:bg-hover rounded px-1 -mx-1 inline-block" @click=${()=>{this.editingField=e}}>${t}</span>`:s?a`<span class="${n} opacity-40 italic cursor-text hover:opacity-70 rounded px-1 -mx-1" @click=${()=>{this.editingField=e}}>${s}</span>`:l}onCircleSelect(e,t){const n=t.target.value;if(this.editingField=null,!!n){if(n==="__new__"){this.creatingCircle=!0;return}this.post(`/api/circle/person/${e.id}/circle`,{circle_id:Number(n)})}}detailCircles(e){return e.circles?.length?e.circles:e.circle_id!=null&&e.circle_name?[{id:e.circle_id,name:e.circle_name}]:[]}renderCirclePills(e){const t=this.detailCircles(e),n=this.circles.filter(i=>!t.some(s=>s.id===i.id));return a`
      ${t.map(i=>a`<span class="group/pill inline-flex items-center text-xs px-2.5 py-0.5 rounded-full bg-surface border border-line text-ink">${i.name}
        <button type="button" class="w-0 overflow-hidden group-hover/pill:w-3.5 group-hover/pill:ml-0.5 transition-all text-muted hover:text-red-500" title="Remove from ${i.name}" @click=${()=>void this.del(`/api/circle/person/${e.id}/circle/${i.id}`)}>✕</button></span>`)}
      ${this.editingField==="circle"?a`<select class="inline-edit px-2 py-0.5 text-xs bg-surface border border-ink rounded-full focus:outline-none" autofocus @change=${i=>this.onCircleSelect(e,i)} @blur=${()=>{this.editingField=null}}>
            <option value="" selected disabled>add to…</option>
            ${n.map(i=>a`<option value=${i.id}>${i.name}</option>`)}
            <option value="__new__">+ New circle…</option>
          </select>`:this.creatingCircle?a`<input type="text" placeholder="new circle" class="w-24 px-2 py-0.5 text-xs bg-surface border border-ink rounded-full focus:outline-none" autofocus
              @keydown=${i=>{i.key==="Enter"&&this.createAndAssign(e.id,i.target.value),i.key==="Escape"&&(this.creatingCircle=!1)}}
              @blur=${()=>{this.creatingCircle=!1}} />`:a`<button type="button" class="text-xs px-2 py-0.5 rounded-full border border-line text-muted hover:text-ink hover:bg-hover" title="Add to a circle" @click=${()=>{this.editingField="circle"}}>${t.length?"+":"+ circle"}</button>`}`}renderBio(e){return this.editingField==="bio"?a`<textarea rows="5" class="inline-edit w-full text-sm text-ink bg-surface rounded p-2 ring-1 ring-ink focus:outline-none leading-relaxed resize-y"
        .value=${e.bio??""} autofocus
        @blur=${t=>{this.patchPerson(e.id,{bio:t.target.value.trim()||null}),this.editingField=null}}>${e.bio??""}</textarea>`:e.bio?a`<p class="text-sm text-ink leading-relaxed whitespace-pre-wrap cursor-text hover:bg-hover rounded p-1 -m-1" @click=${()=>{this.editingField="bio"}}>${e.bio}</p>`:a`<p class="text-sm opacity-40 italic cursor-text hover:opacity-70" @click=${()=>{this.editingField="bio"}}>Add a note on who they are to you…</p>`}isFollowingOnly(e){const t=this.detailCircles(e);return t.length>0&&t.every(n=>n.id>9)}renderKit(e){if(this.isFollowingOnly(e))return l;const t=e.next_meet_date,n="nextmeet",i=a`<button type="button" class="rounded px-1 -mx-1 hover:bg-hover ${t?"text-ink":"text-muted/50"}"
        @click=${s=>void this.querySelector(`mana-date-picker[data-field="${n}"]`)?.show(s.currentTarget)}>${t?this.fmtMeetDate(t):"—"}</button>
      <mana-date-picker headless clearable data-field=${n} label="Next meet" .value=${t??""}
        @change=${s=>void this.patchPerson(e.id,{next_meet_date:s.target.value||null})}></mana-date-picker>`;return a`<div>
      <span class="block text-[11px] text-muted">Next meet</span>
      <span class="block mt-0.5 text-sm leading-tight">${i}</span>
    </div>`}tidyLabel(e){return e===e.toUpperCase()&&e!==e.toLowerCase()?e.toLowerCase():e}renderDetailsList(e){return a`
      ${e.facts.map(t=>a`
        <div class="flex gap-3 py-0.5 text-sm group/d items-start">
          ${t.label?a`<span class="text-[11px] capitalize tracking-wide text-muted w-28 shrink-0 pt-1 cursor-text hover:text-ink" @click=${()=>{this.editingField=`factlabel:${t.id}`}}>${this.editingField===`factlabel:${t.id}`?a`<input type="text" class="inline-edit w-full bg-surface ring-1 ring-ink rounded px-1 focus:outline-none text-ink normal-case" .value=${t.label} autofocus @blur=${n=>{this.patch(`/api/circle/fact/${t.id}`,{label:n.target.value.trim()||null}),this.editingField=null}} @keydown=${n=>{n.key==="Enter"&&n.target.blur()}} />`:this.tidyLabel(t.label)}</span>`:a`<span class="text-muted pt-0.5">•</span>`}
          <span class="flex-1 min-w-0">${this.editable(`fact:${t.id}`,t.value,"text-ink",n=>n?void this.patch(`/api/circle/fact/${t.id}`,{value:n}):void this.del(`/api/circle/fact/${t.id}`))}</span>
          <button type="button" class="opacity-0 group-hover/d:opacity-100 text-muted hover:text-red-500 text-xs pt-1" @click=${()=>void this.del(`/api/circle/fact/${t.id}`)}>✕</button>
        </div>`)}
      ${this.editingField==="newfact"?a`<div class="newfact-form flex gap-1.5 mt-1.5">
            <input id="nf-label" type="text" placeholder="label" class="w-28 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            <input id="nf-value" type="text" placeholder="detail" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" autofocus
              @keydown=${t=>{t.key==="Enter"?this.submitNewFact(e.id):t.key==="Escape"&&(this.editingField=null)}} />
            <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitNewFact(e.id)}>Add</button>
          </div>`:a`<button type="button" class="text-xs text-muted hover:text-ink mt-1.5" @click=${()=>{this.editingField="newfact"}}>+ add detail</button>`}`}submitNewFact(e){const t=this.renderRoot.querySelector("#nf-label"),i=this.renderRoot.querySelector("#nf-value")?.value.trim();if(!i){this.editingField=null;return}this.post(`/api/circle/person/${e}/fact`,{value:i,label:t?.value.trim()||null}),this.editingField=null}renderDetailBody(e){return a`
      <div class="px-4 py-4 flex items-start gap-3">
        ${this.renderDetailAvatar(e)}
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <div class="text-lg font-semibold text-ink min-w-0">${this.editable("name",e.name,"text-lg font-semibold text-ink",t=>t&&void this.patchPerson(e.id,{name:t}))}</div>
            <div class="flex flex-wrap items-center justify-end gap-1 shrink-0 pt-1">${this.renderCirclePills(e)}</div>
          </div>
          <div class="text-sm text-muted">${this.editable("location",e.location,"text-sm text-muted",t=>void this.patchPerson(e.id,{location:t||null}),"+ add address")}</div>
          <div class="text-sm text-muted">${this.editable("title",e.title,"text-sm text-muted",t=>void this.patchPerson(e.id,{title:t||null}),"+ what they do")}</div>
          ${e.company||this.editingField==="company"?a`<div class="text-sm text-muted">${this.editable("company",e.company,"text-sm text-muted",t=>void this.patchPerson(e.id,{company:t||null}))}</div>`:l}
        </div>
      </div>

      ${this.isFollowingOnly(e)?l:a`<div class="px-4 pb-1">${this.renderKit(e)}</div>`}

      ${this.section("Action items",this.renderActions(e))}

      ${this.section("Notes",a`
        ${this.editingNote==="new"?this.renderNewNoteCard():l}
        ${e.notes.length===0&&this.editingNote!=="new"?a`<p class="text-xs text-muted italic">No notes yet.</p>`:l}
        ${e.notes.map(t=>this.renderNoteCard(e,t))}
      `,a`<button type="button" class="text-xs text-ink hover:underline" @click=${()=>{this.editingNote="new"}}>+ New note</button>`)}

      ${this.collapsibleSection("Details",this.detailsOpen,()=>{this.detailsOpen=!this.detailsOpen},a`
        <div class="mb-3">
          <span class="block text-[11px] text-muted mb-1">About</span>
          ${this.renderBio(e)}
        </div>
        ${this.renderDetailsList(e)}
        <div class="mt-4">
          <button type="button" class="text-xs text-muted/60 hover:text-red-500" @click=${()=>void this.removePerson(e)}>Remove contact</button>
        </div>
      `)}`}renderSettingsPanel(){return this.settingsOpen?a`
      <div class="fixed inset-0 z-30" @click=${()=>{this.settingsOpen=!1}}></div>
      <div class="absolute right-3 top-12 z-40 w-56 rounded-lg border border-line bg-bg shadow-lg p-2 text-sm" @click=${e=>e.stopPropagation()}>
        <div class="px-2 py-1 text-[11px] font-medium tracking-wide text-muted">Circles settings</div>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-muted cursor-default">Import contacts · soon</button>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-muted cursor-default">Manage circles · soon</button>
      </div>`:l}renderDetail(){const e=this.detail;return e?a`
      <header class="relative px-3 py-2.5 shrink-0 flex items-center justify-between gap-2">
        <button type="button" class="text-base text-ink hover:bg-hover flex items-center gap-1 px-2 py-1 -ml-1 rounded" @click=${()=>this.back()}>‹ All</button>
        <button type="button" class="text-muted hover:text-ink p-1.5 rounded hover:bg-hover" title="Settings" @click=${()=>{this.settingsOpen=!this.settingsOpen}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        ${this.renderSettingsPanel()}
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto">
        ${this.renderDetailBody(e)}
      </div>`:a`<div class="flex-1 grid place-items-center text-muted text-sm">Loading…</div>`}async openReview(){try{const e=await fetch("/api/circle/pending");e.ok&&(this.pending=(await e.json()).pending)}catch{}this.view="review"}async confirmPending(e,t){await fetch(`/api/circle/pending/${e}/confirm`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({person_id:t})}),this.pending=this.pending.filter(n=>n.id!==e),await this.refresh(),this.pending.length===0&&(this.view="list")}async rejectPending(e){await this.del(`/api/circle/pending/${e}`),this.pending=this.pending.filter(t=>t.id!==e),this.pending.length===0&&(this.view="list")}renderReview(){return a`
      <header class="px-3 py-2.5 border-b border-line shrink-0 flex items-center gap-2">
        <button type="button" class="text-sm text-muted hover:text-ink flex items-center gap-1 px-1.5 py-1 rounded hover:bg-hover" @click=${()=>{this.view="list"}}>‹ All</button>
        <span class="text-sm text-ink font-medium">Confirm what I picked up</span>
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto px-4 py-3">
        ${this.pending.length===0?a`<p class="text-sm text-muted">Nothing to confirm.</p>`:l}
        <ul class="space-y-3">${this.pending.map(e=>{const t=e.target_kind==="person",n=e.person_id==null&&!t;return a`
          <li class="border border-line rounded-lg p-3">
            ${t?a`<p class="text-sm font-medium text-ink mb-0.5">Add ${e.person_hint??"this person"} to your circle?</p>`:l}
            <p class="text-sm ${t?"text-muted":"text-ink"} mb-2">${e.suggestion}</p>
            ${n?a`
              <div class="flex items-center gap-1.5 mb-2">
                <span class="text-[10px] tracking-wide text-muted">Who?</span>
                <select id=${`pend-${e.id}`} class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="">pick a person…</option>
                  ${this.people.map(i=>a`<option value=${i.id}>${i.name}</option>`)}
                </select>
              </div>`:l}
            <div class="flex justify-end gap-2">
              <button type="button" class="text-xs px-2.5 py-1 text-muted hover:text-red-500" @click=${()=>void this.rejectPending(e.id)}>${t?"Not now":"No"}</button>
              <button type="button" class="text-xs px-3 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>{const i=this.renderRoot.querySelector(`#pend-${e.id}`),s=e.person_id??(i?.value?Number(i.value):null);if(n&&s==null){alert("Pick a person first.");return}this.confirmPending(e.id,s)}}>${t?"Add":"Yes"}</button>
            </div>
          </li>`})}</ul>
      </div>`}render(){return a`<div class="flex flex-col h-full">
      ${this.view==="detail"?this.renderDetail():this.view==="review"?this.renderReview():this.renderList()}
    </div>`}};b([d()],g.prototype,"view",2);b([d()],g.prototype,"circles",2);b([d()],g.prototype,"people",2);b([d()],g.prototype,"pendingCount",2);b([d()],g.prototype,"loading",2);b([d()],g.prototype,"filter",2);b([d()],g.prototype,"selectedId",2);b([d()],g.prototype,"detail",2);b([d()],g.prototype,"adding",2);b([d()],g.prototype,"pending",2);b([d()],g.prototype,"draftName",2);b([d()],g.prototype,"draftCircle",2);b([d()],g.prototype,"editingNote",2);b([d()],g.prototype,"creatingCircle",2);b([d()],g.prototype,"editingField",2);b([d()],g.prototype,"settingsOpen",2);b([d()],g.prototype,"showCompletedActions",2);b([d()],g.prototype,"detailsOpen",2);b([d()],g.prototype,"expandedNotes",2);b([d()],g.prototype,"photoMenuOpen",2);b([W("#photo-file")],g.prototype,"photoInput",2);g=b([E("circle-section")],g);export{_e as c};
