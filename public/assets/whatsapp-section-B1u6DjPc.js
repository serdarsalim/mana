import{n as J,d as I,b as i,A as l}from"./index-B20r5X7z.js";import{r as c,T as W}from"./mana-app-D6lZGvg3.js";import{l as v}from"./live-DBvx9Onn.js";import{s as V}from"./whatsapp-model-9dRgY2aQ.js";import"./mana-store-BypE0gMq.js";import"./models-wT6desCg.js";const k="Demo: nothing is sent",M="Use the chat's name exactly as WhatsApp shows it (a saved contact shows its name, not the number)";function Y(t,e){if(t===503)return"The watcher isn't running.";if(t===504)return"The watcher isn't answering.";const s=typeof e=="string"?e.trim():"";if(!s)return t?`Something went wrong (${t}). Try again.`:"Something went wrong. Try again.";const a=s.charAt(0).toUpperCase()+s.slice(1);return/[.!?]$/.test(a)?a:`${a}.`}async function g(t,e,s){try{const a=await fetch(e,{method:t,cache:"no-store",headers:s===void 0?void 0:{"content-type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)}),r=await a.json().catch(()=>null),n=r&&typeof r=="object"&&!Array.isArray(r)?r:null,o=n?.demo===!0,h=n?.dev===!0,u=a.ok&&!o&&n?.ok!==!1;return{ok:u,status:a.status,data:r,error:u||o?"":Y(a.status,n?.error),demo:o,dev:h}}catch{return{ok:!1,status:0,data:null,error:"Couldn't reach Mana. Check the connection and try again.",demo:!1,dev:!1}}}const K=(t,e)=>g("PUT","/api/whatsapp/groups",{groups:t,...e?{version:e}:{}});let R=null;function z(){return R??=fetch("/api/me").then(t=>t.ok?t.json():null).then(t=>t?.login??"").catch(()=>(R=null,"")),R}function C(t){return t==null||t===""?NaN:typeof t=="number"?t<1e12?t*1e3:t:Date.parse(t)}const F=864e5;function T(t,e=Date.now()){const s=C(t);if(!Number.isFinite(s))return"";const a=Math.max(0,e-s);if(a<6e4)return"just now";if(a<36e5)return`${Math.floor(a/6e4)} min ago`;const r=new Date(e);return r.setHours(0,0,0,0),s>=r.getTime()?`${Math.floor(a/36e5)}h ago`:s>=r.getTime()-F?`yesterday ${L(s)}`:new Date(s).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}function N(t,e=Date.now()){const s=C(t);if(!Number.isFinite(s)||s<=e)return"";const a=Math.round((s-e)/6e4);return a<1?"in under a minute":a<90?`in ${a} min`:`in ${Math.round(a/60)}h`}function L(t){const e=C(t);return Number.isFinite(e)?new Date(e).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}):""}function Q(t,e){if(t===e)return"Today";const s=a=>{const[r,n,o]=a.split("-").map(Number);return Date.UTC(r??1970,(n??1)-1,o??1)};return s(e)-s(t)===F?"Yesterday":new Date(s(t)).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"})}function y(t){return t?`$${t.toFixed(t<1?3:2)}`:"$0"}function X(t,e){return e.includes("isn't answering")?{label:"Not answering",tone:"bad"}:e.includes("isn't running")?{label:"Not running",tone:"bad"}:e?{label:"Can't check",tone:"quiet"}:t?t.state==="linked"?{label:"Linked",tone:"ok"}:t.state==="qr"?{label:"Needs a scan",tone:"warn"}:t.state==="error"?{label:"Error",tone:"bad"}:t.page==="loading"?{label:"Loading WhatsApp",tone:"quiet"}:t.page==="qr-wait"?{label:"Getting a code ready",tone:"quiet"}:{label:"Starting",tone:"quiet"}:{label:"Asking…",tone:"quiet"}}function G(t){switch(t??""){case"":case"opened":case"already":return"";case"not-found":return"Not found";case"no-search":return"WhatsApp's search box is missing";case"clicked-no-title":return"Didn't open";case"moved":return"Another chat opened while reading";case"error":return"Couldn't read it";default:return(t??"").replace(/-/g," ")}}const tt={pending:"Waiting",approved:"Approved",sent:"Sent",failed:"Failed",rejected:"Rejected",expired:"Expired",refused:"Refused"},U={date:"Date",business:"Business",who:"Reporter",problem:"Problem",link:"Link",status:"Status",sonuc:"Team's answer",no:"Number",claude:"Claude's steps",serdar:"Your decision"};var et=Object.defineProperty,st=Object.getOwnPropertyDescriptor,$=(t,e,s,a)=>{for(var r=a>1?void 0:a?st(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(a?o(e,s,r):o(r))||r);return a&&r&&et(e,s,r),r};const O="h-8 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-[120ms] disabled:opacity-50 disabled:pointer-events-none",S=`${O} bg-ink text-surface hover:opacity-85`,E=`${O} bg-surface text-ink ring-1 ring-line shadow-card hover:bg-hover`,x=`${O} text-ink-2 hover:text-ink hover:bg-hover`,at=`${O} text-ink-2 hover:text-[#dc2626] hover:bg-[#dc2626]/10`,Z=`${O} bg-[#dc2626] text-white hover:bg-[#b91c1c]`,b="h-9 w-full px-3 rounded-lg bg-surface text-sm text-ink ring-1 ring-line placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink/40",A="inline-flex items-center gap-1.5 h-5 px-2 rounded-full text-xs font-medium shrink-0",it="w-full px-3 py-2 rounded-lg bg-surface text-sm text-ink ring-1 ring-line placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink/40",_="text-sm text-ink-2",nt=["language","timeZone","spreadsheetId","sheetUrl","range","columns","dateFormat","status","businesses","context","sheetEnabled"],ot={date:"B",business:"C",who:"D",problem:"E",link:"F",status:"G",sonuc:"H",no:"I",claude:"J",serdar:"K"},rt=[["none","Nothing"],["transcript","Transcript"],["summary","Summary"]];let j=null;function lt(t){return j??=(()=>{try{return Intl.supportedValuesOf("timeZone")}catch{return[]}})(),t&&!j.includes(t)?[t,...j]:j}const w=t=>t===void 0?t:JSON.parse(JSON.stringify(t));function ct(t){const e=document.createElement("whatsapp-chat-dialog");e.options=t,document.body.append(e)}let f=class extends W{constructor(){super(...arguments),this.options=null,this.draft={name:""},this.saving=!1,this.saved=!1,this.error="",this.confirming=!1,this.advancedOpen=!1,this.addingBusiness=!1,this.chats=[],this.version=null,this.changed=!1,this.queue=Promise.resolve()}connectedCallback(){super.connectedCallback();const t=this.options;if(t)if(this.chats=w(t.chats),this.version=t.version,t.mode==="edit")this.draft=w(this.chats[t.index??0]??{name:""});else{const e=this.chats[0],s={name:"",project:""};if(e)for(const a of nt)e[a]!==void 0&&(s[a]=w(e[a]));else Object.assign(s,{columns:{...ot},timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone});this.draft=s,this.advancedOpen=!e}}firstUpdated(){this.options?.mode==="add"&&requestAnimationFrame(()=>this.querySelector("input[name=name]")?.focus())}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.savedTimer)}close(){this.saving||(this.options?.onClosed(this.changed,this.draft.name),this.remove())}commit(t){const e=w(this.draft);t(e),JSON.stringify(e)!==JSON.stringify(this.draft)&&(this.draft=e,this.error="",this.options?.mode==="edit"&&(this.queue=this.queue.then(async()=>{await this.save(this.chats.map((s,a)=>a===this.options?.index?this.draft:s))})))}async save(t){const e=this.options;if(!e)return!1;this.saving=!0;const s=await K(t,this.version);return this.saving=!1,s.demo?(e.onToast(k),e.mode==="edit"&&(this.draft=w(this.chats[e.index??0]??this.draft)),!1):!s.ok||!s.data?(this.error=s.error,!1):(this.chats=s.data.groups,this.version=s.data.version,e.mode==="edit"&&(this.draft=w(this.chats[e.index??0]??this.draft)),this.changed=!0,this.saved=!0,clearTimeout(this.savedTimer),this.savedTimer=setTimeout(()=>{this.saved=!1},1500),e.onSaved(this.chats,this.version),!0)}async add(){this.saving||!this.draft.name.trim()||!String(this.draft.project??"").trim()||(this.error="",await this.save([...this.chats,this.draft])?this.close():this.error||this.remove())}async removeChat(){const t=this.options?.index??-1;await this.save(this.chats.filter((e,s)=>s!==t))?this.close():this.confirming=!1}text(t,e,s,a={}){const r=o=>{const h=o.target;o.key==="Enter"&&!a.area&&(o.preventDefault(),h.blur()),o.key==="Escape"&&(o.preventDefault(),o.stopPropagation(),h.value=e,h.blur())},n=o=>{const h=o.target.value;h!==e&&this.commit(u=>s(u,h))};return a.area?i`<textarea name=${t} rows="4" class="${it} min-h-24 leading-snug" placeholder=${a.placeholder??""}
        .value=${v(e)} @blur=${n} @keydown=${r}></textarea>`:i`<input name=${t} type="text" autocomplete="off" spellcheck="false" class="${b} ${a.mono?"font-mono":""}" placeholder=${a.placeholder??""}
      .value=${v(e)} @blur=${n} @keydown=${r} />`}setText(t){return(e,s)=>{e[t]=s}}renderToggles(){const t=this.draft,e=t.sheetEnabled!==!1,s=t.transcribe??{},a=s.enabled===!0,r=(n,o,h)=>i`
      <div class="py-2.5">
        <div class="flex items-center justify-between gap-4"><span class="text-sm text-ink">${n}</span>${o}</div>
        ${h??l}
      </div>`;return i`<div class="divide-y divide-line [&>div:first-child]:pt-0">
      ${r("Issues become sheet rows",i`<sc-toggle label="Issues become sheet rows" .checked=${e}
        @sc-change=${n=>this.commit(o=>{o.sheetEnabled=n.detail.checked})}></sc-toggle>`)}
      ${r("Transcribe voice notes",i`<sc-toggle label="Transcribe voice notes" .checked=${a}
        @sc-change=${n=>this.commit(o=>{o.transcribe={postBack:"none",...o.transcribe,enabled:n.detail.checked}})}></sc-toggle>`,a?i`<div class="mt-2.5 flex items-center justify-between gap-4">
            <span class="text-sm text-ink-2">Post back to the chat</span>
            <div class="mana-appearance is-inline" role="radiogroup" aria-label="Post back to the chat">
              ${rt.map(([n,o])=>i`<button type="button" role="radio" aria-checked=${(s.postBack??"none")===n}
                @click=${()=>this.commit(h=>{h.transcribe={enabled:!0,...h.transcribe,postBack:n}})}><span>${o}</span></button>`)}
            </div>
          </div>`:l)}
      ${r("Replies (coming)",i`<sc-toggle label="Replies (coming)" disabled></sc-toggle>`)}
    </div>`}renderColumns(){const t=this.draft.columns??{},e=Object.keys(t);return e.length?i`<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
      ${e.map(s=>i`<label class="flex items-center gap-2 min-w-0">
        <span class="text-xs text-ink-2 truncate flex-1" title=${s}>${U[s]??s}</span>
        <input type="text" maxlength="3" autocomplete="off" spellcheck="false" aria-label=${`${U[s]??s} column`}
          class="h-8 w-12 px-2 rounded-lg bg-surface text-sm text-center uppercase text-ink ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-ink/40"
          .value=${v(t[s]??"")}
          @keydown=${a=>{a.key==="Enter"&&a.target.blur()}}
          @blur=${a=>{const r=a.target.value.trim().toUpperCase();r!==t[s]&&this.commit(n=>{n.columns={...n.columns,[s]:r}})}} />
      </label>`)}
    </div>`:i`<span class="text-sm text-muted">None mapped</span>`}renderBusinesses(){const t=Object.entries(this.draft.businesses??{}),e=a=>this.commit(r=>{r.businesses=Object.fromEntries(a)}),s=(a,r,n)=>e(t.map((o,h)=>h===a?[r,n]:o));return i`<div class="space-y-2">
      ${t.map(([a,r],n)=>i`<div class="flex items-center gap-2">
        <input type="text" autocomplete="off" spellcheck="false" aria-label="Business code" placeholder="Code" class="${b} !w-20 shrink-0 font-mono"
          .value=${v(a)} @blur=${o=>{const h=o.target.value.trim();h!==a&&s(n,h,r)}}
          @keydown=${o=>{o.key==="Enter"&&o.target.blur()}} />
        <input type="text" autocomplete="off" aria-label="Business name" placeholder="Name" class=${b}
          .value=${v(r)} @blur=${o=>{const h=o.target.value;h!==r&&s(n,a,h)}}
          @keydown=${o=>{o.key==="Enter"&&o.target.blur()}} />
        <button type="button" class="shrink-0 w-8 h-8 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-hover" aria-label=${`Remove ${a||"business"}`}
          @click=${()=>e(t.filter((o,h)=>h!==n))}><sc-icon name="lucide-x" class="w-4 h-4"></sc-icon></button>
      </div>`)}
      ${this.addingBusiness?i`<div class="flex items-center gap-2">
        <input type="text" autocomplete="off" spellcheck="false" aria-label="New business code" placeholder="Code" class="${b} !w-20 shrink-0 font-mono"
          @blur=${a=>{const r=a.target,n=r.value.trim(),o=r.nextElementSibling?.value??"";n&&(this.addingBusiness=!1,e([...t,[n,o]]))}}
          @keydown=${a=>{a.key==="Enter"&&a.target.blur()}} />
        <input type="text" autocomplete="off" aria-label="New business name" placeholder="Name" class=${b}
          @blur=${a=>{const r=a.target,n=r.previousElementSibling?.value.trim()??"";n&&(this.addingBusiness=!1,e([...t,[n,r.value]]))}} />
        <button type="button" class="shrink-0 w-8 h-8 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-hover" aria-label="Cancel the new business"
          @click=${()=>{this.addingBusiness=!1}}><sc-icon name="lucide-x" class="w-4 h-4"></sc-icon></button>
      </div>`:i`<button type="button" class="${x} -ml-3" @click=${()=>{this.addingBusiness=!0,this.updateComplete.then(()=>this.querySelector("input[aria-label='New business code']")?.focus())}}><sc-icon name="lucide-plus" class="w-4 h-4"></sc-icon>Add business</button>`}
    </div>`}renderAdvanced(){const t=this.draft,e=t.timeZone??"",s=(a,r)=>i`<label class="contents"><span class="${_} sm:pt-2">${a}</span><div class="min-w-0">${r}</div></label>`;return i`<div class="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-x-4 gap-y-2 sm:gap-y-3 items-start mt-3">
      ${s("Language",this.text("language",t.language??"",this.setText("language"),{placeholder:"Turkish"}))}
      ${s("Time zone",i`<select class="${b} pr-8" .value=${v(e)}
        @change=${a=>{const r=a.target.value;this.commit(n=>{n.timeZone=r})}}>
        ${e?l:i`<option value="">The Pro's own</option>`}
        ${lt(e).map(a=>i`<option value=${a} ?selected=${a===e}>${a.replace(/_/g," ")}</option>`)}
      </select>`)}
      ${s("Spreadsheet ID",this.text("spreadsheetId",t.spreadsheetId??"",(a,r)=>{const n=r.trim();a.spreadsheetId=n,n&&a.sheetUrl&&!String(a.sheetUrl).includes(`/d/${n}`)&&(a.sheetUrl=`https://docs.google.com/spreadsheets/d/${n}/edit`)},{mono:!0}))}
      ${s("Sheet link",this.text("sheetUrl",t.sheetUrl??"",this.setText("sheetUrl"),{placeholder:"https://docs.google.com/spreadsheets/d/…"}))}
      ${s("Tab and columns",this.text("range",t.range??"",this.setText("range"),{placeholder:"Nudge!A:K",mono:!0}))}
      ${s("Columns",this.renderColumns())}
      ${s("Date format",this.text("dateFormat",t.dateFormat??"",this.setText("dateFormat"),{placeholder:"yyyy-mm-dd",mono:!0}))}
      ${s("New row status",this.text("status",t.status??"",this.setText("status"),{placeholder:"Bekliyor"}))}
      ${s("Businesses",this.renderBusinesses())}
      ${s("Context for Claude",this.text("context",t.context??"",this.setText("context"),{area:!0,placeholder:"What the chat is about and who writes in it"}))}
    </div>`}renderFacts(){const t=this.options;if(!t||t.mode!=="edit")return l;const e=t.live,s=t.memory,a=e?.lastRead??s?.lastRead??null,r=G(e?.result),n=e?.waiting??s?.waiting??0,o=[a?`Read ${T(a)}`:"Not read yet",n?`${n} waiting for triage`:"",s?.seen?`${s.seen} messages seen`:""].filter(Boolean);return i`<div class="text-sm text-muted">
      ${o.join(" · ")}
      ${r?i`<p class="text-[#dc2626] mt-1">${r} in WhatsApp's chat list. The name has to match the chat's title exactly.</p>`:l}
      ${e?.failing?i`<p class="text-[#dc2626] mt-1">Triage failed ${e.failing.count} times: ${e.failing.error}</p>`:l}
    </div>`}renderConfirm(){const t=this.draft.name;return i`<sc-dialog label="Stop watching ${t}?" open @sc-hide=${()=>{this.confirming=!1}}
      @keydown=${e=>{e.key==="Escape"&&(e.preventDefault(),this.confirming=!1)}}>
      <p class="text-sm text-ink leading-relaxed">The watcher stops reading ${t}. Rows already in the sheet stay, and adding the chat back starts with a fresh first read.</p>
      ${this.error?i`<p class="mt-2 text-sm text-[#dc2626]">${this.error}</p>`:l}
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${E} autofocus @click=${()=>{this.confirming=!1}}>Cancel</button>
        <button type="button" class=${Z} ?disabled=${this.saving} @click=${()=>void this.removeChat()}>${this.saving?"Stopping…":"Stop watching"}</button>
      </div>
    </sc-dialog>`}render(){const t=this.options;if(!t)return l;if(this.confirming)return this.renderConfirm();const e=this.draft,s=t.mode==="add",a=!!e.name.trim()&&!!String(e.project??"").trim(),r=s?i`<input name="name" type="text" autocomplete="off" spellcheck="false" placeholder="Automation Check" class=${b}
          .value=${v(e.name)} @input=${o=>{this.draft={...this.draft,name:o.target.value},this.error=""}}
          @keydown=${o=>{o.key==="Enter"&&(o.preventDefault(),this.add())}} />`:this.text("name",e.name,(o,h)=>{o.name=h.trim()}),n=s?i`<input name="project" type="text" autocomplete="off" placeholder="Nudge" class=${b}
          .value=${v(e.project??"")} @input=${o=>{this.draft={...this.draft,project:o.target.value},this.error=""}}
          @keydown=${o=>{o.key==="Enter"&&(o.preventDefault(),this.add())}} />`:this.text("project",e.project??"",(o,h)=>{o.project=h});return i`<sc-dialog label=${s?"Watch a chat":e.name||"Chat"} open style="--sc-dialog-width: 36rem" @sc-hide=${o=>{o.target===o.currentTarget&&this.close()}}
      @keydown=${o=>{o.key==="Escape"&&!o.defaultPrevented&&(o.preventDefault(),this.close())}}>
      <div class="space-y-5">
        <div class="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-x-4 gap-y-2 sm:gap-y-3 items-start">
          <label class="contents"><span class="${_} sm:pt-2">Chat name</span><div class="min-w-0 space-y-1">${r}${s?i`<span class="block text-xs text-muted">${M}.</span>`:l}</div></label>
          <label class="contents"><span class="${_} sm:pt-2">Project</span><div class="min-w-0">${n}</div></label>
        </div>
        ${this.renderFacts()}
        ${this.renderToggles()}
        <div>
          <button type="button" class="flex items-center gap-1.5 -ml-1 px-1 py-1 rounded text-sm text-ink-2 hover:text-ink" aria-expanded=${this.advancedOpen}
            @click=${()=>{this.advancedOpen=!this.advancedOpen}}>
            <sc-icon name=${this.advancedOpen?"lucide-chevron-down":"lucide-chevron-right"} class="w-4 h-4"></sc-icon>Advanced
          </button>
          ${this.advancedOpen?this.renderAdvanced():l}
        </div>
        ${this.error?i`<p class="text-sm text-[#dc2626]" role="alert">${this.error}</p>`:l}
      </div>
      <div slot="footer" class="w-full flex items-center justify-between gap-2">
        ${s?i`<span></span>`:i`<button type="button" class=${at} @click=${()=>{this.error="",this.confirming=!0}}>Stop watching</button>`}
        <div class="flex items-center gap-3">
          ${s?i`<button type="button" class=${E} @click=${()=>this.close()}>Cancel</button>
                <button type="button" class=${S} ?disabled=${this.saving||!a} @click=${()=>void this.add()}>${this.saving?"Adding…":"Watch chat"}</button>`:i`<span class="text-sm text-muted" aria-live="polite">${this.saving?"Saving…":this.saved?"Saved":""}</span>
                <button type="button" class=${S} @click=${()=>this.close()}>Done</button>`}
        </div>
      </div>
    </sc-dialog>`}};$([J({attribute:!1})],f.prototype,"options",2);$([c()],f.prototype,"draft",2);$([c()],f.prototype,"saving",2);$([c()],f.prototype,"saved",2);$([c()],f.prototype,"error",2);$([c()],f.prototype,"confirming",2);$([c()],f.prototype,"advancedOpen",2);$([c()],f.prototype,"addingBusiness",2);f=$([I("whatsapp-chat-dialog")],f);var ht=Object.defineProperty,dt=Object.getOwnPropertyDescriptor,p=(t,e,s,a)=>{for(var r=a>1?void 0:a?dt(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(a?o(e,s,r):o(r))||r);return a&&r&&ht(e,s,r),r};const pt=3e4,ut=1e4,q=25,m="text-[#dc2626]",P="What this would cost on the API; it runs on your subscription, nothing is billed.",mt={ok:["bg-nsc-green/12 text-[color:color-mix(in_srgb,var(--nsc-green)_55%,var(--ink))]","bg-nsc-green"],warn:["bg-warn/12 text-warn","bg-warn"],bad:["bg-[#dc2626]/10 text-[#dc2626]","bg-[#dc2626]"],quiet:["bg-ink/6 text-ink-2","bg-muted"]},gt={pending:"bg-warn/12 text-warn",approved:"bg-accent/12 text-accent",sent:"bg-nsc-green/12 text-[color:color-mix(in_srgb,var(--nsc-green)_55%,var(--ink))]",failed:"bg-[#dc2626]/10 text-[#dc2626]",refused:"bg-[#dc2626]/10 text-[#dc2626]",rejected:"bg-ink/6 text-ink-2",expired:"bg-ink/6 text-ink-2"};function ft(t){const e=C(t);if(!Number.isFinite(e))return"";const s=new Date;return s.setHours(0,0,0,0),e>=s.getTime()?`since ${L(e)}`:e>=s.getTime()-864e5?`since yesterday ${L(e)}`:`since ${new Date(e).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}`}let d=class extends W{constructor(){super(...arguments),this.status=null,this.statusError="",this.chats=null,this.chatsError="",this.activity=null,this.activityError="",this.drafts=null,this.draftsError="",this.draftsMissing=!1,this.log=null,this.logOpen=!1,this.logError="",this.pairOpen=!1,this.qrAt=Date.now(),this.qrFailed=!1,this.shot=null,this.shotError="",this.shotBusy=!1,this.checking=!1,this.restarting=!1,this.composing=!1,this.composeChat="",this.composeText="",this.composeBusy=!1,this.composeError="",this.recentOpen=!1,this.deciding=new Set,this.runsShown=q,this.openSkips=new Set,this.aboutOpen=!1,this.toastMsg=null,this.asking=null,this.ready=!1,this.triageSeen="",this.onVisible=()=>{document.visibilityState==="visible"&&this.refreshLive()},this.demoLink=t=>{t.preventDefault(),this.toast("Demo: the sheet is made up")}}connectedCallback(){super.connectedCallback();const t=Promise.allSettled([this.loadStatus(),this.loadDrafts(),this.loadChats(),this.loadActivity()]);Promise.race([t,new Promise(e=>setTimeout(e,3e3))]).then(()=>{this.ready=!0}),this.pollTimer=setInterval(()=>{document.visibilityState==="visible"&&this.refreshLive()},pt),document.addEventListener("visibilitychange",this.onVisible)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.pollTimer),clearInterval(this.pairTimer),clearTimeout(this.toastTimer),document.removeEventListener("visibilitychange",this.onVisible),this.shot&&URL.revokeObjectURL(this.shot),this.asking?.resolve(!1)}refreshLive(){this.loadStatus(),this.loadDrafts()}async loadStatus(){const t=await g("GET","/api/whatsapp/status");if(!t.ok||!t.data){this.status=null,this.statusError=t.error;return}this.status=t.data,this.statusError="";const e=Object.entries(t.data.groups??{}).map(([s,a])=>`${s}:${a.lastTriage??""}`).join("|");this.triageSeen&&e!==this.triageSeen&&this.loadActivity(),this.triageSeen=e}async loadDrafts(){const t=await g("GET","/api/whatsapp/w/drafts");if(t.status===404){this.draftsMissing=!0;return}if(this.draftsMissing=!1,!t.ok||!t.data){this.draftsError=t.error;return}const e=Array.isArray(t.data)?t.data:t.data.drafts??[];this.drafts=e.filter(s=>s&&typeof s.id=="string"),this.draftsError=""}async loadChats(){const t=await g("GET","/api/whatsapp/groups");if(!t.ok||!t.data){this.chatsError=t.error;return}this.chats={...t.data,groups:Array.isArray(t.data.groups)?t.data.groups:[],memory:t.data.memory??{}},this.chatsError=""}async loadActivity(){const t=encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone),e=await g("GET",`/api/whatsapp/activity?days=30&tz=${t}`);if(!e.ok||!e.data){this.activityError=e.error;return}this.activity=e.data,this.activityError=""}async loadLog(){const t=await g("GET","/api/whatsapp/log?lines=200");if(!t.ok||!t.data){this.logError=t.error;return}this.log=t.data.lines??[],this.logError="",await this.updateComplete;const e=this.querySelector("[data-wa-log]");e&&(e.scrollTop=e.scrollHeight)}toast(t,e={}){this.toastMsg={text:t,...e},clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastMsg=null},e.action?8e3:5e3)}confirm(t){return this.asking?.resolve(!1),new Promise(e=>{this.asking={...t,resolve:e},this.updateComplete.then(()=>requestAnimationFrame(()=>this.querySelector("[data-dialog-default]")?.focus()))})}answer(t){const e=this.asking;this.asking=null,e?.resolve(t)}async checkNow(){if(this.checking)return;this.checking=!0;const t=await g("POST","/api/whatsapp/poll");if(this.checking=!1,t.demo)return this.toast(k);if(!t.ok)return this.toast(`Couldn't check: ${t.error}`,{tone:"error"});this.toast(`Checked. A thread is filed once it has been quiet for ${this.status?.quietMinutes??15} minutes.`),this.refreshLive(),this.loadChats(),this.loadActivity()}async restart(){if(!await this.confirm({title:"Restart the watcher?",body:"It closes WhatsApp Web and opens it again, which takes about a minute. The phone stays linked.",confirm:"Restart",tone:"primary"}))return;this.restarting=!0;const e=await g("POST","/api/whatsapp/restart");if(this.restarting=!1,e.demo)return this.toast(k);if(e.dev)return this.toast("Dev mode doesn't restart the watcher. It runs on the Pro.");if(!e.ok)return this.toast(`Couldn't restart: ${e.error}`,{tone:"error"});this.toast("Restarting the watcher. It's back in about a minute."),setTimeout(()=>void this.loadStatus(),8e3)}togglePairing(){this.pairOpen=!this.pairOpen,clearInterval(this.pairTimer),this.pairOpen&&(this.qrFailed=!1,this.qrAt=Date.now(),this.loadStatus(),this.pairTimer=setInterval(()=>{document.visibilityState==="visible"&&(this.loadStatus(),this.status?.state==="qr"&&(this.qrFailed=!1,this.qrAt=Date.now()))},ut))}async loadShot(){if(!this.shotBusy){this.shotBusy=!0,this.shotError="";try{const t=await fetch("/api/whatsapp/shot.png",{cache:"no-store"}),e=t.headers.get("content-type")||"";if(t.ok&&e.startsWith("image/")){this.shot&&URL.revokeObjectURL(this.shot),this.shot=URL.createObjectURL(await t.blob());return}const s=await t.json().catch(()=>null);if(s?.demo)return this.toast(k);this.shotError=t.status===503?"The watcher isn't running.":t.status===404?"No page to show yet: Chrome isn't running.":s?.error||`No screenshot (${t.status}).`}catch{this.shotError="Couldn't reach Mana."}finally{this.shotBusy=!1}}}async addDraft(){const t=this.composeChat||this.sendable()[0]||"",e=this.composeText.trim();if(this.composeBusy||!t||!e)return;this.composeBusy=!0,this.composeError="";const s=await g("POST","/api/whatsapp/w/drafts",{chat:t,text:e});if(this.composeBusy=!1,s.demo)return this.composing=!1,this.toast(k);if(!s.ok){this.composeError=s.error;return}this.composing=!1,this.composeText="",this.toast(`Draft for ${t} added. It goes out once you approve it.`),this.refreshLive()}async decide(t,e){if(this.deciding.has(t.id)||e==="approve"&&!await this.confirm({title:`Send this to ${t.chat}?`,quote:t.text,confirm:"Approve and send",tone:"primary"}))return;this.deciding=new Set([...this.deciding,t.id]);const s=await z(),a=await g("POST",`/api/whatsapp/w/drafts/${encodeURIComponent(t.id)}/${e}`,{by:s});if(this.deciding=new Set([...this.deciding].filter(r=>r!==t.id)),a.demo)return this.toast(k);if(!a.ok)return this.toast(`Couldn't ${e}: ${a.error}`,{tone:"error"});this.toast(e==="approve"?`Approved. The watcher sends it to ${t.chat}.`:"Rejected. Nothing was sent."),this.refreshLive()}openChat(t){const e=this.chats;if(!e)return;const s=t==null?null:e.groups[t];ct({mode:t==null?"add":"edit",chats:e.groups,version:e.version,index:t??void 0,live:s?this.status?.groups?.[s.name]:void 0,memory:s?e.memory[s.name]:void 0,onSaved:(a,r)=>{this.chats={...e,...this.chats,groups:a,version:r,missing:!1,problem:null}},onToast:a=>this.toast(a),onClosed:(a,r)=>{if(!a)return;const n=t==null?`Watching ${r}. Its first read notes what's there; only newer messages count.`:"Saved. The watcher reads it on its next check.";this.toast(n,{action:{label:"Check now",run:()=>void this.checkNow()}}),this.loadChats()}})}sendable(){const t=[...(this.chats?.groups??[]).map(e=>e.name),...this.chats?.sendTo??this.status?.sendTo??[]];return[...new Set(t.filter(Boolean))]}renderStatus(){const t=this.status,e=X(t,this.statusError),[s,a]=mt[e.tone],r=this.activity?.totals.today,n=t?.drafts?.pending??this.drafts?.filter(u=>u.status==="pending").length??0,o=t?.lastError&&Date.now()-C(t.lastError.at)<30*6e4?t.lastError:null,h=[t?.lastPoll?`Last check ${T(t.lastPoll)}`:"",t?.state==="linked"&&N(t.nextPoll)?`next ${N(t.nextPoll)}`:"",r?`Usage today ${y(r.costUsd)} (API value, on your plan)`:""].filter(Boolean);return i`<div class="rounded-xl bg-hover p-4 space-y-3">
      <div class="flex items-start gap-3">
        <div class="min-w-0 space-y-1">
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span class="${A} ${s}" role="status"><span class="w-1.5 h-1.5 rounded-full ${a}"></span>${e.label}</span>
            ${t&&!this.statusError?i`<span class="text-sm text-muted">${ft(t.since)}</span>`:l}
            ${t?.triaging?i`<span class="text-sm text-muted">· filing a thread now</span>`:l}
          </div>
          ${h.length?i`<p class="flex flex-wrap gap-x-1.5 text-sm text-muted tabular-nums">${h.map((u,B)=>i`${B?i`<span aria-hidden="true">·</span>`:l}<span title=${u.startsWith("Usage")?P:l}>${u}</span>`)}</p>`:l}
          ${n?i`<button type="button" class="text-sm font-medium text-accent hover:underline underline-offset-2"
              @click=${()=>this.querySelector("#wa-drafts")?.scrollIntoView({behavior:"smooth",block:"start"})}>${n} ${n===1?"draft waits":"drafts wait"} for your approval</button>`:l}
          ${this.statusError&&!this.statusError.includes("isn't")?i`<p class="text-sm ${m}">${this.statusError}</p>`:l}
          ${t?.groupsProblem?i`<p class="text-sm ${m}">Chats with mistakes are skipped: ${t.groupsProblem}</p>`:l}
          ${o?i`<p class="text-sm ${m}">${T(o.at)}: ${o.step}: ${o.message}</p>`:l}
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" class=${E} ?disabled=${this.checking} @click=${()=>void this.checkNow()}>${this.checking?"Checking…":"Check now"}</button>
        <button type="button" class=${x} ?disabled=${this.restarting} @click=${()=>void this.restart()}>${this.restarting?"Restarting…":"Restart watcher"}</button>
        <button type="button" class=${x} aria-expanded=${this.pairOpen} @click=${()=>this.togglePairing()}>${this.pairOpen?"Hide pairing":"Pairing"}</button>
      </div>
      ${this.pairOpen?this.renderPairing():l}
    </div>`}renderPairing(){const t=this.status;let e;return this.statusError?e=i`<p class="text-sm text-muted">${this.statusError} Start it on the Pro, then the code shows here.</p>`:t?.state==="qr"?e=this.qrFailed?i`<p class="text-sm text-muted">The code is changing. A new one shows in a few seconds.</p>`:i`<img src=${`/api/whatsapp/qr.png?t=${this.qrAt}`} alt="WhatsApp pairing code" width="264" height="264"
            class="block w-full max-w-[16.5rem] aspect-square rounded-lg bg-white p-2" @error=${()=>{this.qrFailed=!0}} />
          <p class="text-sm text-muted">Scan it from WhatsApp: Settings, Linked devices, Link a device.</p>`:t?.state==="linked"?e=i`<p class="text-sm text-muted">Linked. There is nothing to scan.</p>`:e=i`<p class="text-sm text-muted">WhatsApp Web is still loading. The code shows here when it's ready.</p>`,i`<div class="pt-1 space-y-3">
      ${e}
      <div class="space-y-2">
        <button type="button" class=${x} ?disabled=${this.shotBusy} @click=${()=>void this.loadShot()}>
          ${this.shotBusy?"Taking a screenshot…":this.shot?"New screenshot":"Show the page"}
        </button>
        ${this.shotError?i`<p class="text-sm ${m}">${this.shotError}</p>`:l}
        ${this.shot?i`<img src=${this.shot} alt="What WhatsApp Web shows on the Pro" class="block w-full rounded-lg ring-1 ring-line" />`:l}
      </div>
    </div>`}renderDrafts(){if(this.draftsMissing)return l;const t=this.drafts??[],e=t.filter(a=>a.status==="pending"),s=t.filter(a=>a.status!=="pending").slice(0,20);return i`<section id="wa-drafts" class="space-y-2 scroll-mt-4" aria-labelledby="wa-drafts-h">
      <div class="flex items-center justify-between gap-3 min-h-8">
        <h3 id="wa-drafts-h" class="text-sm font-semibold text-ink">Drafts to approve</h3>
        ${this.composing?l:i`<button type="button" class=${E} @click=${()=>{this.composing=!0,this.composeError="",this.composeChat||=this.sendable()[0]??""}}>
          <sc-icon name="lucide-plus" class="w-4 h-4"></sc-icon>New message</button>`}
      </div>
      ${this.composing?this.renderCompose():l}
      ${this.draftsError&&!this.drafts?i`<p class="text-sm text-muted">${this.draftsError}</p>`:l}
      ${this.drafts&&!e.length&&!this.composing?i`<p class="text-sm text-muted">Nothing waits for you.</p>`:l}
      ${e.length?i`<ul class="[&>li+li]:border-t-[0.5px] [&>li+li]:border-line">${e.map(a=>this.renderPending(a))}</ul>`:l}
      ${s.length?i`
        <button type="button" class="flex items-center gap-1.5 -ml-1 px-1 py-1 rounded text-sm text-muted hover:text-ink" aria-expanded=${this.recentOpen}
          @click=${()=>{this.recentOpen=!this.recentOpen}}>
          <sc-icon name=${this.recentOpen?"lucide-chevron-down":"lucide-chevron-right"} class="w-4 h-4"></sc-icon>${s.length} decided
        </button>
        ${this.recentOpen?i`<ul class="[&>li+li]:border-t-[0.5px] [&>li+li]:border-line">${s.map(a=>this.renderDecided(a))}</ul>`:l}`:l}
    </section>`}renderCompose(){const t=this.sendable(),e=this.composeChat||t[0]||"";return i`<div class="rounded-xl bg-hover p-4 space-y-3">
      ${t.length?i`<label class="block space-y-1.5">
            <span class="text-sm text-ink-2">To</span>
            <select class="${b} pr-8" .value=${e} @change=${s=>{this.composeChat=s.target.value}}>
              ${t.map(s=>i`<option value=${s} ?selected=${s===e}>${s}</option>`)}
            </select>
            <span class="block text-xs text-muted">${M}.</span>
          </label>`:i`<p class="text-sm text-muted">Add a chat under Watched chats first; a message can only go to one of them.</p>`}
      <label class="block space-y-1.5">
        <span class="text-sm text-ink-2">Message</span>
        <textarea rows="4" class="w-full px-3 py-2 rounded-lg bg-surface text-sm text-ink ring-1 ring-line placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink/40 leading-snug"
          placeholder="What it should say" .value=${this.composeText}
          @input=${s=>{this.composeText=s.target.value,this.composeError=""}}></textarea>
      </label>
      ${this.composeError?i`<p class="text-sm ${m}" role="alert">${this.composeError}</p>`:l}
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-sm text-muted">It waits here until you approve it.</span>
        <div class="flex items-center gap-2 ml-auto">
          <button type="button" class=${x} @click=${()=>{this.composing=!1,this.composeError=""}}>Cancel</button>
          <button type="button" class=${S} ?disabled=${this.composeBusy||!e||!this.composeText.trim()} @click=${()=>void this.addDraft()}>
            ${this.composeBusy?"Adding…":"Add draft"}</button>
        </div>
      </div>
    </div>`}renderPending(t){const e=this.deciding.has(t.id),s=[T(t.createdAt),t.from?`from ${t.from}`:"",N(t.expiresAt)?`expires ${N(t.expiresAt)}`:""].filter(Boolean).join(" · ");return i`<li class="py-3">
      <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 min-w-0">
        <span class="min-w-0 text-sm font-medium text-ink [overflow-wrap:anywhere]">${t.chat}</span>
        <span class="min-w-0 text-xs text-muted">${s}</span>
      </div>
      <p class="mt-1 text-sm text-ink whitespace-pre-wrap break-words line-clamp-6">${t.text}</p>
      <div class="mt-2 flex flex-wrap items-center justify-end gap-2">
        <button type="button" class=${x} ?disabled=${e} @click=${()=>void this.decide(t,"reject")}>Reject</button>
        <button type="button" class=${S} ?disabled=${e} @click=${()=>void this.decide(t,"approve")}>Approve</button>
      </div>
    </li>`}renderDecided(t){const e=t.sentAt??t.decidedAt??t.createdAt;return i`<li class="py-2.5">
      <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
        <span class="min-w-0 text-sm text-ink [overflow-wrap:anywhere]">${t.chat}</span>
        <span class="${A} ${gt[t.status]??"bg-ink/6 text-ink-2"}">${tt[t.status]??t.status}</span>
        <span class="ml-auto text-xs text-muted">${T(e)}</span>
      </div>
      <p class="mt-0.5 text-sm text-muted line-clamp-2 break-words">${t.text}</p>
      ${t.error?i`<p class="mt-0.5 text-sm ${m}">${t.error}</p>`:l}
    </li>`}renderChats(){const t=this.chats;return i`<section class="space-y-2" aria-labelledby="wa-chats-h">
      <div class="flex items-center justify-between gap-3 min-h-8">
        <h3 id="wa-chats-h" class="text-sm font-semibold text-ink">Watched chats</h3>
        <button type="button" class=${E} ?disabled=${!t} @click=${()=>this.openChat(null)}>
          <sc-icon name="lucide-plus" class="w-4 h-4"></sc-icon>Add chat</button>
      </div>
      ${this.chatsError?i`<p class="text-sm ${m}">${this.chatsError}</p>`:l}
      ${t?.problem?i`<p class="text-sm ${m}">${t.problem}. Saving from here replaces it and keeps the old file as groups.json.bak.</p>`:l}
      ${t?t.groups.length?i`<ul class="[&>li+li]:border-t-[0.5px] [&>li+li]:border-line">${t.groups.map((e,s)=>this.renderChat(e,s))}</ul>`:i`<p class="text-sm text-muted">No chats watched yet.</p>`:this.chatsError?l:i`<div class="h-14 rounded-lg bg-hover animate-pulse motion-reduce:animate-none" aria-label="Loading the chats"></div>`}
    </section>`}renderChat(t,e){const s=this.status?.groups?.[t.name],a=this.chats?.memory[t.name],r=s?.lastRead??a?.lastRead??null,n=G(s?.result),o=s?.waiting??a?.waiting??0,h=t.sheetEnabled===!1?null:V(t),u=t.transcribe?.enabled?t.transcribe.postBack:void 0,B=()=>this.openChat(e),H=[r?`Read ${T(r)}`:"Not read yet",o?`${o} waiting`:"",a?.seen?`${a.seen} seen`:"",t.language??""].filter(Boolean);return i`<li><div class="group -mx-2 px-2 py-2.5 rounded-lg cursor-pointer hover:bg-hover" @click=${B}>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
        <button type="button" class="min-w-0 text-left text-sm font-medium text-ink [overflow-wrap:anywhere] rounded group-hover:underline underline-offset-2"
          aria-label=${`Edit ${t.name}`}>${t.name}</button>
        ${t.project?i`<span class="${A} bg-ink/6 text-ink-2">${t.project}</span>`:l}
        ${t.transcribe?.enabled?i`<span class="${A} bg-accent/10 text-accent" title="Voice notes become text">
          <sc-icon name="lucide-mic" class="w-3 h-3"></sc-icon>${u==="summary"?"Posts a summary":u==="transcript"?"Posts the text":"Transcribes"}</span>`:l}
        ${t.sheetEnabled===!1?i`<span class="${A} bg-ink/6 text-ink-2">No sheet</span>`:l}
      </div>
      <div class="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
        ${n?i`<span class="font-medium ${m}">${n}</span><span aria-hidden="true">·</span>`:l}
        ${s?.failing?i`<span class="font-medium ${m}">Triage failing</span><span aria-hidden="true">·</span>`:l}
        <span>${H.join(" · ")}</span>
        ${h?i`<span aria-hidden="true">·</span><a href=${h} target="_blank" rel="noopener" class="inline-flex items-center gap-0.5 hover:text-ink hover:underline underline-offset-2"
          @click=${D=>{D.stopPropagation(),this.demoLink(D)}} @keydown=${D=>D.stopPropagation()}>Sheet<sc-icon name="lucide-arrow-up-right" class="w-3 h-3"></sc-icon></a>`:l}
      </div>
    </div></li>`}renderActivity(){const t=this.activity,e=t?.totals,s=t?.runs??[],a=s.slice(0,this.runsShown),r=[];for(const n of a){const o=r[r.length-1];o&&o[0]===n.day?o[1].push(n):r.push([n.day,[n]])}return i`<section class="space-y-2" aria-labelledby="wa-activity-h">
      <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 min-h-8">
        <h3 id="wa-activity-h" class="text-sm font-semibold text-ink">Activity</h3>
        ${e?i`<p class="text-sm text-muted tabular-nums" title=${P}>Usage today ${y(e.today.costUsd)} · 7 days ${y(e.week.costUsd)} · 30 days ${y(e.month.costUsd)}</p>`:l}
      </div>
      ${e?i`<p class="text-xs text-muted">${P}</p>`:l}
      ${this.activityError?i`<p class="text-sm ${m}">${this.activityError}</p>`:l}
      ${t&&!s.length?i`<p class="text-sm text-muted">Nothing filed in the last 30 days.</p>`:l}
      ${r.map(([n,o])=>i`<div class="pt-2">
        <h4 class="text-xs font-medium text-muted">${Q(n,t?.today??n)}</h4>
        <ul class="[&>li+li]:border-t-[0.5px] [&>li+li]:border-line">${o.map(h=>this.renderRun(h))}</ul>
      </div>`)}
      ${s.length>a.length?i`<button type="button" class="${x} -ml-3" @click=${()=>{this.runsShown+=q}}>
        Show ${Math.min(q,s.length-a.length)} more</button>`:l}
    </section>`}renderRun(t){const e=`${t.group}|${t.at}`,s=this.openSkips.has(e),a=()=>{const n=new Set(this.openSkips);n.has(e)?n.delete(e):n.add(e),this.openSkips=n},r=t.skips.length===1?t.skips[0]:null;return i`<li class="py-2.5">
      <div class="flex items-baseline gap-2 min-w-0 text-sm">
        <span class="w-11 shrink-0 tabular-nums text-muted">${L(t.at)}</span>
        <span class="min-w-0 font-medium text-ink [overflow-wrap:anywhere]">${t.group}</span>
        <span class="ml-auto shrink-0 text-xs tabular-nums text-muted" title=${`Usage ${y(t.costUsd)}. ${P}`}>${y(t.costUsd)}</span>
      </div>
      <div class="pl-[3.25rem] space-y-0.5">
        ${t.rows.map(n=>{const o=`${n.no!=null?`No ${n.no}`:n.row!=null?`Row ${n.row}`:"Row"} · ${n.problem}`;return i`<p class="text-sm text-ink break-words">${n.url?i`<a href=${n.url} target="_blank" rel="noopener" class="hover:underline underline-offset-2" @click=${this.demoLink}>${o}<sc-icon name="lucide-arrow-up-right" class="inline-block w-3 h-3 ml-0.5 text-muted align-[-1px]"></sc-icon></a>`:o}</p>`})}
        ${!t.rows.length&&!t.skips.length?i`<p class="text-sm text-muted">Nothing to file.</p>`:l}
        ${r?i`<p class="text-xs text-muted break-words">1 skipped: ${r.reason||"no reason given"}</p>`:l}
        ${t.skips.length>1?i`
          <button type="button" class="flex items-center gap-1 text-xs text-muted hover:text-ink" aria-expanded=${s} @click=${a}>
            <sc-icon name=${s?"lucide-chevron-down":"lucide-chevron-right"} class="w-3 h-3"></sc-icon>${t.skips.length} skipped</button>
          ${s?t.skips.map(n=>i`<p class="pl-4 text-xs text-muted break-words">${n.who?`${n.who}: `:""}${n.reason}</p>`):l}`:l}
      </div>
    </li>`}renderLog(){return i`<section class="space-y-2" aria-labelledby="wa-log-h">
      <div class="flex items-center justify-between gap-3 min-h-8">
        <h3 id="wa-log-h" class="text-sm font-semibold text-ink">
          <button type="button" class="flex items-center gap-1.5 -ml-1 px-1 py-1 rounded hover:bg-hover" aria-expanded=${this.logOpen}
            @click=${()=>{this.logOpen=!this.logOpen,this.logOpen&&!this.log&&this.loadLog()}}>
            <sc-icon name=${this.logOpen?"lucide-chevron-down":"lucide-chevron-right"} class="w-4 h-4 text-muted"></sc-icon>Log
          </button>
        </h3>
        ${this.logOpen?i`<button type="button" class=${x} @click=${()=>void this.loadLog()}>Refresh</button>`:l}
      </div>
      ${this.logOpen?i`
        ${this.logError?i`<p class="text-sm ${m}">${this.logError}</p>`:l}
        ${this.log&&!this.log.length?i`<p class="text-sm text-muted">The log is empty.</p>`:l}
        ${this.log?.length?i`<pre data-wa-log class="max-h-80 overflow-y-auto [scrollbar-gutter:stable] rounded-lg bg-hover p-3 text-[11px] leading-relaxed font-mono text-ink-2 whitespace-pre-wrap break-all">${this.log.join(`
`)}</pre>`:l}`:l}
    </section>`}renderToast(){const t=this.toastMsg;return t?i`<div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 w-max max-w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2 rounded-xl ${t.tone==="error"?"bg-red-600":"bg-ink"} text-surface text-sm shadow-lg" role="status">
      <span class="min-w-0">${t.text}</span>
      ${t.action?i`<button type="button" class="shrink-0 font-semibold hover:underline" @click=${()=>{const e=t.action.run;this.toastMsg=null,e()}}>${t.action.label}</button>`:l}
    </div>`:l}renderAsk(){const t=this.asking;return t?i`<sc-dialog open label=${t.title} @sc-hide=${()=>this.answer(!1)}
      @keydown=${e=>{e.key==="Escape"&&(e.preventDefault(),this.answer(!1))}}>
      ${t.body?i`<p class="text-sm text-ink leading-relaxed">${t.body}</p>`:l}
      ${t.quote?i`<p class="text-sm text-ink whitespace-pre-wrap break-words rounded-lg bg-hover p-3 max-h-64 overflow-y-auto">${t.quote}</p>`:l}
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${E} @click=${()=>this.answer(!1)}>Cancel</button>
        <button type="button" data-dialog-default class=${t.tone==="danger"?Z:S} @click=${()=>this.answer(!0)}>${t.confirm}</button>
      </div>
    </sc-dialog>`:l}renderAbout(){return this.aboutOpen?i`<sc-dialog open label="About WhatsApp" @sc-hide=${()=>{this.aboutOpen=!1}}
      @keydown=${t=>{t.key==="Escape"&&(t.preventDefault(),this.aboutOpen=!1)}}>
      <div class="space-y-3 text-sm text-ink leading-relaxed">
        <p>The Pro is linked to your WhatsApp as a device and reads the chats under Watched chats. When a chat has been quiet for 15 minutes, Claude sorts its new messages: each issue becomes a row in that chat's sheet, and Telegram tells you which.</p>
        <p>A chat is found by its title in WhatsApp's chat list, exactly: a group's name, a contact's name, or an unsaved number the way WhatsApp spaces it. Changes apply at the next check, every 90 seconds, or now with Check now.</p>
        <p>Nothing goes to WhatsApp unless you approve it, here or in Telegram.</p>
      </div>
    </sc-dialog>`:l}render(){return i`<div class="relative flex flex-col flex-1 min-h-0">
      <div class="flex-1 min-h-0 overflow-y-auto [scrollbar-gutter:stable]">
        <div class="mx-auto w-full max-w-[52rem] px-4 sm:px-6 pt-4 sm:pt-5 pb-16 space-y-8">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-3">
              <h2 class="text-lg font-semibold text-ink">WhatsApp</h2>
              <button type="button" class="shrink-0 -mr-1.5 w-8 h-8 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-hover" aria-label="About WhatsApp"
                @click=${()=>{this.aboutOpen=!0}}><sc-icon name="lucide-info" class="w-4 h-4"></sc-icon></button>
            </div>
            ${this.ready?this.renderStatus():i`<div class="h-36 rounded-xl bg-hover animate-pulse motion-reduce:animate-none" role="status" aria-label="Asking the watcher"></div>`}
          </div>
          ${this.ready?i`${this.renderDrafts()}${this.renderChats()}${this.renderActivity()}${this.renderLog()}`:l}
        </div>
      </div>
      ${this.renderToast()}
      ${this.renderAsk()}
      ${this.renderAbout()}
    </div>`}};p([c()],d.prototype,"status",2);p([c()],d.prototype,"statusError",2);p([c()],d.prototype,"chats",2);p([c()],d.prototype,"chatsError",2);p([c()],d.prototype,"activity",2);p([c()],d.prototype,"activityError",2);p([c()],d.prototype,"drafts",2);p([c()],d.prototype,"draftsError",2);p([c()],d.prototype,"draftsMissing",2);p([c()],d.prototype,"log",2);p([c()],d.prototype,"logOpen",2);p([c()],d.prototype,"logError",2);p([c()],d.prototype,"pairOpen",2);p([c()],d.prototype,"qrAt",2);p([c()],d.prototype,"qrFailed",2);p([c()],d.prototype,"shot",2);p([c()],d.prototype,"shotError",2);p([c()],d.prototype,"shotBusy",2);p([c()],d.prototype,"checking",2);p([c()],d.prototype,"restarting",2);p([c()],d.prototype,"composing",2);p([c()],d.prototype,"composeChat",2);p([c()],d.prototype,"composeText",2);p([c()],d.prototype,"composeBusy",2);p([c()],d.prototype,"composeError",2);p([c()],d.prototype,"recentOpen",2);p([c()],d.prototype,"deciding",2);p([c()],d.prototype,"runsShown",2);p([c()],d.prototype,"openSkips",2);p([c()],d.prototype,"aboutOpen",2);p([c()],d.prototype,"toastMsg",2);p([c()],d.prototype,"asking",2);p([c()],d.prototype,"ready",2);d=p([I("whatsapp-section")],d);export{d as WhatsappSection};
