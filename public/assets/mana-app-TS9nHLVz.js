const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/site-CNfW0BeJ.js","assets/index-Dpdjdjv3.js","assets/index-DWJQDHJ1.css","assets/notes-media-BXtz-78q.js","assets/tailwind-element-CAjgIkNU.js","assets/circle-section-DM5k7-pd.js","assets/query-C-S87uso.js","assets/mana-store-m_L1_OQG.js","assets/circle-section-kB_yF8na.css","assets/been-to-section-Bvxdn93E.js","assets/been-to-countries-DBhfeZXM.js","assets/sc-tooltip-ZUbXj9LC.js","assets/learn-practice-CauJ87gx.js","assets/ai-providers-BhRi5Oqf.js","assets/models-DVJ2j3g7.js","assets/weekly-progress-9yFSwAQi.js","assets/note-copies-EyalD40B.js","assets/been-to-section-Demh_FsV.css","assets/quran-section-BNLkZkAi.js","assets/types-CwlR-D2O.js","assets/bookmark-history-BhwxSDx-.js","assets/quran-section-B60sVVdY.css","assets/books-section-Dmoa2VKq.js","assets/books-section-BJkNZzNu.css","assets/lapbook-section-20HGmgqI.js","assets/lapbook-section-7RvfxNwQ.css","assets/whatsapp-section-BxLAL8CM.js","assets/composer-U9xY15Ds.js","assets/composer-CZrZaaD5.css","assets/whatsapp-model-DWHUtp0F.js","assets/live-4zxVFwxT.js","assets/whatsapp-section-B-td42NQ.css"])))=>i.map(i=>d[i]);
import{e as bn,i as vn,A as d,t as na,E as oa,D as at,b as r,d as T,n as v,o as tt,_ as It,a as Fe,c as je,h as Si,L as Ti,w as We,p as Ga}from"./index-Dpdjdjv3.js";import{p as Gl,M as _d,u as Ge,v as Oi,h as In}from"./sc-tooltip-ZUbXj9LC.js";import{r as h,T as D}from"./tailwind-element-CAjgIkNU.js";import{e as te,E as Ld,m,a as ns,c as Bt,P as Vl,b as aa,p as Ie,d as yn,f as Ft,g as ra}from"./mana-store-m_L1_OQG.js";import{S as Je}from"./site-CNfW0BeJ.js";import{d as Yl,a as Rd,o as ms,n as Nd}from"./learn-practice-CauJ87gx.js";import{r as qi,o as Bd,a as la,w as Fd,s as jd}from"./ai-providers-BhRi5Oqf.js";import{e as Q}from"./query-C-S87uso.js";import{f as Va,e as Ud,b as Hd,a as qd,d as zd}from"./models-DVJ2j3g7.js";import"./circle-section-DM5k7-pd.js";import{a as zs,m as Kd}from"./weekly-progress-9yFSwAQi.js";import{n as Z}from"./note-copies-EyalD40B.js";/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ca=bn(class extends vn{constructor(){super(...arguments),this.key=d}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(Gl(t),this.key=e),i}});class Wd{constructor(e,i){this.onKeydown=s=>{const n=s.key;if(n!=="ArrowDown"&&n!=="ArrowUp"&&n!==" "&&n!=="Enter")return;const o=s.target;if(o&&(o.tagName==="INPUT"||o.tagName==="TEXTAREA"||o.isContentEditable))return;const a=this.opts.keyAttr??"data-row-key",l=this.opts.scope?.()??document,c=Array.from(l.querySelectorAll(`[${a}]`));if(!c.length)return;const u=this.opts.getKey();if(n===" "||n==="Enter"){if(!u)return;const b=n===" "?this.opts.onToggle:this.opts.onEnter;if(!b)return;s.preventDefault(),b(u);return}const p=c.map(b=>b.getAttribute(a)).filter(b=>!!b),g=u?p.indexOf(u):-1,f=n==="ArrowDown"?g<0?0:Math.min(g+1,p.length-1):g<=0?0:g-1;if(p[f]&&p[f]!==u){s.preventDefault(),this.opts.setKey(p[f]);const b=p[f];queueMicrotask(()=>{(this.opts.scope?.()??document).querySelector(`[${a}="${CSS.escape(b)}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}},this.host=e,this.opts=i,e.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown)}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown)}}function ly(t){}function U(t,e,i){let s=i?i(e.getState()):void 0;return e.subscribe(n=>{if(!i){t.requestUpdate();return}const o=i(n);Object.is(o,s)||(s=o,t.requestUpdate())})}class Ql{constructor(e,i,s){this.host=e,this.store=i,this.selector=s,e.addController(this)}hostConnected(){this.unsubscribe=U(this.host,this.store,this.selector)}hostDisconnected(){this.unsubscribe?.(),this.unsubscribe=void 0}get state(){return this.store.getState()}}const Gd=new Set(["been-to","quran","books","lapbook","goals","canvas","grocery","finance","circle","learn","office","members","publisher","inbox","notify","settings","whatsapp"]),da=t=>Gd.has(t)||!!te(t),Vd=t=>Yd.has(t)||!!te(t)?.ownerOnly,Yd=new Set(["office","members","publisher","inbox","whatsapp"]);function Qd(t,e){return(t==="tools"||da(t))&&(!Vd(t)||e)}const Xl=/^\/notes(?:\/([^/]+))?\/?$/;function Jl(){return typeof location<"u"?location.pathname:"/"}const Zl=t=>t===""||t==="#";function To(t,e=Jl()){const i=t.match(/^#\/notes\/([^/]+)$/)??(Zl(t)?e.match(Xl):null);if(!i?.[1])return null;try{const s=decodeURIComponent(i[1]);return/^[\w.-]+$/.test(s)?`${s}.md`:null}catch{return null}}function cy(t){if(/^#\/(?:tools|app|t)\/visitor-chat(?:\?.*)?$/.test(t))return Xd;const e=t.match(/^#\/(?:tools|app|t)\/whatsapp\?(.*)$/);if(!e)return null;try{const i=new URLSearchParams(e[1]).get("chat")?.trim()??"";return i&&i.length<=200?i:null}catch{return null}}const Xd="@owner";function dy(t){const e=t.match(/^#\/(?:tools|app|t)\/whatsapp\?(.*)$/);if(!e)return!1;try{return new URLSearchParams(e[1]).get("view")==="dashboard"}catch{return!1}}function _i(t,e=Jl()){if(To(t,e)||Zl(t)&&Xl.test(e))return{mode:"canvas",fromTools:!1,standalone:!1};if(t===""||t==="#"||t==="#/")return{mode:"about",fromTools:!1,standalone:!1};if(t==="#/tools")return{mode:"tools",fromTools:!1,standalone:!1};const i=t.match(/^#\/(tools|app|t)\/([\w-]+)(?:\?[^#]*)?$/);if(!i)return null;const s=i[2]==="visitor-chat"?"whatsapp":i[2];return da(s)?{mode:s,fromTools:i[1]!=="app",standalone:i[1]==="t"}:null}function tc(t){return t.type==="view"&&t.panel&&da(t.name)?`#/tools/${t.name}`:null}function fs(t){return t==="tools"?"#/tools":`#/app/${t}`}const Jd=new Set(["quran","canvas","goals","circle","finance","notify","grocery","learn","office","publisher","been-to","members","inbox","settings","books","lapbook"]),Zd=new Set(["canvas","books"]);function ee(t){const e=Ld[t];return e?`/tool-icons/${t}.${e}`:Jd.has(t)?`/tool-icons/${t}.${Zd.has(t)?"svg":"webp"}`:null}let ec;Yl(Intl.DateTimeFormat().resolvedOptions().timeZone);const ic=()=>ec;function th(t){if(!(typeof t!="string"||!t))try{new Intl.DateTimeFormat("en-US",{timeZone:t}),ec=t,Yl(t)}catch{}}function sc(t){const e=t.itemEl.getBoundingClientRect(),i=t.start.clientX-e.left,s=t.start.clientY-e.top,n=t.order.join(`
`);let o=[...t.order];const a=(x,w)=>({key:t.key,order:o,x:x-i,y:w-s,w:e.width,h:e.height}),l=document.body.style.userSelect;document.body.style.userSelect="none";const c=t.mode==="swap"?[...t.items()].map((x,w)=>({i:w,key:t.keyOf(x),r:x.getBoundingClientRect()})):[],u=(x,w)=>{const S=t.scrolled?.()??{x:0,y:0},F=x+S.x,z=w+S.y,K=wt=>F>=wt.left&&F<=wt.right&&z>=wt.top&&z<=wt.bottom,ct=wt=>Math.hypot(F-(wt.left+wt.width/2),z-(wt.top+wt.height/2));let $=c.find(wt=>K(wt.r));if($||($=c.filter(Ke=>Ke.key===t.key||Ke.key&&t.isEmpty?.(Ke.key)).sort((Ke,ps)=>ct(Ke.r)-ct(ps.r))[0]),!$?.key||$.key===t.key)return[...t.order];const M=[...t.order],J=M.indexOf(t.key),ze=M.indexOf($.key);return M[J]=$.key,M[ze]=t.key,M},p=x=>{if(x.pointerId===t.start.pointerId){if(x.preventDefault(),t.elsewhere?.(x.clientX,x.clientY)){o=[...t.order],t.onChange(a(x.clientX,x.clientY));return}if(t.mode==="swap"){o=u(x.clientX,x.clientY),t.onChange(a(x.clientX,x.clientY));return}for(const w of t.items()){const S=t.keyOf(w);if(!S||S===t.key)continue;const F=w.getBoundingClientRect();if(x.clientX<F.left||x.clientX>F.right||x.clientY<F.top||x.clientY>F.bottom)continue;if(t.canSwap&&!t.canSwap(t.key,S))break;const z=o.filter(K=>K!==t.key);z.splice(o.indexOf(S),0,t.key),o=z;break}t.onChange(a(x.clientX,x.clientY))}},g=()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",b),window.removeEventListener("keydown",y),document.body.style.userSelect=l,t.onChange(null)},f=x=>{if(x.pointerId!==t.start.pointerId)return;const w=t.elsewhere?.(x.clientX,x.clientY);if(g(),w){t.onDropElsewhere?.(x.clientX,x.clientY);return}o.join(`
`)!==n&&t.onDrop(o)},b=()=>g(),y=x=>{x.key==="Escape"&&(x.preventDefault(),g())};return window.addEventListener("pointermove",p,{passive:!1}),window.addEventListener("pointerup",f),window.addEventListener("pointercancel",b),window.addEventListener("keydown",y),t.onChange(a(t.start.clientX,t.start.clientY)),g}function nc(t,e){const i=new Map;for(const s of t){const n=e(s);n&&i.set(n,s.getBoundingClientRect())}return s=>{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)for(const n of s){const o=e(n),a=o?i.get(o):void 0;if(!a)continue;const l=n.getBoundingClientRect(),c=a.left-l.left,u=a.top-l.top;Math.abs(c)<1&&Math.abs(u)<1||n.animate([{transform:`translate(${c}px, ${u}px)`},{transform:"none"}],{duration:180,easing:"cubic-bezier(.2, .8, .2, 1)"})}}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ya=(t,e,i)=>{const s=new Map;for(let n=e;n<=i;n++)s.set(t[n],n);return s},$i=bn(class extends vn{constructor(t){if(super(t),t.type!==na.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let s;i===void 0?i=e:e!==void 0&&(s=e);const n=[],o=[];let a=0;for(const l of t)n[a]=s?s(l,a):a,o[a]=i(l,a),a++;return{values:o,keys:n}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,s]){const n=_d(t),{values:o,keys:a}=this.dt(e,i,s);if(!Array.isArray(n))return this.ut=a,o;const l=this.ut??=[],c=[];let u,p,g=0,f=n.length-1,b=0,y=o.length-1;for(;g<=f&&b<=y;)if(n[g]===null)g++;else if(n[f]===null)f--;else if(l[g]===a[b])c[b]=Ge(n[g],o[b]),g++,b++;else if(l[f]===a[y])c[y]=Ge(n[f],o[y]),f--,y--;else if(l[g]===a[y])c[y]=Ge(n[g],o[y]),Oi(t,c[y+1],n[g]),g++,y--;else if(l[f]===a[b])c[b]=Ge(n[f],o[b]),Oi(t,n[g],n[f]),f--,b++;else if(u===void 0&&(u=Ya(a,b,y),p=Ya(l,g,f)),u.has(l[g]))if(u.has(l[f])){const x=p.get(a[b]),w=x!==void 0?n[x]:null;if(w===null){const S=Oi(t,n[g]);Ge(S,o[b]),c[b]=S}else c[b]=Ge(w,o[b]),Oi(t,n[g],w),n[x]=null;b++}else In(n[f]),f--;else In(n[g]),g++;for(;b<=y;){const x=Oi(t,c[y+1]);Ge(x,o[b]),c[b++]=x}for(;g<=f;){const x=n[g++];x!==null&&In(x)}return this.ut=a,Gl(t,c),oa}}),zi=4,eh=5,ft=zi*eh;function Qa(t,e,i=!1){const s=new Set(t),n=(e??[]).map(c=>c&&s.has(c)?c:null),o=new Set(n.filter(Boolean));for(const c of t){if(o.has(c))continue;const u=n.indexOf(null);u>=0?n[u]=c:n.push(c),o.add(c)}const a=n.reduce((c,u,p)=>u?p:c,-1),l=Math.max(1,Math.ceil((a+1)/ft))+(i?1:0);return Array.from({length:l*ft},(c,u)=>n[u]??null)}const On=t=>Math.max(1,Math.ceil(t.length/ft));function ih(t){const e=[];for(let i=0;i*ft<t.length;i++){const s=t.slice(i*ft,(i+1)*ft);s.some(Boolean)&&e.push(...s,...Array(ft-s.length).fill(null))}return e}function sh(t,e,i){const s=[...t];for(;s.length<(i+1)*ft;)s.push(null);const n=s.indexOf(e);let o=-1;for(let a=i*ft;a<(i+1)*ft;a++)if(s[a]===null){o=a;break}return n<0||o<0?t:(s[n]=null,s[o]=e,s)}function Xa(t){const e=ih(t),i=e.reduce((s,n,o)=>n?o:s,-1);return e.slice(0,i+1)}function Ja(t){if(!t)return null;try{const e=JSON.parse(t);return Array.isArray(e)?e.map(i=>typeof i=="string"?i:null):null}catch{return null}}function nh(t,e,i){const s=[...t];return[s[e],s[i]]=[s[i]??null,s[e]??null],s}let gs;function oc(t){gs?.();const{anchor:e}=t,i=document.createElement("div");i.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",i.style.fontFamily=getComputedStyle(e).fontFamily,i.style.width=`${Math.min(232,window.innerWidth-16)}px`,i.style.maxHeight=`${window.innerHeight-16}px`,i.setAttribute("role","menu"),i.setAttribute("aria-label",`Options for ${t.label}`),document.body.appendChild(i);let s=!1,n=!1,o="";const a=(w=!1)=>{n||(n=!0,document.removeEventListener("pointerdown",c,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("scroll",u,!0),window.removeEventListener("resize",p),at(d,i),i.remove(),gs===l&&(gs=void 0),t.onClose(),w&&e.isConnected&&e.focus({preventScroll:!0}))},l=()=>a();gs=l;const c=w=>{!w.composedPath().includes(i)&&!w.composedPath().includes(e)&&a()},u=w=>{(!(w.target instanceof Node)||!i.contains(w.target))&&a()},p=()=>a(),g=()=>i.querySelector("button")?.focus({preventScroll:!0}),f=w=>{if(w.key==="Escape")w.preventDefault(),w.stopPropagation(),a(!0);else if(w.key==="Tab")a(!0);else if(i.contains(document.activeElement)&&["ArrowDown","ArrowUp","Home","End"].includes(w.key)){w.preventDefault();const S=[...i.querySelectorAll("button:not(:disabled)")],F=S.indexOf(document.activeElement),z=w.key==="Home"?0:w.key==="End"?S.length-1:(F+(w.key==="ArrowUp"?-1:1)+S.length)%S.length;S[z]?.focus()}},b=async()=>{if(!s){s=!0,o="",x();try{await t.onToggle(),a(!0)}catch{n||(s=!1,o="Could not update the sidebar. Please try again.",x(),g())}}},y=()=>{const w=e.getBoundingClientRect(),S=i.getBoundingClientRect();if(t.position){i.style.left=`${Math.max(8,Math.min(t.position.x,window.innerWidth-S.width-8))}px`,i.style.top=`${Math.max(8,Math.min(t.position.y,window.innerHeight-S.height-8))}px`;return}const F=w.bottom+6+S.height>window.innerHeight-8?w.top-S.height-6:w.bottom+6;i.style.left=`${Math.max(8,Math.min(w.right-S.width,window.innerWidth-S.width-8))}px`,i.style.top=`${Math.max(8,Math.min(F,window.innerHeight-S.height-8))}px`},x=()=>{at(r`
      ${t.onArrange?r`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        @click=${()=>{t.onArrange?.(),a(!0)}}>Arrange apps</button>`:d}
      ${(t.moves??[]).map(w=>r`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        @click=${()=>{w.run(),a(!0)}}>${w.label}</button>`)}
      <button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        ?disabled=${s} @click=${()=>void b()}>${t.pinned?"Remove from sidebar":"Pin to sidebar"}</button>
      ${o?r`<p role="alert" class="px-3 pt-2 text-sm text-red-600">${o}</p>`:d}
    `,i),y()};return x(),document.addEventListener("pointerdown",c,!0),document.addEventListener("keydown",f,!0),window.addEventListener("scroll",u,!0),window.addEventListener("resize",p),g(),l}const Ks="mana-pin-hover",Co="mana-pin-drop";function ac(t,e,i){if(!t)return!1;const s=t.getBoundingClientRect();return s.width>0&&s.height>0&&e>=s.left&&e<=s.right&&i>=s.top&&i<=s.bottom}const oh=(t,e)=>ac(document.querySelector(".mana-sidebar"),t,e),ah=(t,e)=>ac(document.querySelector("tools-launcher .mana-launcher-scroll"),t,e);function Za(t){document.querySelector("tools-launcher")?.toggleAttribute("data-drop-target",t)}function _n(t,e){window.dispatchEvent(new CustomEvent(t,{detail:e}))}var rh=Object.defineProperty,lh=Object.getOwnPropertyDescriptor,re=(t,e,i,s)=>{for(var n=s>1?void 0:s?lh(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&rh(e,i,n),n};const Eo="mana-open-settings",tr={name:"settings",label:"Settings",icon:"settings",type:"link",placement:"standalone",target:"#/tools/settings",scope:"all",order:1e4},bs="cockpit.tools_grid",Ln=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let jt=class extends D{constructor(){super(...arguments),this.heldUntil=0,this.saving=!1,this.editing=!1,this.error="",this.announcement="",this.live=null,this.query="",this.searchFocused=!1,this.page=0,this.swiping=!1,this.pending=null,this.arrangeForDrag=!1,this.lastSave=Promise.resolve(),this.clickBlockedUntil=0,this.onTypeAnywhere=t=>{if(this.editing||t.metaKey||t.ctrlKey||t.altKey||t.key.length!==1||t.key===" ")return;const e=document.activeElement;e&&e!==document.body&&!this.contains(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||this.offsetParent&&this.searchEl()?.focus()}}visibleTools(){const t=m.getState().tools.filter(e=>this.placeable(e));return t.length?[...t,tr]:t}spots(){const t=this.pending??Ja(m.getState().settings[bs]);return Qa(this.visibleTools().map(e=>e.name),t,this.editing)}keys(t){return t.map((e,i)=>e??`empty:${i}`)}saveSpots(t,e){this.error="";const i=Xa(t);return this.pending=i,this.requestUpdate(),this.lastSave=(async()=>{try{await m.getState().setSetting(bs,JSON.stringify(i)),e&&(this.announcement=`${this.labelOf(e)} moved`)}catch{this.error="Could not save where your apps are. Please try again."}finally{this.pending===i&&(this.pending=null,this.requestUpdate())}})(),this.lastSave}pagesEl(){return this.renderRoot.querySelector(".mana-launcher-pages")}goToPage(t,e=!0){const i=this.pagesEl();i&&i.scrollTo({left:t*i.clientWidth,behavior:e&&!matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"auto"})}onPagesScroll(){const t=this.pagesEl();!t||!t.clientWidth||(this.page=Math.round(t.scrollLeft/t.clientWidth),this.swiping=!0,clearTimeout(this.swipeTimer),this.swipeTimer=setTimeout(()=>{this.swiping=!1},700))}stopArranging(){this.editing=!1,this.arrangeForDrag=!1,this.updateComplete.then(()=>{const t=On(this.spots())-1;this.page>t&&this.goToPage(t,!1)})}labelOf(t){return this.visibleTools().find(i=>i.name===t)?.label||t}slotEls(){return[...this.renderRoot.querySelectorAll("[data-spot]")]}async beginDrag(t,e){this.editing||(this.editing=!0,this.arrangeForDrag=!0,await this.updateComplete);const i=this.slotEls().find(b=>b.dataset.spot===e);if(!i)return;this.dismissMenu?.(),this.stopDrag?.();const s=this.visibleTools().find(b=>b.name===e),n=s?.type==="view"&&!!s.panel;let o=!1;const a=this.pagesEl(),l=a?.scrollLeft??0;let c={x:t.clientX,y:t.clientY,id:t.pointerId},u,p=0;const g=b=>{if(b.pointerId!==c.id||!a)return;c={x:b.clientX,y:b.clientY,id:b.pointerId};const y=a.getBoundingClientRect(),w=b.clientY>=y.top&&b.clientY<=y.bottom&&b.clientX>=y.left-24&&b.clientX<=y.right+24?b.clientX<y.left+44?-1:b.clientX>y.right-44?1:0:0;if(w===p||(p=w,clearTimeout(u),!w))return;const S=()=>{const F=this.page+p;F<0||F>=On(this.spots())||(this.goToPage(F),setTimeout(()=>window.dispatchEvent(new PointerEvent("pointermove",{pointerId:c.id,clientX:c.x,clientY:c.y,bubbles:!0})),420),u=setTimeout(S,900))};u=setTimeout(S,550)};window.addEventListener("pointermove",g);const f=()=>{clearTimeout(u),window.removeEventListener("pointermove",g)};this.stopDrag=sc({start:t,key:e,order:this.keys(this.spots()),itemEl:i,mode:"swap",isEmpty:b=>b.startsWith("empty:"),items:()=>this.slotEls(),keyOf:b=>b.dataset.spot,scrolled:()=>({x:(a?.scrollLeft??0)-l,y:0}),elsewhere:n?(b,y)=>{const x=oh(b,y);return(x||o)&&_n(Ks,x?{name:e,x:b,y}:null),o=x,x}:void 0,onDropElsewhere:(b,y)=>{_n(Co,{name:e,x:b,y}),this.announcement=`${this.labelOf(e)} added to the sidebar`},onChange:b=>{const y=b?.order.join()!==this.live?.order.join()?nc(this.slotEls(),x=>x.dataset.spot):null;this.live=b,b||(f(),this.stopDrag=void 0,this.clickBlockedUntil=Date.now()+400,o&&(o=!1,_n(Ks,null)),this.arrangeForDrag&&Promise.resolve().then(()=>this.lastSave).then(()=>{this.arrangeForDrag&&this.stopArranging()})),y&&this.updateComplete.then(()=>y(this.slotEls()))},onDrop:b=>void this.saveSpots(b.map(y=>y.startsWith("empty:")?null:y),e)})}moveWithKey(t,e){const i=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:t.key==="ArrowUp"?-zi:t.key==="ArrowDown"?zi:0;if(!i)return;t.preventDefault();const s=this.spots(),n=s.indexOf(e),o=n+i;n<0||o<0||o>=s.length||this.saveSpots(nh(s,n,o),e).then(async()=>{await this.updateComplete,this.renderRoot.querySelector(`a[data-tool-name="${e}"]`)?.focus(),this.goToPage(Math.floor(o/ft))})}searchHits(){const t=Ln(this.query.trim());return t?this.visibleTools().map(i=>{const s=Ln(i.label||i.name),n=s.startsWith(t)?0:s.split(/[\s-]+/).some(o=>o.startsWith(t))?1:s.includes(t)||Ln(i.name).includes(t)?2:-1;return{t:i,at:n}}).filter(i=>i.at>=0).sort((i,s)=>i.at-s.at).map(i=>i.t):[]}searchEl(){return this.renderRoot.querySelector(".mana-launcher-search input")}onSearchKey(t){if(t.key==="Escape"){t.preventDefault(),this.query="",this.searchEl()?.blur();return}if(t.key==="Enter"){const e=this.searchHits()[0];if(!e)return;t.preventDefault(),this.renderRoot.querySelector(`a[data-tool-name="${e.name}"]`)?.click()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onTypeAnywhere),m.getState().loadTools(),this.unsub=U(this,m,t=>[t.tools,t.settings[bs]])}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onTypeAnywhere),clearTimeout(this.swipeTimer),this.unsub?.(),this.cancelPress?.(),this.stopDrag?.(),this.dismissMenu?.()}placeable(t){return t.type!=="view"||!!t.panel}async toggle(t){if(this.saving)return;this.saving=!0,this.error="";const e=t.placement==="cockpit"?"standalone":"cockpit";try{await m.getState().setToolPlacement(t.name,e)}finally{this.saving=!1,await this.updateComplete}}showMenu(t,e){this.dismissMenu?.(),this.dismissMenu=oc({label:t.label||t.name,pinned:t.placement==="cockpit",anchor:e.currentTarget,position:e instanceof MouseEvent&&e.type==="contextmenu"&&(e.clientX||e.clientY)?{x:e.clientX,y:e.clientY}:void 0,onToggle:()=>this.toggle(t),onArrange:()=>{this.editing=!0},moves:this.screenMoves(t.name),onClose:()=>{this.dismissMenu=void 0}})}screenMoves(t){const e=this.spots(),i=Math.floor(e.indexOf(t)/ft),s=On(Qa(this.visibleTools().map(a=>a.name),this.pending??Ja(m.getState().settings[bs]))),n=a=>()=>{const l=sh(e,t,a);if(l===e){this.error=`Screen ${a+1} is full.`;return}this.saveSpots(l,t).then(()=>this.updateComplete).then(()=>this.goToPage(Math.floor(Xa(l).indexOf(t)/ft)))};return[...Array.from({length:s},(a,l)=>l).filter(a=>a!==i).map(a=>({label:`Move to screen ${a+1}`,run:n(a)})),{label:"Move to a new screen",run:n(s)}]}onIconPress(t,e){if(this.saving||t.button!==0||this.query.trim())return;if(this.cancelPress?.(),this.editing){t.preventDefault(),this.beginDrag(t,e);return}const i=()=>{clearTimeout(n),window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i),this.cancelPress=void 0},s=o=>{o.pointerId!==t.pointerId||Math.hypot(o.clientX-t.clientX,o.clientY-t.clientY)<=8||(i(),t.pointerType==="mouse"&&this.beginDrag(t,e))},n=setTimeout(()=>{i(),this.editing=!0,this.heldUntil=Date.now()+1e3,this.announcement="Arrange apps. Drag an icon anywhere, or to the edge of the screen for the next screen. Choose Done when finished.",this.beginDrag(t,e)},450);this.cancelPress=i,window.addEventListener("pointermove",s),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i)}render(){const t=new Map(this.visibleTools().map(l=>[l.name,l])),e=this.live?.order??this.keys(this.spots()),i=this.live?t.get(this.live.key):void 0,s=!this.editing&&!!this.query.trim(),n=s?this.searchHits():[],o=Math.max(1,Math.ceil(e.length/ft)),a=Math.min(this.page,o-1);return r`
      <div class="mana-launcher-scroll ${this.swiping||this.live||this.editing?"is-swiping":""}">
        <div class="mana-launcher-content">
          <h2 class="sr-only">Tools</h2>
          ${this.editing?r`
          <div class="mana-launcher-heading">
            <button type="button" class="mana-launcher-edit" aria-pressed=${this.editing}
              ?disabled=${this.saving} @click=${()=>{this.cancelPress?.(),this.dismissMenu?.(),this.stopArranging()}}>
              Done
            </button>
          </div>
          `:d}
          ${this.error?r`<p role="alert" class="mana-launcher-error">${this.error}</p>`:d}
          <span role="status" aria-live="polite" class="sr-only">${this.announcement}</span>
          ${this.searchField()}
          ${s?r`
          <div class="mana-launcher-results">
            <div class="mana-launcher-grid is-results" style=${`--launcher-columns: ${zi}`}>
              ${$i(n,l=>l.name,l=>r`<div class="mana-launcher-tile">${this.tile(l)}</div>`)}
            </div>
            ${n.length?d:r`<p class="mana-launcher-none">No apps</p>`}
          </div>
          `:r`
          <div class="mana-launcher-pages ${this.editing?"is-editing":""}" data-tools-grid @scroll=${()=>this.onPagesScroll()}
            aria-busy=${this.saving}>
            ${Array.from({length:o},(l,c)=>r`
            <section class="mana-launcher-page" aria-label=${`Screen ${c+1} of ${o}`}>
              <div class="mana-launcher-grid ${this.editing?"is-editing":""} ${this.live?"is-dragging":""}" style=${`--launcher-columns: ${zi}`}>
                ${$i(e.slice(c*ft,(c+1)*ft),u=>u,u=>{const p=t.get(u);return r`<div class="mana-launcher-tile ${p?"":"is-empty"} ${this.live?.key===u?"is-gap":""}" data-spot=${u}>${p?this.tile(p):d}</div>`})}
              </div>
            </section>`)}
          </div>
          ${o>1?r`
          <div class="mana-launcher-dots" aria-label="Screens">
            ${Array.from({length:o},(l,c)=>r`<button type="button" class="mana-launcher-dot" aria-label=${`Screen ${c+1}`}
              aria-current=${c===a?"true":"false"} @click=${()=>this.goToPage(c)}></button>`)}
          </div>`:d}
          `}
          ${i?r`<div class="mana-launcher-lifted" aria-hidden="true"
            style=${`left:${this.live.x}px;top:${this.live.y}px;width:${this.live.w}px;height:${this.live.h}px`}>${this.tile(i,!0)}</div>`:d}
        </div>
      </div>
    `}searchField(){return r`
      <div class="mana-launcher-search ${this.editing?"is-hidden":""} ${this.searchFocused||this.query?"is-open":""}" role="search" ?inert=${this.editing}
        @click=${()=>this.searchEl()?.focus()}>
        <sc-icon name="lucide-search" aria-hidden="true"></sc-icon>
        <input type="search" placeholder="Search" aria-label="Search apps" autocomplete="off" spellcheck="false" enterkeyhint="go"
          .value=${this.query} @input=${t=>{this.query=t.target.value}}
          @focus=${()=>{this.searchFocused=!0}} @blur=${()=>{this.searchFocused=!1}}
          @keydown=${t=>this.onSearchKey(t)} />
        ${this.query?r`<button type="button" class="mana-launcher-search-clear" aria-label="Clear search"
          @click=${()=>{this.query="",this.searchEl()?.focus()}}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>`:d}
      </div>`}tile(t,e=!1){const i=tc(t),s=t.label||t.name,n=ee(t.name),o={settings:"slate",notify:"red",goals:"orange",circle:"indigo",finance:"green","been-to":"teal",quran:"green",grocery:"blue",members:"pink",learn:"violet",office:"slate",publisher:"teal",...Object.fromEntries(ns.filter(c=>c.tile).map(c=>[c.key,c.tile]))},a=n?r`<span class="mana-launcher-icon is-art" @pointerdown=${c=>this.onIconPress(c,t.name)}><img src=${n} alt="" draggable="false" /></span>`:r`<span class="mana-launcher-icon" data-colour=${o[t.name]||"blue"} @pointerdown=${c=>this.onIconPress(c,t.name)}><sc-icon name="lucide-${t.icon||"layout-grid"}"></sc-icon></span>`,l=r`<span class="mana-launcher-label">${s}
      ${i?d:r`<sc-icon name="lucide-external-link" class="w-3 h-3 align-middle"></sc-icon>`}</span>`;return e?r`<span class="mana-launcher-app">${a}${l}</span>`:t===tr?r`
        <a href="#/tools/settings" class="mana-launcher-app" aria-label=${this.editing?`Move ${s}`:s} draggable="false" data-tool-name=${t.name}
          @keydown=${c=>{this.editing&&this.moveWithKey(c,t.name)}}
          @contextmenu=${c=>{c.preventDefault(),this.cancelPress?.()}}
          @click=${c=>{c.preventDefault(),!this.editing&&Date.now()>=this.clickBlockedUntil&&window.dispatchEvent(new CustomEvent(Eo,{detail:{fromTools:!0}}))}}>
          ${a}<span class="mana-launcher-label">${s}</span>
        </a>`:r`
        <a href=${i||t.target} target=${i?d:"_blank"} rel=${i?d:"noopener"}
          class="mana-launcher-app" aria-label=${this.editing?`Move ${s}`:s} draggable="false" data-tool-name=${t.name}
          aria-description=${this.editing?"Drag the icon anywhere, or use the arrow keys.":"Drag or press and hold to arrange apps. Right-click for sidebar options."}
          @keydown=${c=>{this.editing&&this.moveWithKey(c,t.name)}}
          @contextmenu=${c=>{c.preventDefault(),this.cancelPress?.(),Date.now()>this.heldUntil&&this.showMenu(t,c)}}
          @click=${c=>{(this.editing||Date.now()<this.clickBlockedUntil)&&c.preventDefault()}}>
          ${a}${l}
        </a>`}};re([h()],jt.prototype,"saving",2);re([h()],jt.prototype,"editing",2);re([h()],jt.prototype,"error",2);re([h()],jt.prototype,"announcement",2);re([h()],jt.prototype,"live",2);re([h()],jt.prototype,"query",2);re([h()],jt.prototype,"searchFocused",2);re([h()],jt.prototype,"page",2);re([h()],jt.prototype,"swiping",2);jt=re([T("tools-launcher")],jt);const er=16e3,ch=.001,rc=3e4,dh=1600;class hh{constructor(){this.voicedMs=0,this.quietMs=0,this.done=!1}feed(e,i){return this.done?!1:(e>=(this.voicedMs?.01:.018)?(this.voicedMs+=i,this.quietMs=0):(this.quietMs+=i,this.voicedMs<300&&this.quietMs>=300&&(this.voicedMs=0)),this.voicedMs>=300&&this.quietMs>=dh?this.done=!0:!1)}}const Ws="Meta+D",Gs="companion.dictate_shortcut",Do="Meta+J",Mo="companion.open_shortcut";function uh(t,e,i){if(e===i)return t;const s=e/i,n=new Float32Array(Math.floor(t.length/s));for(let o=0;o<n.length;o++)if(e>i){const a=Math.floor(o*s),l=Math.min(t.length,Math.floor((o+1)*s));let c=0;for(let u=a;u<l;u++)c+=t[u];n[o]=l>a?c/(l-a):0}else{const a=o*s,l=Math.floor(a),c=Math.min(l+1,t.length-1);n[o]=t[l]+(t[c]-t[l])*(a-l)}return n}function ph(t){let e=0;for(let i=0;i<t.length;i++)e+=t[i];e/=t.length||1;for(let i=0;i<t.length;i++)if(Math.abs(t[i]-e)>=ch)return!1;return!0}function lc(t){return/\(virtual\)|zoomaudiodevice|teams audio/i.test(t)}function mh(t){const e=t.filter(i=>i.kind==="audioinput"&&i.deviceId!=="default"&&i.deviceId!=="communications"&&i.label&&!lc(i.label));return(e.find(i=>/built-in/i.test(i.label))??e[0])?.deviceId??null}function cc(t){return`I heard only silence from ${t?`“${t}”`:"the mic"}. Is it muted, or the wrong mic?`}function ir(t,e){const i=new ArrayBuffer(44+t.length*2),s=new DataView(i),n=(o,a)=>{for(let l=0;l<a.length;l++)s.setUint8(o+l,a.charCodeAt(l))};n(0,"RIFF"),s.setUint32(4,36+t.length*2,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),n(36,"data"),s.setUint32(40,t.length*2,!0);for(let o=0;o<t.length;o++){const a=Math.max(-1,Math.min(1,t[o]));s.setInt16(44+o*2,a<0?a*32768:a*32767,!0)}return new Uint8Array(i)}function hy(t,e){const i=new ArrayBuffer(46+t.length+(t.length&1)),s=new DataView(i),n=(o,a)=>{for(let l=0;l<a.length;l++)s.setUint8(o+l,a.charCodeAt(l))};n(0,"RIFF"),s.setUint32(4,i.byteLength-8,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,18,!0),s.setUint16(20,7,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e,!0),s.setUint16(32,1,!0),s.setUint16(34,8,!0),s.setUint16(36,0,!0),n(38,"data"),s.setUint32(42,t.length,!0);for(let o=0;o<t.length;o++)s.setUint8(46+o,fh(t[o]));return new Uint8Array(i)}function fh(t){let e=Math.round(Math.max(-1,Math.min(1,t))*32767);const i=e<0?128:0;e<0&&(e=-e),e=Math.min(e,32635)+132;let s=7;for(let o=16384;(e&o)===0&&s>0;o>>=1)s--;const n=e>>s+3&15;return~(i|s<<4|n)&255}function gh(t){return t.replace(/\[[^\]]*\]/g," ").replace(/\s+/g," ").trim()}function Oe(t){const e=(t??"").split("+").map(o=>o.trim()).filter(Boolean),i=e.pop();if(!i)return null;const s=new Set(e.map(o=>o.toLowerCase())),n={meta:s.has("meta")||s.has("cmd"),ctrl:s.has("ctrl")||s.has("control"),alt:s.has("alt")||s.has("option"),shift:s.has("shift"),key:i.length===1?i.toLowerCase():i};return n.meta||n.ctrl||n.alt?n:null}function ha(t,e){if(e.metaKey!==t.meta||e.ctrlKey!==t.ctrl||e.altKey!==t.alt||e.shiftKey!==t.shift)return!1;const i=e.key.length===1?e.key.toLowerCase():e.key,s=e.code?.startsWith("Key")?e.code.slice(3).toLowerCase():e.code?.startsWith("Digit")?e.code.slice(5):null;return i===t.key||s===t.key}function Gi(t){const e=Oe(t);return e?`${e.ctrl?"⌃":""}${e.alt?"⌥":""}${e.shift?"⇧":""}${e.meta?"⌘":""}${e.key.length===1?e.key.toUpperCase():e.key}`:""}async function dc(t,e){const i=await fetch("/api/voice/stt",{method:"POST",headers:{"content-type":"audio/wav"},body:t,signal:e});if(!i.ok)throw new Error(`stt ${i.status}`);const s=await i.json();return gh(s.text??"")}const ie=12,bh=320,Vs=360,vh=400,sr=600,Ys=260,Po=t=>bh+(t.list?Ys:0),yh=16,Me=(t,e,i)=>Math.max(e,Math.min(i,t));function ua(t,e="open"){return{mode:e,right:24,bottom:0,w:vh,h:t<Vs+80?sr:Math.min(sr,t-80)}}function ye(t,e,i){const s=Me(t.w,Math.min(Po(t),e-2*ie),e-2*ie),n=Me(t.h,Math.min(Vs,i-2*ie),i-2*ie);return{...t,w:s,h:n,right:Me(t.right,ie,e-s-ie),bottom:Me(t.bottom,0,i-n-ie)}}function xh(t,e,i,s,n){const o=t.bottom-i;return ye({...t,right:t.right-e,bottom:o<yh?0:o},s,n)}function wh(t,e,i,s,n,o){const a=ye(t,n,o);let l=n-a.right-a.w,c=o-a.bottom-a.h,u=n-a.right,p=o-a.bottom;return e.includes("w")&&(l=Me(l+i,ie,u-Po(a))),e.includes("e")&&(u=Me(u+i,l+Po(a),n-ie)),e.includes("n")&&(c=Me(c+s,ie,p-Vs)),e.includes("s")&&(p=Me(p+s,c+Vs,o)),ye({...a,w:u-l,h:p-c,right:n-u,bottom:o-p},n,o)}function hc(t,e,i){const s=ua(i,t.mode);return ye({...s,list:t.list,w:s.w+(t.list?Ys:0)},e,i)}function kh(t,e,i){const s=hc(t,e,i),n=ye(t,e,i);return n.right!==s.right||n.bottom!==s.bottom||n.w!==s.w||n.h!==s.h}function $h(t,e,i){const s=!t.list;return ye({...t,list:s,w:t.w+(s?Ys:-Ys)},e,i)}function Sh(t,e,i){if(t)try{const s=JSON.parse(t),n=[s.right,s.bottom,s.w,s.h];if((s.mode==="min"||s.mode==="open"||s.mode==="max")&&n.every(o=>typeof o=="number"&&Number.isFinite(o)))return s}catch{}return ua(e,i)}const ve="cockpit.theme",Th="cockpit.theme.dark";function Ch(t){return t==="light"||t==="dark"||t==="auto"}function Eh(){try{const t=localStorage.getItem(ve);return Ch(t)?t:"auto"}catch{return"auto"}}const ti=Math.PI/180,pa=864e5,uc=2440588,pc=2451545,Dh=ti*23.4397,Rn=9e-4,Mh=-.833*ti,Ph=t=>t.valueOf()/pa-.5+uc,nr=t=>new Date((t+.5-uc)*pa),Ah=t=>Ph(t)-pc,Ih=t=>ti*(357.5291+.98560028*t);function Oh(t){const e=ti*(1.9148*Math.sin(t)+.02*Math.sin(2*t)+3e-4*Math.sin(3*t));return t+e+ti*102.9372+Math.PI}const _h=t=>Math.asin(Math.sin(t)*Math.sin(Dh)),or=(t,e,i)=>pc+t+.0053*Math.sin(e)-.0069*Math.sin(2*i),Lh=(t,e,i)=>Math.acos((Math.sin(t)-Math.sin(e)*Math.sin(i))/(Math.cos(e)*Math.cos(i)));function Ao(t,e,i){const s=ti*-i,n=ti*e,o=Ah(t),a=Math.round(o-Rn-s/(2*Math.PI)),l=Rn+(0+s)/(2*Math.PI)+a,c=Ih(l),u=Oh(c),p=_h(u),g=or(l,c,u),f=Lh(Mh,n,p);if(Number.isNaN(f))return null;const b=or(Rn+(f+s)/(2*Math.PI)+a,c,u),y=g-(b-g);return{sunrise:nr(y),sunset:nr(b)}}function mc(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{return""}}function fc(t){const e=Fh[t];if(e)return{lat:e[0],lng:e[1]};let i=0;try{i=-new Date().getTimezoneOffset()/4}catch{i=0}return{lat:40,lng:i}}function Rh(){try{return window.matchMedia("(prefers-color-scheme: dark)").matches}catch{return!1}}function Nh(t,e=new Date){if(t==="dark")return!0;if(t==="light")return!1;const{lat:i,lng:s}=fc(mc()),n=Ao(e,i,s);return n?e<n.sunrise||e>=n.sunset:Rh()}function Bh(t=new Date){const{lat:e,lng:i}=fc(mc()),s=Ao(t,e,i);if(!s)return null;if(t<s.sunrise)return s.sunrise;if(t<s.sunset)return s.sunset;const n=Ao(new Date(t.getTime()+pa),e,i);return n?n.sunrise:null}const Fh={"Asia/Kuala_Lumpur":[3.14,101.69],"Europe/Dublin":[53.33,-6.25],"Europe/Istanbul":[41.01,28.96],"Europe/Vienna":[48.21,16.37],"Europe/London":[51.51,-.13],"Europe/Lisbon":[38.72,-9.14],"Europe/Madrid":[40.42,-3.7],"Europe/Paris":[48.85,2.35],"Europe/Berlin":[52.52,13.41],"Europe/Rome":[41.9,12.5],"Europe/Athens":[37.98,23.73],"Europe/Moscow":[55.76,37.62],"America/New_York":[40.71,-74.01],"America/Chicago":[41.88,-87.63],"America/Denver":[39.74,-104.99],"America/Los_Angeles":[34.05,-118.24],"America/Sao_Paulo":[-23.55,-46.63],"Africa/Cairo":[30.04,31.24],"Asia/Jerusalem":[31.78,35.22],"Asia/Dubai":[25.2,55.27],"Asia/Karachi":[24.86,67],"Asia/Kolkata":[22.57,88.36],"Asia/Bangkok":[13.76,100.5],"Asia/Jakarta":[-6.21,106.85],"Asia/Singapore":[1.35,103.82],"Asia/Hong_Kong":[22.32,114.17],"Asia/Shanghai":[31.23,121.47],"Asia/Tokyo":[35.68,139.69],"Australia/Sydney":[-33.87,151.21],"Pacific/Auckland":[-36.85,174.76]};var jh=Object.defineProperty,Uh=Object.getOwnPropertyDescriptor,ma=(t,e,i,s)=>{for(var n=s>1?void 0:s?Uh(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&jh(e,i,n),n};function Ze(t){return t.title?t.title:new Date(t.started_at*1e3).toLocaleString("en-CA",{hour12:!1,timeZone:ic(),month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function Io(t,e){const i=t.pinned_at!=null;return r`
    <button type="button" role="menuitem" @click=${()=>e("pin")}>
      <sc-icon name=${i?"lucide-pin-off":"lucide-pin"}></sc-icon>${i?"Unpin":"Pin"}
    </button>
    <button type="button" role="menuitem" @click=${()=>e("rename")}>
      <sc-icon name="lucide-pencil"></sc-icon>Rename
    </button>
    <hr />
    <button type="button" role="menuitem" class="is-danger" @click=${()=>e("delete")}>
      <sc-icon name="lucide-trash-2"></sc-icon>Delete
    </button>`}function Oo(t){return m.getState().pinThread(t.id,t.pinned_at==null).catch(e=>{console.warn("[chat] pin failed",e)})}async function gc(t,e){const i=e.replace(/\s+/g," ").trim();!i||i===t.title||await m.getState().renameThread(t.id,i).catch(s=>{console.warn("[chat] rename failed",s)})}function bc(t){const e=document.createElement("chat-delete-dialog");e.thread=t,document.body.append(e)}let Qs=class extends D{constructor(){super(...arguments),this.thread=null,this.deleting=!1}close(){this.deleting||this.remove()}async doDelete(){if(!(!this.thread||this.deleting)){this.deleting=!0;try{await m.getState().deleteThread(this.thread.id),this.remove()}catch(t){console.warn("[chat] delete failed",t),this.deleting=!1}}}render(){const t=this.thread;return r`<sc-dialog label="Delete this chat?" open @sc-hide=${this.close}>
      <p class="text-muted leading-relaxed">“${t?Ze(t):""}” and all its messages will be deleted. This can't be undone.</p>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class="px-3 py-1.5 rounded-md text-sm border border-line hover:bg-hover" @click=${this.close}>Cancel</button>
        <button type="button" class="px-3 py-1.5 rounded-md text-sm text-white bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-60" ?disabled=${this.deleting} @click=${()=>void this.doDelete()}>
          ${this.deleting?"Deleting…":"Delete"}
        </button>
      </div>
    </sc-dialog>`}};ma([v({attribute:!1})],Qs.prototype,"thread",2);ma([h()],Qs.prototype,"deleting",2);Qs=ma([T("chat-delete-dialog")],Qs);var Hh=Object.defineProperty,qh=Object.getOwnPropertyDescriptor,di=(t,e,i,s)=>{for(var n=s>1?void 0:s?qh(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Hh(e,i,n),n};const zh={"goals-advisor":"goals","grocery-keeper":"grocery","office-keeper":"office","finance-keeper":"finance","circle-keeper":"circle","learn-coach":"learn",publisher:"publisher"},Kh={notes:"canvas"};function fa(t){const e=t.tool??zh[t.persona]??null;return e?Kh[e]??e:null}const Wh={label:"Mana",icon:"sparkles"},ar="cockpit.sidebar_chat_groups",rr=15;function vc(t,e=Date.now()){const i=Math.floor((e-t*1e3)/6e4);if(i<1)return"now";if(i<60)return`${i}m`;if(i<1440)return`${Math.floor(i/60)}h`;const s=new Date(t*1e3);return i<8640?s.toLocaleDateString("en-GB",{weekday:"short"}):s.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}let xe=class extends D{constructor(){super(...arguments),this.tools=[],this.query="",this.open=xe.loadOpen(),this.recentsShown=rr,this.menu=null,this.renamingId=null,this.closeMenu=()=>{this.menu=null},this.onOutside=t=>{this.menu&&!t.composedPath().some(e=>e instanceof HTMLElement&&e.classList.contains("mana-chat-menu"))&&(this.menu=null)},this.onMenuKey=t=>{t.key==="Escape"&&this.menu&&(t.preventDefault(),this.menu=null)}}static loadOpen(){try{const t=localStorage.getItem(ar);if(t)return new Set(JSON.parse(t))}catch{}return new Set(["pinned","recents"])}connectedCallback(){super.connectedCallback(),this.unsubThreads=U(this,m,t=>t.threads),this.unsubCurrent=U(this,m,t=>t.currentThreadId),m.getState().initThreads(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onMenuKey),window.addEventListener("blur",this.closeMenu)}disconnectedCallback(){super.disconnectedCallback(),this.unsubThreads?.(),this.unsubCurrent?.(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onMenuKey),window.removeEventListener("blur",this.closeMenu)}onContextMenu(t,e){t.preventDefault(),this.menu={thread:e,x:Math.min(t.clientX,window.innerWidth-180),y:Math.min(t.clientY,window.innerHeight-140)}}menuAction(t){const e=this.menu?.thread;this.menu=null,e&&(t==="pin"?Oo(e):t==="rename"?(this.renamingId=e.id,this.updateComplete.then(()=>{const i=this.querySelector("input.mana-chat-rename");i?.focus(),i?.select()})):bc(e))}async saveRename(t,e){this.renamingId===t.id&&(this.renamingId=null,await gc(t,e))}toggle(t){const e=new Set(this.open);e.has(t)?e.delete(t):e.add(t),this.open=e;try{localStorage.setItem(ar,JSON.stringify([...e]))}catch{}}openThread(t){this.dispatchEvent(new CustomEvent("thread-open",{detail:{id:t.id,tool:fa(t)},bubbles:!0,composed:!0}))}onPin(t,e){t.stopPropagation(),Oo(e)}section(t,e,i){const s=this.open.has(t);return r`<div class="mana-chats-section">
      <button type="button" class="mana-chats-heading" aria-expanded=${s} @click=${()=>this.toggle(t)}>
        <span>${e}</span>
        <sc-icon name=${s?"lucide-chevron-down":"lucide-chevron-right"}></sc-icon>
      </button>
      ${s?i():d}
    </div>`}row(t,e){const i=t.pinned_at!=null;return this.renamingId===t.id?r`<div class="mana-chat-row is-active">
        <input class="mana-chat-rename" aria-label="Chat name" .value=${t.title??""}
          @keydown=${s=>{s.key==="Enter"?(s.preventDefault(),this.saveRename(t,s.target.value)):s.key==="Escape"&&(s.preventDefault(),s.stopPropagation(),this.renamingId=null)}}
          @blur=${s=>void this.saveRename(t,s.target.value)} />
      </div>`:r`<div class="mana-chat-row ${e===t.id?"is-active":""} ${this.menu?.thread.id===t.id?"is-menu":""}"
      @contextmenu=${s=>this.onContextMenu(s,t)}>
      <button type="button" class="mana-chat-open" title=${Ze(t)} aria-current=${e===t.id?"true":d}
        @click=${()=>this.openThread(t)}>
        <span class="mana-sidebar-label">${Ze(t)}</span>
        <span class="mana-chat-when">${vc(t.last_msg_at)}</span>
      </button>
      <button type="button" class="mana-chat-pin ${i?"is-pinned":""}" aria-label=${i?"Unpin chat":"Pin chat"}
        title=${i?"Unpin":"Pin"} @click=${s=>this.onPin(s,t)}>
        <sc-icon name=${i?"lucide-pin-off":"lucide-pin"}></sc-icon>
      </button>
    </div>`}renderMenu(){const t=this.menu;return t?r`<div class="mana-chat-menu" role="menu" style="left:${t.x}px;top:${t.y}px">
      ${Io(t.thread,e=>this.menuAction(e))}
    </div>`:d}render(){const{threads:t,currentThreadId:e}=m.getState(),i=t.filter(o=>o.pinned_at!=null).sort((o,a)=>(a.pinned_at??0)-(o.pinned_at??0)),s=t.slice(0,this.recentsShown),n=this.query.trim().toLowerCase();if(n){const o=t.filter(a=>Ze(a).toLowerCase().includes(n));return r`
        ${o.length?o.map(a=>this.row(a,e)):r`<p class="mana-chats-empty">No chats match "${this.query.trim()}"</p>`}
        ${this.renderMenu()}
      `}return r`
      ${i.length?this.section("pinned","Pinned",()=>i.map(o=>this.row(o,e))):d}
      ${this.section("recents","Recents",()=>r`
        ${s.length?s.map(o=>this.row(o,e)):r`<p class="mana-chats-empty">No chats yet</p>`}
        ${t.length>this.recentsShown?r`<button type="button" class="mana-chats-more" @click=${()=>{this.recentsShown+=rr}}>Show more</button>`:d}
      `)}
      ${this.renderMenu()}
    `}};di([v({attribute:!1})],xe.prototype,"tools",2);di([v()],xe.prototype,"query",2);di([h()],xe.prototype,"open",2);di([h()],xe.prototype,"recentsShown",2);di([h()],xe.prototype,"menu",2);di([h()],xe.prototype,"renamingId",2);xe=di([T("sidebar-threads")],xe);var Gh=Object.defineProperty,Vh=Object.getOwnPropertyDescriptor,Mi=(t,e,i,s)=>{for(var n=s>1?void 0:s?Vh(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Gh(e,i,n),n};let ei=class extends D{constructor(){super(...arguments),this.tools=[],this.q="",this.hits=null,this.active=0,this.timer=null,this.seq=0}firstUpdated(){this.input?.focus()}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearTimeout(this.timer)}close(){this.dispatchEvent(new CustomEvent("search-close",{bubbles:!0,composed:!0}))}onInput(t){this.q=t.target.value,this.active=0,this.timer&&clearTimeout(this.timer);const e=this.q.trim();if(!e){this.hits=null;return}this.timer=setTimeout(()=>{const i=++this.seq;Bt.threads.search(e).then(s=>{i===this.seq&&(this.hits=s)}).catch(()=>{i===this.seq&&(this.hits=[])})},180)}results(){return this.hits??m.getState().threads.slice(0,8)}pick(t){this.dispatchEvent(new CustomEvent("thread-open",{detail:{id:t.id,tool:fa(t)},bubbles:!0,composed:!0})),this.close()}onKey(t){const e=this.results();if(t.key==="Escape")t.preventDefault(),this.close();else if(t.key==="ArrowDown")t.preventDefault(),this.active=Math.min(this.active+1,e.length-1);else if(t.key==="ArrowUp")t.preventDefault(),this.active=Math.max(this.active-1,0);else if(t.key==="Enter"){const i=e[this.active];i&&(t.preventDefault(),this.pick(i))}}render(){const t=this.results();return r`<div class="mana-search-backdrop" @click=${this.close}>
      <div class="mana-search" role="dialog" aria-label="Search chats" @click=${e=>e.stopPropagation()}>
        <div class="mana-search-input">
          <sc-icon name="lucide-search"></sc-icon>
          <input type="text" placeholder="Search chats" aria-label="Search chats" .value=${this.q}
            @input=${this.onInput} @keydown=${this.onKey} />
        </div>
        <p class="mana-search-heading">${this.hits?"Results":"Recent chats"}</p>
        <ul role="listbox" class="mana-search-list">
          ${t.length===0?r`<li class="mana-search-empty">No chats match "${this.q.trim()}"</li>`:t.map((e,i)=>r`<li role="option" aria-selected=${i===this.active}
                class="mana-search-row ${i===this.active?"is-active":""}"
                @mouseenter=${()=>{this.active=i}} @click=${()=>this.pick(e)}>
                <span class="mana-search-text">
                  <span class="mana-search-title">${Ze(e)}</span>
                  ${e.snippet?r`<span class="mana-search-snippet">${e.snippet}</span>`:d}
                </span>
                <span class="mana-search-tool">${vc(e.last_msg_at)}</span>
              </li>`)}
        </ul>
      </div>
    </div>`}};Mi([v({attribute:!1})],ei.prototype,"tools",2);Mi([h()],ei.prototype,"q",2);Mi([h()],ei.prototype,"hits",2);Mi([h()],ei.prototype,"active",2);Mi([Q("input")],ei.prototype,"input",2);ei=Mi([T("thread-search")],ei);var Yh=Object.defineProperty,Qh=Object.getOwnPropertyDescriptor,os=(t,e,i,s)=>{for(var n=s>1?void 0:s?Qh(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Yh(e,i,n),n};let Ci=class extends D{constructor(){super(...arguments),this.tools=null,this.box=!1,this.menuOpen=!1,this.renaming=!1,this.onOutside=t=>{this.menuOpen&&!t.composedPath().includes(this)&&(this.menuOpen=!1)},this.onKey=t=>{t.key==="Escape"&&this.menuOpen&&(t.preventDefault(),this.menuOpen=!1)}}connectedCallback(){super.connectedCallback(),this.unsubThreads=U(this,m,t=>t.threads),this.unsubCurrent=U(this,m,t=>t.currentThreadId),this.unsubMode=U(this,m,t=>t.rightPaneMode),m.getState().initThreads(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),this.unsubThreads?.(),this.unsubCurrent?.(),this.unsubMode?.(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey)}current(){const{threads:t,currentThreadId:e}=m.getState();return e==null?null:t.find(i=>i.id===e)??null}run(t){const e=this.current();this.menuOpen=!1,e&&(t==="pin"?Oo(e):t==="delete"?bc(e):(this.renaming=!0,this.updateComplete.then(()=>{const i=this.querySelector("input");i?.focus(),i?.select()})))}async save(t){const e=this.current();this.renaming&&(this.renaming=!1,e&&await gc(e,t))}toolIcon(t){if(!this.tools)return d;const e=t?fa(t):m.getState().rightPaneMode,i=e&&this.tools.find(s=>s.key===e)||Wh;return r`<sc-icon class="mana-chat-title-tool" name="lucide-${i.icon}" title=${i.label} aria-label=${`In ${i.label}`}></sc-icon>`}newChatButton(){return r`<button type="button" class="mana-chat-title-btn mana-chat-new-btn" aria-label="New chat" title="New chat (⌘N)"
      @click=${()=>document.dispatchEvent(new CustomEvent("mana-new-chat"))}>
      <sc-icon name="lucide-square-pen"></sc-icon>
    </button>`}renderBox(t){return r`<div class="mana-chat-titlebar is-box">
      <span class="mana-chat-avatar" aria-hidden="true"><img src=${"/office-avatars/mana-owl.webp"} alt="" /></span>
      ${t?r`<button type="button" class="mana-chat-who" aria-label="Chat options" aria-haspopup="menu" aria-expanded=${this.menuOpen}
            title="Chat options" @click=${()=>{this.menuOpen=!this.menuOpen}}>
            <span class="mana-chat-who-name">Mana</span>
            <span class="mana-chat-who-sub"><span>${Ze(t)}</span><sc-icon name="lucide-chevron-down"></sc-icon></span>
          </button>`:r`<span class="mana-chat-who"><span class="mana-chat-who-name">Mana</span><span class="mana-chat-who-sub">New chat</span></span>`}
      ${this.menuOpen&&t?r`<div class="mana-chat-menu is-anchored" role="menu">${Io(t,e=>this.run(e))}</div>`:d}
      ${this.newChatButton()}
    </div>`}render(){const t=this.current();return this.box&&!this.renaming?this.renderBox(t):t?this.renaming?r`<input class="mana-chat-title-input" aria-label="Chat name" .value=${t.title??""}
        @keydown=${e=>{e.key==="Enter"?(e.preventDefault(),this.save(e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.renaming=!1)}}
        @blur=${e=>void this.save(e.target.value)} />`:r`<div class="mana-chat-titlebar">
      ${this.toolIcon(t)}
      <span class="mana-chat-title" title="Double-click to rename" @dblclick=${()=>this.run("rename")}>${Ze(t)}</span>
      <button type="button" class="mana-chat-title-btn" aria-label="Chat options" aria-haspopup="menu" aria-expanded=${this.menuOpen}
        @click=${()=>{this.menuOpen=!this.menuOpen}}>
        <sc-icon name="lucide-chevron-down"></sc-icon>
      </button>
      ${this.menuOpen?r`<div class="mana-chat-menu is-anchored" role="menu">${Io(t,e=>this.run(e))}</div>`:d}
      ${this.newChatButton()}
    </div>`:r`<div class="mana-chat-titlebar">${this.toolIcon(t)}<span class="mana-chat-title is-new">New chat</span>${this.newChatButton()}</div>`}};os([v({attribute:!1})],Ci.prototype,"tools",2);os([v({type:Boolean})],Ci.prototype,"box",2);os([h()],Ci.prototype,"menuOpen",2);os([h()],Ci.prototype,"renaming",2);Ci=os([T("chat-title-bar")],Ci);function ga(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var hi=ga();function yc(t){hi=t}var Qe={exec:()=>null};function vi(t){let e=[];return i=>{let s=Math.max(0,Math.min(3,i-1)),n=e[s];return n||(n=t(s),e[s]=n),n}}function B(t,e=""){let i=typeof t=="string"?t:t.source,s={replace:(n,o)=>{let a=typeof o=="string"?o:o.source;return a=a.replace(gt.caret,"$1"),i=i.replace(n,a),s},getRegex:()=>new RegExp(i,e)};return s}var Xh=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),gt={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:vi(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:vi(t=>new RegExp(`^ {0,${t}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`)),fencesBeginRegex:vi(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:vi(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:vi(t=>new RegExp(`^ {0,${t}}<(?:[a-z].*>|!--)`,"i")),blockquoteBeginRegex:vi(t=>new RegExp(`^ {0,${t}}>`))},Jh=/^(?:[ \t]*(?:\n|$))+/,Zh=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,tu=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,as=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,eu=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,ba=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,xc=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,wc=B(xc).replace(/bull/g,ba).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),iu=B(xc).replace(/bull/g,ba).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),va=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,su=/^[^\n]+/,ya=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,nu=B(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",ya).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),ou=B(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,ba).getRegex(),xn="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",xa=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,au=B("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",xa).replace("tag",xn).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),kc=B(va).replace("hr",as).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",xn).getRegex(),ru=B(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",kc).getRegex(),wa={blockquote:ru,code:Zh,def:nu,fences:tu,heading:eu,hr:as,html:au,lheading:wc,list:ou,newline:Jh,paragraph:kc,table:Qe,text:su},lr=B("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",as).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",xn).getRegex(),lu={...wa,lheading:iu,table:lr,paragraph:B(va).replace("hr",as).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",lr).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",xn).getRegex()},cu={...wa,html:B(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",xa).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Qe,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:B(va).replace("hr",as).replace("heading",` *#{1,6} *[^
]`).replace("lheading",wc).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},du=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,hu=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,$c=/^( {2,}|\\)\n(?!\s*$)/,uu=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Pi=/[\p{P}\p{S}]/u,wn=/[\s\p{P}\p{S}]/u,ka=/[^\s\p{P}\p{S}]/u,pu=B(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,wn).getRegex(),Sc=/(?!~)[\p{P}\p{S}]/u,mu=/(?!~)[\s\p{P}\p{S}]/u,fu=/(?:[^\s\p{P}\p{S}]|~)/u,gu=B(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Xh?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),Tc=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,bu=B(Tc,"u").replace(/punct/g,Pi).getRegex(),vu=B(Tc,"u").replace(/punct/g,Sc).getRegex(),Cc="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",yu=B(Cc,"gu").replace(/notPunctSpace/g,ka).replace(/punctSpace/g,wn).replace(/punct/g,Pi).getRegex(),xu=B(Cc,"gu").replace(/notPunctSpace/g,fu).replace(/punctSpace/g,mu).replace(/punct/g,Sc).getRegex(),wu=B("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,ka).replace(/punctSpace/g,wn).replace(/punct/g,Pi).getRegex(),ku=B(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Pi).getRegex(),$u="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Su=B($u,"gu").replace(/notPunctSpace/g,ka).replace(/punctSpace/g,wn).replace(/punct/g,Pi).getRegex(),Tu=B(/\\(punct)/,"gu").replace(/punct/g,Pi).getRegex(),Cu=B(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Eu=B(xa).replace("(?:-->|$)","-->").getRegex(),Du=B("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Eu).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Xs=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,Mu=B(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label",Xs).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Ec=B(/^!?\[(label)\]\[(ref)\]/).replace("label",Xs).replace("ref",ya).getRegex(),Dc=B(/^!?\[(ref)\](?:\[\])?/).replace("ref",ya).getRegex(),Pu=B("reflink|nolink(?!\\()","g").replace("reflink",Ec).replace("nolink",Dc).getRegex(),cr=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,$a={_backpedal:Qe,anyPunctuation:Tu,autolink:Cu,blockSkip:gu,br:$c,code:hu,del:Qe,delLDelim:Qe,delRDelim:Qe,emStrongLDelim:bu,emStrongRDelimAst:yu,emStrongRDelimUnd:wu,escape:du,link:Mu,nolink:Dc,punctuation:pu,reflink:Ec,reflinkSearch:Pu,tag:Du,text:uu,url:Qe},Au={...$a,link:B(/^!?\[(label)\]\((.*?)\)/).replace("label",Xs).getRegex(),reflink:B(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Xs).getRegex()},_o={...$a,emStrongRDelimAst:xu,emStrongLDelim:vu,delLDelim:ku,delRDelim:Su,url:B(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",cr).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:B(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",cr).getRegex()},Iu={..._o,br:B($c).replace("{2,}","*").getRegex(),text:B(_o.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},vs={normal:wa,gfm:lu,pedantic:cu},Li={normal:$a,gfm:_o,breaks:Iu,pedantic:Au},Ou={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},dr=t=>Ou[t];function Zt(t,e){if(e){if(gt.escapeTest.test(t))return t.replace(gt.escapeReplace,dr)}else if(gt.escapeTestNoEncode.test(t))return t.replace(gt.escapeReplaceNoEncode,dr);return t}function hr(t){try{t=encodeURI(t).replace(gt.percentDecode,"%")}catch{return null}return t}function ur(t,e){let i=t.replace(gt.findPipe,(o,a,l)=>{let c=!1,u=a;for(;--u>=0&&l[u]==="\\";)c=!c;return c?"|":" |"}),s=i.split(gt.splitPipe),n=0;if(s[0].trim()||s.shift(),s.length>0&&!s.at(-1)?.trim()&&s.pop(),e)if(s.length>e)s.splice(e);else for(;s.length<e;)s.push("");for(;n<s.length;n++)s[n]=s[n].trim().replace(gt.slashPipe,"|");return s}function Ee(t,e,i){let s=t.length;if(s===0)return"";let n=0;for(;n<s&&t.charAt(s-n-1)===e;)n++;return t.slice(0,s-n)}function pr(t){let e=t.split(`
`),i=e.length-1;for(;i>=0&&gt.blankLine.test(e[i]);)i--;return e.length-i<=2?t:e.slice(0,i+1).join(`
`)}function _u(t,e){if(t.indexOf(e[1])===-1)return-1;let i=0;for(let s=0;s<t.length;s++)if(t[s]==="\\")s++;else if(t[s]===e[0])i++;else if(t[s]===e[1]&&(i--,i<0))return s;return i>0?-2:-1}function Lu(t,e=0){let i=e,s="";for(let n of t)if(n==="	"){let o=4-i%4;s+=" ".repeat(o),i+=o}else s+=n,i++;return s}function mr(t,e,i,s,n){let o=e.href,a=e.title||null,l=t[1].replace(n.other.outputLinkReplace,"$1");s.state.inLink=!0;let c={type:t[0].charAt(0)==="!"?"image":"link",raw:i,href:o,title:a,text:l,tokens:s.inlineTokens(l)};return s.state.inLink=!1,c}function Ru(t,e,i){let s=t.match(i.other.indentCodeCompensation);if(s===null)return e;let n=s[1];return e.split(`
`).map(o=>{let a=o.match(i.other.beginningSpace);if(a===null)return o;let[l]=a;return l.length>=n.length?o.slice(n.length):o}).join(`
`)}var Js=class{options;rules;lexer;constructor(t){this.options=t||hi}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let i=this.options.pedantic?e[0]:pr(e[0]),s=i.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:i,codeBlockStyle:"indented",text:s}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let i=e[0],s=Ru(i,e[3]||"",this.rules);return{type:"code",raw:i,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:s}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let i=e[2].trim();if(this.rules.other.endingHash.test(i)){let s=Ee(i,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceChar.test(s))&&(i=s.trim())}return{type:"heading",raw:Ee(e[0],`
`),depth:e[1].length,text:i,tokens:this.lexer.inline(i)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:Ee(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let i=Ee(e[0],`
`).split(`
`),s="",n="",o=[];for(;i.length>0;){let a=!1,l=[],c;for(c=0;c<i.length;c++)if(this.rules.other.blockquoteStart.test(i[c]))l.push(i[c]),a=!0;else if(!a)l.push(i[c]);else break;i=i.slice(c);let u=l.join(`
`),p=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${u}`:u,n=n?`${n}
${p}`:p;let g=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(p,o,!0),this.lexer.state.top=g,i.length===0)break;let f=o.at(-1);if(f?.type==="code")break;if(f?.type==="blockquote"){let b=f,y=b.raw+`
`+i.join(`
`),x=this.blockquote(y);o[o.length-1]=x,s=s.substring(0,s.length-b.raw.length)+x.raw,n=n.substring(0,n.length-b.text.length)+x.text;break}else if(f?.type==="list"){let b=f,y=b.raw+`
`+i.join(`
`),x=this.list(y);o[o.length-1]=x,s=s.substring(0,s.length-f.raw.length)+x.raw,n=n.substring(0,n.length-b.raw.length)+x.raw,i=y.substring(o.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:o,text:n}}}list(t){let e=this.rules.block.list.exec(t);if(e){let i=e[1].trim(),s=i.length>1,n={type:"list",raw:"",ordered:s,start:s?+i.slice(0,-1):"",loose:!1,items:[]};i=s?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=s?i:"[*+-]");let o=this.rules.other.listItemRegex(i),a=!1;for(;t;){let c=!1,u="",p="";if(!(e=o.exec(t))||this.rules.block.hr.test(t))break;u=e[0],t=t.substring(u.length);let g=Lu(e[2].split(`
`,1)[0],e[1].length),f=t.split(`
`,1)[0],b=!g.trim(),y=0;if(this.options.pedantic?(y=2,p=g.trimStart()):b?y=e[1].length+1:(y=g.search(this.rules.other.nonSpaceChar),y=y>4?1:y,p=g.slice(y),y+=e[1].length),b&&this.rules.other.blankLine.test(f)&&(u+=f+`
`,t=t.substring(f.length+1),c=!0),!c){let x=this.rules.other.nextBulletRegex(y),w=this.rules.other.hrRegex(y),S=this.rules.other.fencesBeginRegex(y),F=this.rules.other.headingBeginRegex(y),z=this.rules.other.htmlBeginRegex(y),K=this.rules.other.blockquoteBeginRegex(y);for(;t;){let ct=t.split(`
`,1)[0],$;if(f=ct,this.options.pedantic?(f=f.replace(this.rules.other.listReplaceNesting,"  "),$=f):$=f.replace(this.rules.other.tabCharGlobal,"    "),S.test(f)||F.test(f)||z.test(f)||K.test(f)||x.test(f)||w.test(f))break;if($.search(this.rules.other.nonSpaceChar)>=y||!f.trim())p+=`
`+$.slice(y);else{if(b||g.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||S.test(g)||F.test(g)||w.test(g))break;p+=`
`+f}b=!f.trim(),u+=ct+`
`,t=t.substring(ct.length+1),g=$.slice(y)}}n.loose||(a?n.loose=!0:this.rules.other.doubleBlankLine.test(u)&&(a=!0)),n.items.push({type:"list_item",raw:u,task:!!this.options.gfm&&this.rules.other.listIsTask.test(p),loose:!1,text:p,tokens:[]}),n.raw+=u}let l=n.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;n.raw=n.raw.trimEnd();for(let c of n.items){this.lexer.state.top=!1,c.tokens=this.lexer.blockTokens(c.text,[]);let u=c.tokens[0];if(c.task&&(u?.type==="text"||u?.type==="paragraph")){c.text=c.text.replace(this.rules.other.listReplaceTask,""),u.raw=u.raw.replace(this.rules.other.listReplaceTask,""),u.text=u.text.replace(this.rules.other.listReplaceTask,"");for(let g=this.lexer.inlineQueue.length-1;g>=0;g--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[g].src)){this.lexer.inlineQueue[g].src=this.lexer.inlineQueue[g].src.replace(this.rules.other.listReplaceTask,"");break}let p=this.rules.other.listTaskCheckbox.exec(c.raw);if(p){let g={type:"checkbox",raw:p[0]+" ",checked:p[0]!=="[ ]"};c.checked=g.checked,n.loose?c.tokens[0]&&["paragraph","text"].includes(c.tokens[0].type)&&"tokens"in c.tokens[0]&&c.tokens[0].tokens?(c.tokens[0].raw=g.raw+c.tokens[0].raw,c.tokens[0].text=g.raw+c.tokens[0].text,c.tokens[0].tokens.unshift(g)):c.tokens.unshift({type:"paragraph",raw:g.raw,text:g.raw,tokens:[g]}):c.tokens.unshift(g)}}else c.task&&(c.task=!1);if(!n.loose){let p=c.tokens.filter(f=>f.type==="space"),g=p.length>0&&p.some(f=>this.rules.other.anyLine.test(f.raw));n.loose=g}}if(n.loose)for(let c of n.items){c.loose=!0;for(let u of c.tokens)u.type==="text"&&(u.type="paragraph")}return n}}html(t){let e=this.rules.block.html.exec(t);if(e){let i=pr(e[0]);return{type:"html",block:!0,raw:i,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:i}}}def(t){let e=this.rules.block.def.exec(t);if(e){let i=e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),s=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",n=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:i,raw:Ee(e[0],`
`),href:s,title:n}}}table(t){let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let i=ur(e[1]),s=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),n=e[3]?.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:Ee(e[0],`
`),header:[],align:[],rows:[]};if(i.length===s.length){for(let a of s)this.rules.other.tableAlignRight.test(a)?o.align.push("right"):this.rules.other.tableAlignCenter.test(a)?o.align.push("center"):this.rules.other.tableAlignLeft.test(a)?o.align.push("left"):o.align.push(null);for(let a=0;a<i.length;a++)o.header.push({text:i[a],tokens:this.lexer.inline(i[a]),header:!0,align:o.align[a]});for(let a of n)o.rows.push(ur(a,o.header.length).map((l,c)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:o.align[c]})));return o}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let i=e[1].trim();return{type:"heading",raw:Ee(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:i,tokens:this.lexer.inline(i)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let i=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:i,tokens:this.lexer.inline(i)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){let e=this.rules.inline.link.exec(t);if(e){let i=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(i)){if(!this.rules.other.endAngleBracket.test(i))return;let o=Ee(i.slice(0,-1),"\\");if((i.length-o.length)%2===0)return}else{let o=_u(e[2],"()");if(o===-2)return;if(o>-1){let a=(e[0].indexOf("!")===0?5:4)+e[1].length+o;e[2]=e[2].substring(0,o),e[0]=e[0].substring(0,a).trim(),e[3]=""}}let s=e[2],n="";if(this.options.pedantic){let o=this.rules.other.pedanticHrefTitle.exec(s);o&&(s=o[1],n=o[3])}else n=e[3]?e[3].slice(1,-1):"";return s=s.trim(),this.rules.other.startAngleBracket.test(s)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(i)?s=s.slice(1):s=s.slice(1,-1)),mr(e,{href:s&&s.replace(this.rules.inline.anyPunctuation,"$1"),title:n&&n.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,e){let i;if((i=this.rules.inline.reflink.exec(t))||(i=this.rules.inline.nolink.exec(t))){let s=(i[2]||i[1]).replace(this.rules.other.multipleSpaceGlobal," "),n=e[s.toLowerCase()];if(!n){let o=i[0].charAt(0);return{type:"text",raw:o,text:o}}return mr(i,n,i[0],this.lexer,this.rules)}}emStrong(t,e,i=""){let s=this.rules.inline.emStrongLDelim.exec(t);if(!(!s||!s[1]&&!s[2]&&!s[3]&&!s[4]||s[4]&&i.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[3])||!i||this.rules.inline.punctuation.exec(i))){let n=[...s[0]].length-1,o,a,l=n,c=0,u=s[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(u.lastIndex=0,e=e.slice(-1*t.length+n);(s=u.exec(e))!==null;){if(o=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!o)continue;if(a=[...o].length,s[3]||s[4]){l+=a;continue}else if((s[5]||s[6])&&n%3&&!((n+a)%3)){c+=a;continue}if(l-=a,l>0)continue;a=Math.min(a,a+l+c);let p=[...s[0]][0].length,g=t.slice(0,n+s.index+p+a);if(Math.min(n,a)%2){let b=g.slice(1,-1);return{type:"em",raw:g,text:b,tokens:this.lexer.inlineTokens(b)}}let f=g.slice(2,-2);return{type:"strong",raw:g,text:f,tokens:this.lexer.inlineTokens(f)}}}}codespan(t){let e=this.rules.inline.code.exec(t);if(e){let i=e[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(i),n=this.rules.other.startingSpaceChar.test(i)&&this.rules.other.endingSpaceChar.test(i);return s&&n&&(i=i.substring(1,i.length-1)),{type:"codespan",raw:e[0],text:i}}}br(t){let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,e,i=""){let s=this.rules.inline.delLDelim.exec(t);if(s&&(!s[1]||!i||this.rules.inline.punctuation.exec(i))){let n=[...s[0]].length-1,o,a,l=n,c=this.rules.inline.delRDelim;for(c.lastIndex=0,e=e.slice(-1*t.length+n);(s=c.exec(e))!==null;){if(o=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!o||(a=[...o].length,a!==n))continue;if(s[3]||s[4]){l+=a;continue}if(l-=a,l>0)continue;a=Math.min(a,a+l);let u=[...s[0]][0].length,p=t.slice(0,n+s.index+u+a),g=p.slice(n,-n);return{type:"del",raw:p,text:g,tokens:this.lexer.inlineTokens(g)}}}}autolink(t){let e=this.rules.inline.autolink.exec(t);if(e){let i,s;return e[2]==="@"?(i=e[1],s="mailto:"+i):(i=e[1],s=i),{type:"link",raw:e[0],text:i,href:s,tokens:[{type:"text",raw:i,text:i}]}}}url(t){let e;if(e=this.rules.inline.url.exec(t)){let i,s;if(e[2]==="@")i=e[0],s="mailto:"+i;else{let n;do n=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(n!==e[0]);i=e[0],e[1]==="www."?s="http://"+e[0]:s=e[0]}return{type:"link",raw:e[0],text:i,href:s,tokens:[{type:"text",raw:i,text:i}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let i=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:e[0],escaped:i}}}},Rt=class Lo{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||hi,this.options.tokenizer=this.options.tokenizer||new Js,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let i={other:gt,block:vs.normal,inline:Li.normal};this.options.pedantic?(i.block=vs.pedantic,i.inline=Li.pedantic):this.options.gfm&&(i.block=vs.gfm,this.options.breaks?i.inline=Li.breaks:i.inline=Li.gfm),this.tokenizer.rules=i}static get rules(){return{block:vs,inline:Li}}static lex(e,i){return new Lo(i).lex(e)}static lexInline(e,i){return new Lo(i).inlineTokens(e)}lex(e){e=e.replace(gt.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let i=0;i<this.inlineQueue.length;i++){let s=this.inlineQueue[i];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,i=[],s=!1){this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(gt.tabCharGlobal,"    ").replace(gt.spaceLine,""));let n=1/0;for(;e;){if(e.length<n)n=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let o;if(this.options.extensions?.block?.some(l=>(o=l.call({lexer:this},e,i))?(e=e.substring(o.raw.length),i.push(o),!0):!1))continue;if(o=this.tokenizer.space(e)){e=e.substring(o.raw.length);let l=i.at(-1);o.raw.length===1&&l!==void 0?l.raw+=`
`:i.push(o);continue}if(o=this.tokenizer.code(e)){e=e.substring(o.raw.length);let l=i.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.at(-1).src=l.text):i.push(o);continue}if(o=this.tokenizer.fences(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.heading(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.hr(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.blockquote(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.list(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.html(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.def(e)){e=e.substring(o.raw.length);let l=i.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.raw,this.inlineQueue.at(-1).src=l.text):this.tokens.links[o.tag]||(this.tokens.links[o.tag]={href:o.href,title:o.title},i.push(o));continue}if(o=this.tokenizer.table(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.lheading(e)){e=e.substring(o.raw.length),i.push(o);continue}let a=e;if(this.options.extensions?.startBlock){let l=1/0,c=e.slice(1),u;this.options.extensions.startBlock.forEach(p=>{u=p.call({lexer:this},c),typeof u=="number"&&u>=0&&(l=Math.min(l,u))}),l<1/0&&l>=0&&(a=e.substring(0,l+1))}if(this.state.top&&(o=this.tokenizer.paragraph(a))){let l=i.at(-1);s&&l?.type==="paragraph"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):i.push(o),s=a.length!==e.length,e=e.substring(o.raw.length);continue}if(o=this.tokenizer.text(e)){e=e.substring(o.raw.length);let l=i.at(-1);l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):i.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,i}inline(e,i=[]){return this.inlineQueue.push({src:e,tokens:i}),i}inlineTokens(e,i=[]){this.tokenizer.lexer=this;let s=e,n=null;if(this.tokens.links){let u=Object.keys(this.tokens.links);if(u.length>0)for(;(n=this.tokenizer.rules.inline.reflinkSearch.exec(s))!==null;)u.includes(n[0].slice(n[0].lastIndexOf("[")+1,-1))&&(s=s.slice(0,n.index)+"["+"a".repeat(n[0].length-2)+"]"+s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(n=this.tokenizer.rules.inline.anyPunctuation.exec(s))!==null;)s=s.slice(0,n.index)+"++"+s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let o;for(;(n=this.tokenizer.rules.inline.blockSkip.exec(s))!==null;)o=n[2]?n[2].length:0,s=s.slice(0,n.index+o)+"["+"a".repeat(n[0].length-o-2)+"]"+s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);s=this.options.hooks?.emStrongMask?.call({lexer:this},s)??s;let a=!1,l="",c=1/0;for(;e;){if(e.length<c)c=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}a||(l=""),a=!1;let u;if(this.options.extensions?.inline?.some(g=>(u=g.call({lexer:this},e,i))?(e=e.substring(u.raw.length),i.push(u),!0):!1))continue;if(u=this.tokenizer.escape(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.tag(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.link(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(u.raw.length);let g=i.at(-1);u.type==="text"&&g?.type==="text"?(g.raw+=u.raw,g.text+=u.text):i.push(u);continue}if(u=this.tokenizer.emStrong(e,s,l)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.codespan(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.br(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.del(e,s,l)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.autolink(e)){e=e.substring(u.raw.length),i.push(u);continue}if(!this.state.inLink&&(u=this.tokenizer.url(e))){e=e.substring(u.raw.length),i.push(u);continue}let p=e;if(this.options.extensions?.startInline){let g=1/0,f=e.slice(1),b;this.options.extensions.startInline.forEach(y=>{b=y.call({lexer:this},f),typeof b=="number"&&b>=0&&(g=Math.min(g,b))}),g<1/0&&g>=0&&(p=e.substring(0,g+1))}if(u=this.tokenizer.inlineText(p)){e=e.substring(u.raw.length),u.raw.slice(-1)!=="_"&&(l=u.raw.slice(-1)),a=!0;let g=i.at(-1);g?.type==="text"?(g.raw+=u.raw,g.text+=u.text):i.push(u);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return i}infiniteLoopError(e){let i="Infinite loop on byte: "+e;if(this.options.silent)console.error(i);else throw new Error(i)}},Zs=class{options;parser;constructor(t){this.options=t||hi}space(t){return""}code({text:t,lang:e,escaped:i}){let s=(e||"").match(gt.notSpaceStart)?.[0],n=t.replace(gt.endingNewline,"")+`
`;return s?'<pre><code class="language-'+Zt(s)+'">'+(i?n:Zt(n,!0))+`</code></pre>
`:"<pre><code>"+(i?n:Zt(n,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,i=t.start,s="";for(let a=0;a<t.items.length;a++){let l=t.items[a];s+=this.listitem(l)}let n=e?"ol":"ul",o=e&&i!==1?' start="'+i+'"':"";return"<"+n+o+`>
`+s+"</"+n+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",i="";for(let n=0;n<t.header.length;n++)i+=this.tablecell(t.header[n]);e+=this.tablerow({text:i});let s="";for(let n=0;n<t.rows.length;n++){let o=t.rows[n];i="";for(let a=0;a<o.length;a++)i+=this.tablecell(o[a]);s+=this.tablerow({text:i})}return s&&(s=`<tbody>${s}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+s+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),i=t.header?"th":"td";return(t.align?`<${i} align="${t.align}">`:`<${i}>`)+e+`</${i}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${Zt(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,tokens:i}){let s=this.parser.parseInline(i),n=hr(t);if(n===null)return s;t=n;let o='<a href="'+t+'"';return e&&(o+=' title="'+Zt(e)+'"'),o+=">"+s+"</a>",o}image({href:t,title:e,text:i,tokens:s}){s&&(i=this.parser.parseInline(s,this.parser.textRenderer));let n=hr(t);if(n===null)return Zt(i);t=n;let o=`<img src="${t}" alt="${Zt(i)}"`;return e&&(o+=` title="${Zt(e)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:Zt(t.text)}},Sa=class{strong({text:t}){return t}em({text:t}){return t}codespan({text:t}){return t}del({text:t}){return t}html({text:t}){return t}text({text:t}){return t}link({text:t}){return""+t}image({text:t}){return""+t}br(){return""}checkbox({raw:t}){return t}},Nt=class Ro{options;renderer;textRenderer;constructor(e){this.options=e||hi,this.options.renderer=this.options.renderer||new Zs,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Sa}static parse(e,i){return new Ro(i).parse(e)}static parseInline(e,i){return new Ro(i).parseInline(e)}parse(e){this.renderer.parser=this;let i="";for(let s=0;s<e.length;s++){let n=e[s];if(this.options.extensions?.renderers?.[n.type]){let a=n,l=this.options.extensions.renderers[a.type].call({parser:this},a);if(l!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(a.type)){i+=l||"";continue}}let o=n;switch(o.type){case"space":{i+=this.renderer.space(o);break}case"hr":{i+=this.renderer.hr(o);break}case"heading":{i+=this.renderer.heading(o);break}case"code":{i+=this.renderer.code(o);break}case"table":{i+=this.renderer.table(o);break}case"blockquote":{i+=this.renderer.blockquote(o);break}case"list":{i+=this.renderer.list(o);break}case"checkbox":{i+=this.renderer.checkbox(o);break}case"html":{i+=this.renderer.html(o);break}case"def":{i+=this.renderer.def(o);break}case"paragraph":{i+=this.renderer.paragraph(o);break}case"text":{i+=this.renderer.text(o);break}default:{let a='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return i}parseInline(e,i=this.renderer){this.renderer.parser=this;let s="";for(let n=0;n<e.length;n++){let o=e[n];if(this.options.extensions?.renderers?.[o.type]){let l=this.options.extensions.renderers[o.type].call({parser:this},o);if(l!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(o.type)){s+=l||"";continue}}let a=o;switch(a.type){case"escape":{s+=i.text(a);break}case"html":{s+=i.html(a);break}case"link":{s+=i.link(a);break}case"image":{s+=i.image(a);break}case"checkbox":{s+=i.checkbox(a);break}case"strong":{s+=i.strong(a);break}case"em":{s+=i.em(a);break}case"codespan":{s+=i.codespan(a);break}case"br":{s+=i.br(a);break}case"del":{s+=i.del(a);break}case"text":{s+=i.text(a);break}default:{let l='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return s}},Ki=class{options;block;constructor(t){this.options=t||hi}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?Rt.lex:Rt.lexInline}provideParser(t=this.block){return t?Nt.parse:Nt.parseInline}},Mc=class{defaults=ga();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Nt;Renderer=Zs;TextRenderer=Sa;Lexer=Rt;Tokenizer=Js;Hooks=Ki;constructor(...t){this.use(...t)}walkTokens(t,e){let i=[];for(let s of t)switch(i=i.concat(e.call(this,s)),s.type){case"table":{let n=s;for(let o of n.header)i=i.concat(this.walkTokens(o.tokens,e));for(let o of n.rows)for(let a of o)i=i.concat(this.walkTokens(a.tokens,e));break}case"list":{let n=s;i=i.concat(this.walkTokens(n.items,e));break}default:{let n=s;this.defaults.extensions?.childTokens?.[n.type]?this.defaults.extensions.childTokens[n.type].forEach(o=>{let a=n[o].flat(1/0);i=i.concat(this.walkTokens(a,e))}):n.tokens&&(i=i.concat(this.walkTokens(n.tokens,e)))}}return i}use(...t){let e=this.defaults.extensions||{renderers:{},childTokens:{}};return t.forEach(i=>{let s={...i};if(s.async=this.defaults.async||s.async||!1,i.extensions&&(i.extensions.forEach(n=>{if(!n.name)throw new Error("extension name required");if("renderer"in n){let o=e.renderers[n.name];o?e.renderers[n.name]=function(...a){let l=n.renderer.apply(this,a);return l===!1&&(l=o.apply(this,a)),l}:e.renderers[n.name]=n.renderer}if("tokenizer"in n){if(!n.level||n.level!=="block"&&n.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=e[n.level];o?o.unshift(n.tokenizer):e[n.level]=[n.tokenizer],n.start&&(n.level==="block"?e.startBlock?e.startBlock.push(n.start):e.startBlock=[n.start]:n.level==="inline"&&(e.startInline?e.startInline.push(n.start):e.startInline=[n.start]))}"childTokens"in n&&n.childTokens&&(e.childTokens[n.name]=n.childTokens)}),s.extensions=e),i.renderer){let n=this.defaults.renderer||new Zs(this.defaults);for(let o in i.renderer){if(!(o in n))throw new Error(`renderer '${o}' does not exist`);if(["options","parser"].includes(o))continue;let a=o,l=i.renderer[a],c=n[a];n[a]=(...u)=>{let p=l.apply(n,u);return p===!1&&(p=c.apply(n,u)),p||""}}s.renderer=n}if(i.tokenizer){let n=this.defaults.tokenizer||new Js(this.defaults);for(let o in i.tokenizer){if(!(o in n))throw new Error(`tokenizer '${o}' does not exist`);if(["options","rules","lexer"].includes(o))continue;let a=o,l=i.tokenizer[a],c=n[a];n[a]=(...u)=>{let p=l.apply(n,u);return p===!1&&(p=c.apply(n,u)),p}}s.tokenizer=n}if(i.hooks){let n=this.defaults.hooks||new Ki;for(let o in i.hooks){if(!(o in n))throw new Error(`hook '${o}' does not exist`);if(["options","block"].includes(o))continue;let a=o,l=i.hooks[a],c=n[a];Ki.passThroughHooks.has(o)?n[a]=u=>{if(this.defaults.async&&Ki.passThroughHooksRespectAsync.has(o))return(async()=>{let g=await l.call(n,u);return c.call(n,g)})();let p=l.call(n,u);return c.call(n,p)}:n[a]=(...u)=>{if(this.defaults.async)return(async()=>{let g=await l.apply(n,u);return g===!1&&(g=await c.apply(n,u)),g})();let p=l.apply(n,u);return p===!1&&(p=c.apply(n,u)),p}}s.hooks=n}if(i.walkTokens){let n=this.defaults.walkTokens,o=i.walkTokens;s.walkTokens=function(a){let l=[];return l.push(o.call(this,a)),n&&(l=l.concat(n.call(this,a))),l}}this.defaults={...this.defaults,...s}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return Rt.lex(t,e??this.defaults)}parser(t,e){return Nt.parse(t,e??this.defaults)}parseMarkdown(t){return(e,i)=>{let s={...i},n={...this.defaults,...s},o=this.onError(!!n.silent,!!n.async);if(this.defaults.async===!0&&s.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(n.hooks&&(n.hooks.options=n,n.hooks.block=t),n.async)return(async()=>{let a=n.hooks?await n.hooks.preprocess(e):e,l=await(n.hooks?await n.hooks.provideLexer(t):t?Rt.lex:Rt.lexInline)(a,n),c=n.hooks?await n.hooks.processAllTokens(l):l;n.walkTokens&&await Promise.all(this.walkTokens(c,n.walkTokens));let u=await(n.hooks?await n.hooks.provideParser(t):t?Nt.parse:Nt.parseInline)(c,n);return n.hooks?await n.hooks.postprocess(u):u})().catch(o);try{n.hooks&&(e=n.hooks.preprocess(e));let a=(n.hooks?n.hooks.provideLexer(t):t?Rt.lex:Rt.lexInline)(e,n);n.hooks&&(a=n.hooks.processAllTokens(a)),n.walkTokens&&this.walkTokens(a,n.walkTokens);let l=(n.hooks?n.hooks.provideParser(t):t?Nt.parse:Nt.parseInline)(a,n);return n.hooks&&(l=n.hooks.postprocess(l)),l}catch(a){return o(a)}}}onError(t,e){return i=>{if(i.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let s="<p>An error occurred:</p><pre>"+Zt(i.message+"",!0)+"</pre>";return e?Promise.resolve(s):s}if(e)return Promise.reject(i);throw i}}},ii=new Mc;function q(t,e){return ii.parse(t,e)}q.options=q.setOptions=function(t){return ii.setOptions(t),q.defaults=ii.defaults,yc(q.defaults),q};q.getDefaults=ga;q.defaults=hi;q.use=function(...t){return ii.use(...t),q.defaults=ii.defaults,yc(q.defaults),q};q.walkTokens=function(t,e){return ii.walkTokens(t,e)};q.parseInline=ii.parseInline;q.Parser=Nt;q.parser=Nt.parse;q.Renderer=Zs;q.TextRenderer=Sa;q.Lexer=Rt;q.lexer=Rt.lex;q.Tokenizer=Js;q.Hooks=Ki;q.parse=q;q.options;q.setOptions;q.use;q.walkTokens;q.parseInline;Nt.parse;Rt.lex;const Nu=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Bu=new Mc({gfm:!0,renderer:{html(t){return Nu(t.text)}}}),Fu=new Set(["p","br","hr","strong","b","em","i","del","s","code","pre","kbd","sup","sub","h1","h2","h3","h4","h5","h6","ul","ol","li","blockquote","a","img","table","thead","tbody","tr","th","td","input","span"]),ju=new Set(["script","style","iframe","object","embed","template","noscript","svg","math","form","textarea","select","button"]),Uu=/^(https?:|mailto:|\/|#|\.{0,2}\/)/i,Hu=/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);)/i;function qu(t){const e=t.tagName.toLowerCase();for(const i of Array.from(t.attributes)){const s=i.name.toLowerCase(),n=i.value.trim();let o=!1;e==="a"&&s==="href"?o=Uu.test(n):e==="a"&&s==="title"?o=!0:e==="img"&&s==="src"?o=Hu.test(n):e==="img"&&(s==="alt"||s==="title")?o=!0:e==="ol"&&s==="start"?o=/^\d+$/.test(n):(e==="th"||e==="td")&&s==="align"?o=/^(left|right|center)$/.test(n):e==="code"&&s==="class"?o=/^language-[\w+-]+$/.test(n):e==="input"&&(s==="type"||s==="checked"||s==="disabled")&&(o=s!=="type"||n==="checkbox"),o||t.removeAttribute(i.name)}e==="a"&&!(t.getAttribute("href")??"").startsWith("#/")&&(t.setAttribute("target","_blank"),t.setAttribute("rel","noopener noreferrer")),e==="input"&&t.setAttribute("disabled","")}function zu(t){const e=document.createElement("template");e.innerHTML=t;const i=s=>{for(const n of Array.from(s.children)){const o=n.tagName.toLowerCase();if(ju.has(o)){n.remove();continue}if(i(n),!Fu.has(o)||o==="input"&&n.getAttribute("type")!=="checkbox"){n.replaceWith(...Array.from(n.childNodes));continue}qu(n)}};return i(e.content),e.innerHTML}function Ta(t){return zu(Bu.parse(t,{async:!1}))}const fr=t=>Array.from(t.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu),e=>({value:e[0].toLowerCase(),start:e.index,end:e.index+e[0].length})),Ku=(t,e)=>{const i=t.toLowerCase().indexOf(e.toLowerCase());return i<0?null:{start:i,end:i+e.length}};function Pc(t,e){if(!t.trim())return null;const i=e.trim().replace(/^\s*["“]|["”]\s*$/g,"");if(i.length<4)return null;const s=i.split(/(?:\.{3}|…)/).map(n=>n.trim()).filter(n=>n.length>=4).sort((n,o)=>o.length-n.length);for(const n of s.length?s:[i]){const o=Ku(t,n);if(o)return o;const a=fr(n);if(a.length<2)continue;const l=fr(t);for(let c=0;c<=l.length-a.length;c++){let u=!0;for(let f=0;f<a.length;f++)if(l[c+f]?.value!==a[f]?.value){u=!1;break}const p=l[c],g=l[c+a.length-1];if(u&&p&&g)return{start:p.start,end:g.end}}}return null}var Wu=Object.defineProperty,Gu=Object.getOwnPropertyDescriptor,Ai=(t,e,i,s)=>{for(var n=s>1?void 0:s?Gu(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Wu(e,i,n),n};function Vu(t){if(!t)return;const e=document.createElement("div");e.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);cursor:zoom-out;padding:2rem;opacity:0;transition:opacity .12s ease;";const i=document.createElement("img");i.src=t,i.style.cssText="max-width:95vw;max-height:95vh;object-fit:contain;border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.5);",e.appendChild(i);const s=()=>{e.remove(),document.removeEventListener("keydown",n)},n=o=>{o.key==="Escape"&&s()};e.addEventListener("click",s),document.addEventListener("keydown",n),document.body.appendChild(e),requestAnimationFrame(()=>{e.style.opacity="1"})}let si=class extends D{constructor(){super(...arguments),this.chatRole="user",this.content="",this.attachments=[],this.pending=!1,this.publisherReferences=!1,this.referenceFrame=null}disconnectedCallback(){super.disconnectedCallback(),this.referenceFrame!=null&&cancelAnimationFrame(this.referenceFrame)}updated(){this.referenceFrame!=null&&cancelAnimationFrame(this.referenceFrame),this.referenceFrame=requestAnimationFrame(()=>{this.referenceFrame=null,this.markPublisherReferences()})}markPublisherReferences(){const t=this.querySelector(".chat-md");if(!t)return;for(const n of Array.from(t.querySelectorAll(".chat-draft-ref")))n.replaceWith(document.createTextNode(n.textContent??""));if(t.normalize(),!this.publisherReferences||this.chatRole!=="mentor")return;const e=document.querySelector("publisher-editor textarea[data-draft-body]")?.value??"";if(!e)return;const i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest("a, code, pre, .chat-draft-ref")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),s=[];for(;i.nextNode();)s.push(i.currentNode);for(const n of s){const o=n.data,a=Array.from(o.matchAll(/["“]([^"“”\n]{4,320})["”]/g)).filter(u=>u[1]&&Pc(e,u[1]));if(!a.length)continue;const l=document.createDocumentFragment();let c=0;for(const u of a){const p=u.index??0;l.append(o.slice(c,p));const g=document.createElement("span");g.className="chat-draft-ref";const f=u[1];f&&(g.dataset.publisherReference=f,g.tabIndex=0,g.setAttribute("role","link"),g.setAttribute("aria-label",`Show “${f}” in the Publisher draft`),g.title="Show this in the draft",g.textContent=u[0],l.append(g),c=p+u[0].length)}l.append(o.slice(c)),n.replaceWith(l)}}sendSuggestion(t){const i=(t instanceof Element?t.closest('a[href="#ask"]'):null)?.textContent?.trim();return i?(document.dispatchEvent(new CustomEvent("mana-chat-ask",{detail:{text:i}})),!0):!1}openPublisherReference(t){const i=(t instanceof Element?t.closest(".chat-draft-ref"):null)?.dataset.publisherReference;return i?(document.dispatchEvent(new CustomEvent("publisher-reference",{detail:{text:i}})),!0):!1}renderBody(){return this.content?this.chatRole==="mentor"?r`<div class="chat-md">${tt(Ta(this.content))}</div>`:r`<span class="whitespace-pre-wrap break-words">${this.content}</span>`:this.chatRole==="mentor"&&this.pending?r`<span
          class="thinking inline-flex items-center gap-1 text-muted"
          aria-label="Mana is thinking"
          role="status"
        >
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
        </span>`:""}renderAttachments(){return this.attachments?.length?r`
      <div class="mt-2 flex flex-wrap gap-2">
        ${this.attachments.map(t=>r`
            <img
              src="${t.url}"
              loading="lazy"
              class="max-h-48 rounded-lg border border-line cursor-zoom-in"
              alt=""
              @click=${()=>Vu(t.url)}
            />
          `)}
      </div>
    `:null}render(){return this.chatRole==="mentor"?r`
        <div class="text-ink text-base leading-[1.65] max-w-full min-w-0 break-words"
          @click=${t=>{(this.sendSuggestion(t.target)||this.openPublisherReference(t.target))&&t.preventDefault()}}
          @keydown=${t=>{(t.key==="Enter"||t.key===" ")&&this.openPublisherReference(t.target)&&t.preventDefault()}}>
          ${this.renderBody()}
          ${this.renderAttachments()}
        </div>
      `:this.chatRole==="error"?r`
        <div class="text-red-500 text-base leading-[1.6] italic">
          ${this.renderBody()}
        </div>
      `:r`
      <div class="flex flex-col items-end">
        <div class="chat-user-bubble px-4 py-2.5 rounded-2xl max-w-[85%] text-base leading-[1.6]">
          ${this.renderBody()}
          ${this.renderAttachments()}
        </div>
      </div>
    `}};Ai([v()],si.prototype,"chatRole",2);Ai([v()],si.prototype,"content",2);Ai([v({type:Array})],si.prototype,"attachments",2);Ai([v({type:Boolean})],si.prototype,"pending",2);Ai([v({type:Boolean})],si.prototype,"publisherReferences",2);si=Ai([T("chat-message")],si);var Yu=Object.defineProperty,Qu=Object.getOwnPropertyDescriptor,kn=(t,e,i,s)=>{for(var n=s>1?void 0:s?Qu(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Yu(e,i,n),n};function Xu(t){return new Date(t*1e3).toLocaleString("en-US",{timeZone:ic(),weekday:"short",month:"short",day:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).replace(/(\d), (\d{4}),/,"$1 $2")}let Vi=class extends D{constructor(){super(...arguments),this.live=[],this.pending=[],this.prevThreadId=null,this.liveMentorId=null,this.frozenMessages=null,this.onUserSend=t=>{const e=t.detail;if(!e)return;const i=`live_user_${Date.now()}`,s=`live_mentor_${Date.now()}`;this.liveMentorId=s,this.frozenMessages||(this.frozenMessages=m.getState().messages),this.live=[...this.live,{id:i,role:"user",content:e.text,attachments:e.attachments.map(n=>({url:n.url}))},{id:s,role:"mentor",content:"",attachments:[]}],e.liveDetail.append=n=>this.appendToMentor(s,n),e.liveDetail.finalize=()=>{this.liveMentorId=null},this.updateComplete.then(()=>this.scrollToBottom())},this.onQueueAdd=t=>{const e=t.detail;e&&(this.pending=[...this.pending,{id:e.id,text:e.text,attachments:e.attachments??[]}],this.updateComplete.then(()=>this.scrollToBottom()))},this.onQueueRemove=t=>{const e=t.detail?.id;e&&(this.pending=this.pending.filter(i=>i.id!==e))},this.onQueueClear=()=>{this.pending=[]},this.onSlashMessage=t=>{const e=t.detail;if(!e)return;const i=`slash_user_${Date.now()}`,s=`slash_mentor_${Date.now()}`;this.frozenMessages||(this.frozenMessages=m.getState().messages),this.live=[...this.live,{id:i,role:"user",content:e.user,attachments:[]},{id:s,role:"mentor",content:e.mentor,attachments:[]}],this.updateComplete.then(()=>this.scrollToBottom())}}appendToMentor(t,e){this.live=this.live.map(s=>s.id===t?{...s,content:s.content+e}:s);const i=this.renderRoot.querySelector(`chat-message[data-live-id="${t}"]`);i&&(i.content=(i.content||"")+e),requestAnimationFrame(()=>this.scrollToBottom())}scrollToBottom(){const t=this.scroller;t&&(t.scrollTop=t.scrollHeight)}createRenderRoot(){const t=super.createRenderRoot();return this.style.display="block",t}connectedCallback(){super.connectedCallback(),this.unsubMessages=U(this,m,t=>t.messages),this.unsubCurrent=U(this,m,t=>t.currentThreadId),this.unsubThreads=U(this,m,t=>t.threads),this.unsubMode=U(this,m,t=>t.rightPaneMode),this.prevThreadId=m.getState().currentThreadId,m.subscribe((t,e)=>{t.messages!==e.messages&&(this.liveMentorId||(this.live=[],this.frozenMessages=null)),t.currentThreadId!==this.prevThreadId&&(this.prevThreadId=t.currentThreadId,this.live=[],this.pending=[],this.liveMentorId=null,this.frozenMessages=null)}),document.addEventListener("user-send",this.onUserSend),document.addEventListener("slash-message",this.onSlashMessage),document.addEventListener("queue-add",this.onQueueAdd),document.addEventListener("queue-remove",this.onQueueRemove),document.addEventListener("queue-clear",this.onQueueClear)}disconnectedCallback(){super.disconnectedCallback(),this.unsubMessages?.(),this.unsubCurrent?.(),this.unsubThreads?.(),this.unsubMode?.(),document.removeEventListener("user-send",this.onUserSend),document.removeEventListener("slash-message",this.onSlashMessage),document.removeEventListener("queue-add",this.onQueueAdd),document.removeEventListener("queue-remove",this.onQueueRemove),document.removeEventListener("queue-clear",this.onQueueClear)}updated(){requestAnimationFrame(()=>this.scrollToBottom())}extractAttachments(t){const e=t.tool_calls;return e&&Array.isArray(e.attachments)?e.attachments:[]}mapRole(t){return t.role==="user"?"user":(t.role==="mentor","mentor")}render(){const t=m.getState(),{threads:e,currentThreadId:i}=t,s=this.frozenMessages??t.messages;Vl[aa(t)];const n=i?e.find(o=>o.id===i)??null:null;return r`
      <div class="h-full flex flex-col min-h-0">
        <div
          data-scroll
          class="flex-1 overflow-y-auto px-1 sm:px-4 py-3 min-h-0"
          style="scrollbar-gutter: stable;"
        >
          <!-- Inner column is at least the height of the scroller and uses
               justify-end. Short threads (1-2 messages) get anchored to the
               bottom against the composer (no big white gap on mobile).
               When messages overflow, this column just grows past min-h-full
               and scrolls normally — same pattern ChatGPT/Claude.ai use. -->
          <!-- Reading column: centered, capped at ~736px so a wide window
               doesn't stretch lines edge to edge. Same cap as the composer. -->
          <div class="chat-column min-h-full flex flex-col justify-end gap-7">
            ${n&&s.length?r`<div class="text-center text-xs text-muted -mb-3"><span class="mana-chat-day">${Xu(n.started_at)}</span></div>`:null}
            ${s.length?null:r`<chat-message class="block" .chatRole=${"mentor"} .content=${Je?.greeting??""}></chat-message>`}
            ${s.map(o=>r`
              <chat-message
                class="block"
                data-row-key=${`chat:${o.id}`}
                data-mana-thread=${i}
                .chatRole=${this.mapRole(o)}
                .content=${o.content}
                .attachments=${this.extractAttachments(o)}
                .publisherReferences=${t.rightPaneMode==="publisher"}
              ></chat-message>
            `)}
            ${this.live.map(o=>r`
                <chat-message
                  data-live-id=${o.id}
                  .chatRole=${o.role}
                  .content=${o.content}
                  .attachments=${o.attachments}
                  .pending=${o.role==="mentor"}
                  .publisherReferences=${t.rightPaneMode==="publisher"}
                ></chat-message>
              `)}
            ${this.pending.map(o=>r`
                <div class="opacity-50">
                  <chat-message
                    .chatRole=${"user"}
                    .content=${o.text}
                    .attachments=${o.attachments}
                    .publisherReferences=${t.rightPaneMode==="publisher"}
                  ></chat-message>
                </div>
              `)}
          </div>
        </div>
      </div>
    `}};kn([h()],Vi.prototype,"live",2);kn([h()],Vi.prototype,"pending",2);kn([Q("[data-scroll]")],Vi.prototype,"scroller",2);Vi=kn([T("chat-pane")],Vi);async function*Ac(t){{const{SITE:o}=await It(async()=>{const{SITE:a}=await import("./site-CNfW0BeJ.js").then(l=>l.s);return{SITE:a}},__vite__mapDeps([0,1,2]));if(o){yield*o.chat(t);return}}const e=await fetch("/api/chat",{method:"POST",headers:{"content-type":"application/json",accept:"text/event-stream"},body:JSON.stringify({threadId:t.threadId??null,message:t.message,attachments:t.attachments||[],kind:t.kind||"chat",persona:t.persona,view:t.view,voice:t.voice===!0}),signal:t.signal});if(!e.ok||!e.body){let o=`${e.status} ${e.statusText}`;try{const a=await e.json();a&&typeof a=="object"&&"message"in a?o=String(a.message):a&&typeof a=="object"&&"error"in a&&(o=String(a.error))}catch{}yield{type:"error",error:o};return}const i=e.body.getReader(),s=new TextDecoder;let n="";try{for(;;){const{done:o,value:a}=await i.read();if(o)break;n+=s.decode(a,{stream:!0});let l;for(;(l=n.indexOf(`

`))!==-1;){const c=n.slice(0,l);n=n.slice(l+2);const u=Ju(c);u&&(yield u)}}}finally{try{i.releaseLock()}catch{}}}function Ju(t){let e="message";const i=[];for(const o of t.split(`
`))!o||o.startsWith(":")||(o.startsWith("event:")?e=o.slice(6).trim():o.startsWith("data:")&&i.push(o.slice(5).trimStart()));if(!i.length)return null;const s=i.join(`
`);let n;try{n=JSON.parse(s)}catch(o){return console.warn("[sse] malformed frame",e,s,o),null}return Zu(e,n)}function Zu(t,e){const i=e&&typeof e=="object"?e:{};switch(t){case"thread":return{type:"thread",threadId:Number(i.threadId)};case"text":return{type:"text",text:String(i.text??"")};case"ops":return{type:"ops",action:i};case"error":return{type:"error",error:String(i.error??"unknown")};case"done":return{type:"done",tokensIn:typeof i.tokensIn=="number"?i.tokensIn:null,tokensOut:typeof i.tokensOut=="number"?i.tokensOut:null,cacheRead:typeof i.cacheRead=="number"?i.cacheRead:null,cacheCreate:typeof i.cacheCreate=="number"?i.cacheCreate:null,contextTokens:typeof i.contextTokens=="number"?i.contextTokens:null,startTokens:typeof i.startTokens=="number"?i.startTokens:null,contextWindow:typeof i.contextWindow=="number"?i.contextWindow:null};default:return null}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const tn=bn(class extends vn{constructor(t){if(super(t),t.type!==na.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in e)e[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(e)}const i=t.element.classList;for(const s of this.st)s in e||(i.remove(s),this.st.delete(s));for(const s in e){const n=!!e[s];n===this.st.has(s)||this.nt?.has(s)||(n?(i.add(s),this.st.add(s)):(i.remove(s),this.st.delete(s)))}return oa}});var tp=Object.defineProperty,ep=Object.getOwnPropertyDescriptor,Dt=(t,e,i,s)=>{for(var n=s>1?void 0:s?ep(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&tp(e,i,n),n};let bt=class extends je{constructor(){super(...arguments),this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}render(){const t=!!this.href,e=tn({button:!0,[`button--${this.variant}`]:!0,[`button--${this.size}`]:!0,"button--caret":this.caret,"button--disabled":this.disabled,"button--loading":this.loading,"button--pill":this.pill,"button--circle":this.circle}),i=r`
      <span class="button__prefix"><slot name="prefix"></slot></span>
      <slot></slot>
      <span class="button__suffix"><slot name="suffix"></slot></span>
    `;return t?r`<a
        class=${e}
        href=${this.disabled?"javascript:void(0)":this.href}
        target=${this.target??"_self"}
        rel=${this.target?this.rel:""}
        role="button"
        aria-disabled=${this.disabled?"true":"false"}
        >${i}</a
      >`:r`<button
      class=${e}
      type=${this.type}
      name=${this.name}
      value=${this.value}
      ?disabled=${this.disabled}
    >
      ${i}
    </button>`}};bt.styles=Fe`
    :host {
      display: inline-block;
      box-sizing: border-box;
    }
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5em;
      border: 1px solid var(--sc-button-border, #d1d5db);
      border-radius: var(--sc-button-radius, 6px);
      background: var(--sc-button-bg, #ffffff);
      color: var(--sc-button-color, #111827);
      font: inherit;
      font-weight: 500;
      line-height: 1;
      cursor: pointer;
      user-select: none;
      transition:
        background-color 120ms ease,
        border-color 120ms ease,
        color 120ms ease,
        box-shadow 120ms ease;
      padding: 0.5em 0.9em;
    }
    .button:hover:not(.button--disabled) {
      background: var(--sc-button-bg-hover, #f3f4f6);
    }
    .button:focus-visible {
      outline: 2px solid var(--sc-button-focus, #2563eb);
      outline-offset: 2px;
    }
    .button--small {
      font-size: 12px;
      padding: 0.35em 0.7em;
    }
    .button--medium {
      font-size: 14px;
    }
    .button--large {
      font-size: 16px;
      padding: 0.6em 1.1em;
    }
    .button--primary {
      background: var(--sc-primary, #2563eb);
      border-color: var(--sc-primary, #2563eb);
      color: #ffffff;
    }
    .button--primary:hover:not(.button--disabled) {
      background: var(--sc-primary-hover, #1d4ed8);
    }
    .button--success {
      background: #16a34a;
      border-color: #16a34a;
      color: #ffffff;
    }
    .button--warning {
      background: #d97706;
      border-color: #d97706;
      color: #ffffff;
    }
    .button--danger {
      background: #dc2626;
      border-color: #dc2626;
      color: #ffffff;
    }
    .button--neutral {
      background: #374151;
      border-color: #374151;
      color: #ffffff;
    }
    .button--text {
      background: transparent;
      border-color: transparent;
      color: var(--sc-primary, #2563eb);
    }
    .button--text:hover:not(.button--disabled) {
      background: rgba(37, 99, 235, 0.08);
    }
    .button--pill {
      border-radius: 9999px;
    }
    .button--circle {
      border-radius: 9999px;
      padding: 0.5em;
      aspect-ratio: 1 / 1;
    }
    .button--caret::after {
      content: "";
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid currentColor;
      margin-left: 0.25em;
    }
    .button--loading {
      cursor: wait;
    }
    .button--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .button__prefix,
    .button__suffix {
      display: inline-flex;
      align-items: center;
    }
  `;Dt([v({reflect:!0})],bt.prototype,"variant",2);Dt([v({reflect:!0})],bt.prototype,"size",2);Dt([v({type:Boolean,reflect:!0})],bt.prototype,"caret",2);Dt([v({type:Boolean,reflect:!0})],bt.prototype,"disabled",2);Dt([v({type:Boolean,reflect:!0})],bt.prototype,"loading",2);Dt([v({type:Boolean,reflect:!0})],bt.prototype,"pill",2);Dt([v({type:Boolean,reflect:!0})],bt.prototype,"circle",2);Dt([v()],bt.prototype,"type",2);Dt([v()],bt.prototype,"name",2);Dt([v()],bt.prototype,"value",2);Dt([v()],bt.prototype,"href",2);Dt([v()],bt.prototype,"target",2);Dt([v()],bt.prototype,"rel",2);bt=Dt([T("sc-button")],bt);var ip=Object.defineProperty,sp=Object.getOwnPropertyDescriptor,ui=(t,e,i,s)=>{for(var n=s>1?void 0:s?sp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&ip(e,i,n),n};let we=class extends je{constructor(){super(...arguments),this.open=!1,this.placement="bottom-start",this.distance=4,this.stayOpenOnSelect=!1,this.disabled=!1,this.onTriggerClick=t=>{t.stopPropagation(),this.toggle()},this.onDocMouseDown=t=>{this.open&&(this.contains(t.target)||this.hide())},this.onDocKeydown=t=>{this.open&&t.key==="Escape"&&this.hide()},this.onSelect=()=>{this.stayOpenOnSelect||this.hide()}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocMouseDown),document.addEventListener("keydown",this.onDocKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocMouseDown),document.removeEventListener("keydown",this.onDocKeydown)}show(){this.disabled||this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0})),queueMicrotask(()=>this.dispatchEvent(new CustomEvent("sc-after-show",{bubbles:!0,composed:!0}))))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})),queueMicrotask(()=>this.dispatchEvent(new CustomEvent("sc-after-hide",{bubbles:!0,composed:!0}))))}toggle(){this.open?this.hide():this.show()}render(){return r`
      <sc-popup
        ?active=${this.open}
        placement=${this.placement}
        distance=${this.distance}
      >
        <span
          slot="anchor"
          @click=${this.onTriggerClick}
          style="display:inline-flex"
        >
          <slot name="trigger"></slot>
        </span>
        <div class="panel" @sc-select=${this.onSelect}>
          <slot></slot>
        </div>
      </sc-popup>
    `}};we.styles=Fe`
    :host {
      display: inline-block;
    }
  `;ui([v({type:Boolean,reflect:!0})],we.prototype,"open",2);ui([v()],we.prototype,"placement",2);ui([v({type:Number})],we.prototype,"distance",2);ui([v({type:Boolean,attribute:"stay-open-on-select"})],we.prototype,"stayOpenOnSelect",2);ui([v({type:Boolean})],we.prototype,"disabled",2);ui([Q("sc-popup")],we.prototype,"popup",2);we=ui([T("sc-dropdown")],we);var np=Object.getOwnPropertyDescriptor,op=(t,e,i,s)=>{for(var n=s>1?void 0:s?np(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=a(n)||n);return n};let No=class extends je{constructor(){super(...arguments),this.onClick=t=>{const e=t.composedPath().find(i=>i.tagName?.toLowerCase()==="sc-menu-item");!e||e.disabled||this.dispatchEvent(new CustomEvent("sc-select",{bubbles:!0,composed:!0,detail:{item:e}}))},this.onKeydown=t=>{const e=this.items().filter(n=>!n.disabled);if(!e.length)return;const i=document.activeElement,s=i?e.indexOf(i):-1;t.key==="ArrowDown"?(t.preventDefault(),e[(s+1)%e.length]?.focus()):t.key==="ArrowUp"?(t.preventDefault(),e[(s-1+e.length)%e.length]?.focus()):(t.key==="Enter"||t.key===" ")&&i&&i.tagName.toLowerCase()==="sc-menu-item"&&(t.preventDefault(),i.click())}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","menu"),this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.onClick),this.removeEventListener("keydown",this.onKeydown)}items(){return Array.from(this.querySelectorAll("sc-menu-item"))}render(){return r`<slot></slot>`}};No.styles=Fe`
    :host {
      display: block;
      background: var(--sc-menu-bg, #ffffff);
      border: 1px solid var(--sc-menu-border, #e5e7eb);
      border-radius: var(--sc-menu-radius, 6px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
      padding: 4px;
      min-width: 160px;
    }
  `;No=op([T("sc-menu")],No);var ap=Object.defineProperty,rp=Object.getOwnPropertyDescriptor,rs=(t,e,i,s)=>{for(var n=s>1?void 0:s?rp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&ap(e,i,n),n};let ni=class extends je{constructor(){super(...arguments),this.type="normal",this.value="",this.checked=!1,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","menuitem"),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0")}render(){return r`
      <span class="check" aria-hidden="true"></span>
      <slot name="prefix"></slot>
      <span class="label"><slot></slot></span>
      <slot name="suffix"></slot>
    `}};ni.styles=Fe`
    :host {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      line-height: 1.3;
      color: var(--sc-menu-color, #111827);
      outline: none;
    }
    :host(:hover:not([disabled])),
    :host(:focus-visible:not([disabled])) {
      background: var(--sc-menu-hover, #f3f4f6);
    }
    :host([disabled]) {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .label {
      flex: 1;
    }
    .check {
      width: 12px;
      display: inline-block;
      text-align: center;
    }
    :host([type="checkbox"]) .check::before {
      content: "";
    }
    :host([type="checkbox"][checked]) .check::before {
      content: "✓";
    }
  `;rs([v({reflect:!0})],ni.prototype,"type",2);rs([v({reflect:!0})],ni.prototype,"value",2);rs([v({type:Boolean,reflect:!0})],ni.prototype,"checked",2);rs([v({type:Boolean,reflect:!0})],ni.prototype,"disabled",2);ni=rs([T("sc-menu-item")],ni);var lp=Object.defineProperty,cp=Object.getOwnPropertyDescriptor,nt=(t,e,i,s)=>{for(var n=s>1?void 0:s?cp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&lp(e,i,n),n};let G=class extends je{constructor(){super(...arguments),this.value="",this.type="text",this.size="medium",this.placeholder="",this.label="",this.helpText="",this.name="",this.disabled=!1,this.readonly=!1,this.required=!1,this.clearable=!1,this.passwordToggle=!1,this.autocomplete="",this.pattern="",this.passwordVisible=!1,this.onInput=t=>{this.value=t.target.value,this.dispatchEvent(new CustomEvent("sc-input",{bubbles:!0,composed:!0}))},this.onChange=()=>{this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))},this.onFocus=()=>this.dispatchEvent(new CustomEvent("sc-focus",{bubbles:!0,composed:!0})),this.onBlur=()=>this.dispatchEvent(new CustomEvent("sc-blur",{bubbles:!0,composed:!0})),this.onClear=()=>{this.value="",this.dispatchEvent(new CustomEvent("sc-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-input",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))}}focus(t){this.input?.focus(t)}blur(){this.input?.blur()}select(){this.input?.select()}render(){const t=this.type==="password"&&this.passwordVisible?"text":this.type;return r`
      <div class="form-control">
        ${this.label?r`<label class="label" @click=${()=>this.focus()}
              >${this.label}</label
            >`:null}
        <div
          class=${tn({input:!0,[`input--${this.size}`]:!0,"input--disabled":this.disabled})}
        >
          <slot name="prefix"></slot>
          <input
            .value=${this.value}
            type=${t}
            placeholder=${this.placeholder}
            name=${this.name}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            autocomplete=${this.autocomplete}
            minlength=${this.minlength??""}
            maxlength=${this.maxlength??""}
            pattern=${this.pattern}
            @input=${this.onInput}
            @change=${this.onChange}
            @focus=${this.onFocus}
            @blur=${this.onBlur}
          />
          ${this.clearable&&this.value&&!this.disabled?r`<button
                type="button"
                class="icon-btn"
                aria-label="Clear"
                @click=${this.onClear}
              >
                &times;
              </button>`:null}
          ${this.type==="password"&&this.passwordToggle?r`<button
                type="button"
                class="icon-btn"
                aria-label="Toggle visibility"
                @click=${()=>this.passwordVisible=!this.passwordVisible}
              >
                ${this.passwordVisible?"🙈":"👁"}
              </button>`:null}
          <slot name="suffix"></slot>
        </div>
        ${this.helpText?r`<small class="help-text">${this.helpText}</small>`:null}
      </div>
    `}};G.styles=Fe`
    :host {
      display: block;
    }
    .form-control {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .label {
      font-size: 13px;
      color: var(--sc-input-label, #374151);
    }
    .help-text {
      font-size: 12px;
      color: var(--sc-input-help, #6b7280);
    }
    .input {
      display: flex;
      align-items: center;
      gap: 6px;
      border: 1px solid var(--sc-input-border, #d1d5db);
      border-radius: 6px;
      background: var(--sc-input-bg, #ffffff);
      padding: 0 8px;
      transition: border-color 120ms ease, box-shadow 120ms ease;
    }
    .input--small {
      min-height: 28px;
      font-size: 12px;
    }
    .input--medium {
      min-height: 34px;
      font-size: 14px;
    }
    .input--large {
      min-height: 40px;
      font-size: 16px;
    }
    .input:focus-within {
      border-color: var(--sc-primary, #2563eb);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
    }
    .input--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      color: inherit;
      font: inherit;
      padding: 4px 0;
      min-width: 0;
    }
    .icon-btn {
      border: none;
      background: none;
      cursor: pointer;
      padding: 2px 4px;
      color: inherit;
      opacity: 0.6;
    }
    .icon-btn:hover {
      opacity: 1;
    }
  `;nt([v()],G.prototype,"value",2);nt([v()],G.prototype,"type",2);nt([v()],G.prototype,"size",2);nt([v()],G.prototype,"placeholder",2);nt([v()],G.prototype,"label",2);nt([v({attribute:"help-text"})],G.prototype,"helpText",2);nt([v()],G.prototype,"name",2);nt([v({type:Boolean,reflect:!0})],G.prototype,"disabled",2);nt([v({type:Boolean,reflect:!0})],G.prototype,"readonly",2);nt([v({type:Boolean,reflect:!0})],G.prototype,"required",2);nt([v({type:Boolean})],G.prototype,"clearable",2);nt([v({type:Boolean,attribute:"password-toggle"})],G.prototype,"passwordToggle",2);nt([v()],G.prototype,"autocomplete",2);nt([v({type:Number})],G.prototype,"minlength",2);nt([v({type:Number})],G.prototype,"maxlength",2);nt([v()],G.prototype,"pattern",2);nt([h()],G.prototype,"passwordVisible",2);nt([Q("input")],G.prototype,"input",2);G=nt([T("sc-input")],G);var dp=Object.defineProperty,hp=Object.getOwnPropertyDescriptor,Lt=(t,e,i,s)=>{for(var n=s>1?void 0:s?hp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&dp(e,i,n),n};let Et=class extends je{constructor(){super(...arguments),this.value="",this.placeholder="",this.size="medium",this.label="",this.helpText="",this.name="",this.disabled=!1,this.clearable=!1,this.open=!1,this.displayLabel="",this.onDocMouseDown=t=>{this.open&&(this.contains(t.target)||this.close())},this.onDocKeydown=t=>{this.open&&t.key==="Escape"&&(this.close(),this.combobox?.focus())},this.onListboxClick=t=>{const i=t.composedPath().find(s=>s.tagName?.toLowerCase()==="sc-option");!i||i.disabled||(this.value=i.value,this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0})),this.close(),this.combobox?.focus())},this.onClear=t=>{t.stopPropagation(),this.value="",this.dispatchEvent(new CustomEvent("sc-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))},this.onComboKeydown=t=>{(t.key==="Enter"||t.key===" "||t.key==="ArrowDown")&&(t.preventDefault(),this.open=!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocMouseDown),document.addEventListener("keydown",this.onDocKeydown),queueMicrotask(()=>this.syncSelection())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocMouseDown),document.removeEventListener("keydown",this.onDocKeydown)}updated(t){t.has("value")&&this.syncSelection()}options(){return Array.from(this.querySelectorAll("sc-option"))}syncSelection(){let t="";for(const e of this.options()){const i=e.value===this.value;e.selected=i,i&&(t=e.getTextLabel())}this.displayLabel=t}toggle(){this.disabled||(this.open=!this.open)}close(){this.open=!1}render(){const t=!!this.value;return r`
      <div class="form-control">
        ${this.label?r`<label class="label">${this.label}</label>`:null}
        <div
          class=${tn({combobox:!0,[`combobox--${this.size}`]:!0})}
          tabindex=${this.disabled?"-1":"0"}
          role="combobox"
          aria-expanded=${this.open?"true":"false"}
          aria-haspopup="listbox"
          @click=${this.toggle}
          @keydown=${this.onComboKeydown}
        >
          <span
            class=${tn({display:!0,placeholder:!t})}
          >
            ${t?this.displayLabel:this.placeholder}
          </span>
          ${this.clearable&&t?r`<button
                type="button"
                class="icon-btn"
                aria-label="Clear"
                @click=${this.onClear}
              >
                &times;
              </button>`:null}
          <span class="caret"></span>
        </div>
        ${this.open?r`<div
              class="listbox"
              role="listbox"
              @click=${this.onListboxClick}
            >
              <slot></slot>
            </div>`:r`<div hidden><slot></slot></div>`}
        ${this.helpText?r`<small class="help-text">${this.helpText}</small>`:null}
      </div>
    `}};Et.styles=Fe`
    :host {
      display: block;
      position: relative;
    }
    .form-control {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .label {
      font-size: 13px;
      color: var(--sc-input-label, #374151);
    }
    .help-text {
      font-size: 12px;
      color: var(--sc-input-help, #6b7280);
    }
    .combobox {
      display: flex;
      align-items: center;
      gap: 6px;
      border: 1px solid var(--sc-input-border, #d1d5db);
      border-radius: 6px;
      background: var(--sc-input-bg, #ffffff);
      padding: 0 8px;
      cursor: pointer;
      user-select: none;
      min-height: 34px;
      font-size: 14px;
    }
    .combobox--small {
      min-height: 28px;
      font-size: 12px;
    }
    .combobox--large {
      min-height: 40px;
      font-size: 16px;
    }
    .combobox:focus-visible {
      outline: none;
      border-color: var(--sc-primary, #2563eb);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
    }
    .display {
      flex: 1;
      padding: 4px 0;
      color: inherit;
    }
    .placeholder {
      color: #9ca3af;
    }
    .caret {
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid currentColor;
      opacity: 0.6;
    }
    .listbox {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      margin-top: 4px;
      background: var(--sc-menu-bg, #ffffff);
      border: 1px solid var(--sc-menu-border, #e5e7eb);
      border-radius: 6px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
      padding: 4px;
      z-index: 1000;
      max-height: 240px;
      overflow: auto;
    }
    .icon-btn {
      border: none;
      background: none;
      cursor: pointer;
      padding: 2px 4px;
      color: inherit;
      opacity: 0.6;
    }
    .icon-btn:hover {
      opacity: 1;
    }
  `;Lt([v()],Et.prototype,"value",2);Lt([v()],Et.prototype,"placeholder",2);Lt([v()],Et.prototype,"size",2);Lt([v()],Et.prototype,"label",2);Lt([v({attribute:"help-text"})],Et.prototype,"helpText",2);Lt([v()],Et.prototype,"name",2);Lt([v({type:Boolean,reflect:!0})],Et.prototype,"disabled",2);Lt([v({type:Boolean})],Et.prototype,"clearable",2);Lt([v({type:Boolean,reflect:!0})],Et.prototype,"open",2);Lt([h()],Et.prototype,"displayLabel",2);Lt([Q(".combobox")],Et.prototype,"combobox",2);Et=Lt([T("sc-select")],Et);var up=Object.defineProperty,pp=Object.getOwnPropertyDescriptor,ls=(t,e,i,s)=>{for(var n=s>1?void 0:s?pp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&up(e,i,n),n};let oi=class extends je{constructor(){super(...arguments),this.value="",this.disabled=!1,this.selected=!1,this.current=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option")}getTextLabel(){return(this.textContent??"").trim()}render(){return r`
      <slot name="prefix"></slot>
      <slot></slot>
      <slot name="suffix"></slot>
    `}};oi.styles=Fe`
    :host {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      cursor: pointer;
      font-size: 14px;
      border-radius: 4px;
      color: var(--sc-option-color, #111827);
    }
    :host(:hover:not([disabled])),
    :host([current]) {
      background: var(--sc-option-hover, #f3f4f6);
    }
    :host([selected]) {
      background: var(--sc-option-selected, #e0e7ff);
      font-weight: 500;
    }
    :host([disabled]) {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;ls([v()],oi.prototype,"value",2);ls([v({type:Boolean,reflect:!0})],oi.prototype,"disabled",2);ls([v({type:Boolean,reflect:!0})],oi.prototype,"selected",2);ls([v({type:Boolean,reflect:!0})],oi.prototype,"current",2);oi=ls([T("sc-option")],oi);function Ic(){return navigator.audioSession}let Wi=0,Bo="auto";function uy(){const t=Ic();t&&(Wi?Bo="playback":t.type="playback")}async function Oc(t){const e=Ic();e&&!Wi&&(Bo=e.type,e.type="play-and-record"),Wi++;const i=()=>{Wi--,e&&!Wi&&(e.type=Bo)};try{const s=await t();let n=!1;return{stream:s,close(){if(!n){n=!0;for(const o of s.getTracks())o.stop();i()}}}}catch(s){throw i(),s}}const Nn={echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},Fo="mana.mic_device_id";function _c(){try{return localStorage.getItem(Fo)??""}catch{return""}}function mp(t){try{t?localStorage.setItem(Fo,t):localStorage.removeItem(Fo)}catch{}}function fp(){return Oc(gp)}async function gp(){const t=_c();if(t){const n=await navigator.mediaDevices.getUserMedia({audio:{...Nn,deviceId:{exact:t}}}).catch(()=>null);if(n)return n}const e=await navigator.mediaDevices.getUserMedia({audio:Nn});if(!lc(e.getAudioTracks()[0]?.label??""))return e;const i=mh(await navigator.mediaDevices.enumerateDevices().catch(()=>[]));if(!i)return e;const s=await navigator.mediaDevices.getUserMedia({audio:{...Nn,deviceId:{exact:i}}}).catch(()=>null);return s?(e.getTracks().forEach(n=>n.stop()),s):e}class Lc{constructor(){this.ctx=null,this.mic=null,this.source=null,this.node=null,this.chunks=[],this.held=0,this.rate=48e3,this.opening=null,this.released=0}get active(){return!!this.ctx}start(e={}){return this.ctx?Promise.resolve():this.opening??=this.open(e).finally(()=>{this.opening=null})}async open(e){const i=this.released,s=await fp();let n;try{const a=window.AudioContext||window.webkitAudioContext;n=new a}catch(a){throw s.close(),a}if(await Promise.race([n.resume().catch(()=>{}),new Promise(a=>setTimeout(a,1e3))]),i!==this.released){s.close(),await n.close().catch(()=>{});return}this.chunks=[],this.held=0,this.rate=n.sampleRate;const o=e.keepSeconds?e.keepSeconds*n.sampleRate:1/0;this.ctx=n,this.mic=s;try{const a=this.source=n.createMediaStreamSource(s.stream),l=this.node=n.createScriptProcessor(4096,1,1),c=new hh;l.onaudioprocess=u=>{const p=new Float32Array(u.inputBuffer.getChannelData(0));for(this.chunks.push(p),this.held+=p.length;this.held-this.chunks[0].length>=o;)this.held-=this.chunks.shift().length;let g=0;for(const b of p)g+=b*b;const f=Math.sqrt(g/p.length);e.level?.(Math.min(1,f*12)),c.feed(f,p.length/n.sampleRate*1e3)&&e.pause?.()},a.connect(l),l.connect(n.destination)}catch(a){throw await this.release(),a}}async stop(e=ir){const i=this.chunks,s=this.rate,n=this.mic?.stream.getAudioTracks()[0]?.label??"";return await this.release(),gr(i,s,n,e)}snapshot(e,i=ir){if(!this.ctx)return null;const s=e*this.rate,n=[];let o=0;for(let a=this.chunks.length-1;a>=0&&o<s;a--)n.unshift(this.chunks[a]),o+=this.chunks[a].length;return gr(n,this.rate,this.mic?.stream.getAudioTracks()[0]?.label??"",i)}async cancel(){await this.release()}async release(){this.released++,this.node&&(this.node.onaudioprocess=null),this.node?.disconnect(),this.source?.disconnect(),this.mic?.close();const e=this.ctx;this.ctx=null,this.node=null,this.source=null,this.mic=null,this.chunks=[],this.held=0,await e?.close().catch(()=>{})}}function gr(t,e,i,s){const n=t.reduce((l,c)=>l+c.length,0);if(n<e*.3)return null;const o=new Float32Array(n);let a=0;for(const l of t)o.set(l,a),a+=l.length;return ph(o)?{silent:!0,mic:i}:{wav:s(uh(o,e,er),er)}}var bp=Object.defineProperty,vp=Object.getOwnPropertyDescriptor,Rc=(t,e,i,s)=>{for(var n=s>1?void 0:s?vp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&bp(e,i,n),n};let jo=class extends D{constructor(){super(...arguments),this.items=[]}onRemove(t){this.dispatchEvent(new CustomEvent("remove",{detail:{localId:t},bubbles:!0,composed:!0}))}isPdf(t){return t.file?.type==="application/pdf"||(t.dataUrl?.startsWith("data:application/pdf")??!1)||(t.url?.endsWith(".pdf")??!1)}isSheet(t){return/\.(xlsx|xls|csv)$/i.test(t.file?.name??"")||/\.(xlsx|xls|csv)$/i.test(t.url??"")}render(){return this.items.length?r`
      <div class="flex flex-wrap gap-2 px-3 py-2 border-t border-line bg-bg">
        ${this.items.map(t=>r`
            <div
              class="relative w-16 h-16 rounded border border-line overflow-hidden bg-surface ${t.uploaded?"":"opacity-60"}"
              title="${t.file?.name??(t.ephemeral?"ephemeral (pasted)":"persistent")}"
            >
              ${this.isPdf(t)?r`<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-red-500/80">
                    <span class="text-lg leading-none">📄</span><span class="text-[9px] font-semibold">PDF</span>
                  </div>`:this.isSheet(t)?r`<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-green-600/80">
                    <span class="text-lg leading-none">📊</span><span class="text-[9px] font-semibold">SHEET</span>
                  </div>`:r`<img src="${t.dataUrl||t.url||""}" alt="" class="w-full h-full object-cover" />`}
              ${t.uploaded?null:r`<div
                    class="absolute inset-0 flex items-center justify-center text-[10px] text-muted bg-bg/40"
                  >
                    …
                  </div>`}
              <button
                type="button"
                class="absolute top-0 right-0 w-5 h-5 flex items-center justify-center text-xs text-ink bg-bg/80 hover:bg-red-500/80 hover:text-white rounded-bl"
                aria-label="Remove"
                @click=${()=>this.onRemove(t.localId)}
              >
                ×
              </button>
            </div>
          `)}
      </div>
    `:r``}};Rc([v({type:Array})],jo.prototype,"items",2);jo=Rc([T("attachment-tray")],jo);var yp=Object.defineProperty,xp=Object.getOwnPropertyDescriptor,yt=(t,e,i,s)=>{for(var n=s>1?void 0:s?xp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&yp(e,i,n),n};const Nc="mana.chat-topics";function Bc(){try{return JSON.parse(localStorage.getItem(Nc)||"{}")}catch{return{}}}function br(t){return Bc()[t]}function vr(t,e){const i=Bc();i[t]=e;const s=Object.keys(i);for(const n of s.slice(0,Math.max(0,s.length-300)))delete i[n];try{localStorage.setItem(Nc,JSON.stringify(i))}catch{}}const wp=["**Slash commands**","","_Run locally — never sent through the chat:_","- `/help` — this list","- `/clear` or `/new` — start a fresh thread on the current persona","- `/stop` or `/cancel` — force-stop the current turn and drop anything queued","- `/mana [message]` — open a new Workshop thread (owner only). With a message, sends it as the first turn.","- `/goals [message]` — open a new Goals advisor thread. With a message, sends it as the first turn.","- `/grocery [message]` — open a new Grocery keeper thread. Household grocery + pantry helper, shared with your household.","- `/model sonnet|opus|haiku` — switch the chat model (persists in settings)","","_Pass-through — the agent recognizes these and changes mode:_","- `/review` — weekly close ritual (Friday)","- `/standup` — Monday goal-setting","","Tip: `/mana fix the goals filter` switches to Workshop AND sends in one shot — useful when you're inside an app and want Workshop to work on it without leaving the view.","","Just type one and hit Enter."].join(`
`);function yr(){return globalThis.crypto?.randomUUID?.()??`att_${Date.now()}_${Math.random().toString(36).slice(2)}`}const kp=/\.(xlsx|xls|csv|pdf|png|jpe?g|gif|webp|heic)$/i;function xr(t){const e=t.type||"";return e.startsWith("image/")||e==="application/pdf"||e==="text/csv"||e==="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"||e==="application/vnd.ms-excel"?!0:kp.test(t.name)}function $p(t){return new Promise((e,i)=>{const s=new FileReader;s.onload=()=>e(String(s.result)),s.onerror=()=>i(s.error),s.readAsDataURL(t)})}function Sp(t){const e=la().map(i=>({id:i.id,label:i.label,short:i.short}));return e.some(i=>i.id===t)||e.push({id:t,label:t,short:t}),e}let dt=class extends D{constructor(){super(...arguments),this.promptLabel="",this.text="",this.attachments=[],this.sending=!1,this.showUsage=!1,this.usage=[],this.turnsCompleted=0,this.model=qi(m.getState().settings["cockpit.mentor_model"]),this.inputFocused=!1,this.dictation="off",this.dictationNote="",this.recorder=new Lc,this.takeTimer=null,this.quote=null,this.quotePrevThread=null,this.pendingTopic=null,this.prevThreadId=null,this.onAsk=t=>{const e=t.detail?.text?.trim();e&&(this.text=e,this.send())},this.onQuoteRequest=t=>{const e=t.detail,i=e?.text?.trim().slice(0,4e3);if(!i)return;const s=e.topic||void 0,n=m.getState().currentThreadId;this.quotePrevThread=null,s&&n!=null&&br(n)!==s&&(this.quotePrevThread=n,m.getState().selectThread(null)),this.quote={text:i,from:e.from||"the open tool",range:null,topic:s},this.updateComplete.then(()=>this.textarea?.focus())},this.continuePrevious=()=>{const t=this.quotePrevThread;this.quotePrevThread=null,t!=null&&m.getState().selectThread(t),this.updateComplete.then(()=>this.textarea?.focus())},this.onSelection=()=>{const t=document.activeElement;if(t instanceof HTMLTextAreaElement&&t.dataset.quoteFrom){if(t.dataset.quoteSkip)return;const u=t.selectionStart??0,p=t.selectionEnd??u,g=t.value.slice(u,p).trim().slice(0,4e3);if(!g){this.quote=null;return}const f=t.dataset.quoteFrom;if(g===this.quote?.text&&f===this.quote.from)return;this.quote={text:g,from:f,range:null};return}if(t instanceof HTMLTextAreaElement&&t.closest("publisher-editor")){const u=t.selectionStart??0,p=t.selectionEnd??u,g=t.value.slice(u,p).trim().slice(0,4e3);if(!g){this.quote=null;return}const f=t.matches("[data-draft-body]")?"the Publisher draft":"the Publisher first comment";if(g===this.quote?.text&&f===this.quote.from)return;this.quote={text:g,from:f,range:null};return}const e=document.getSelection(),i=e?.anchorNode,s=i instanceof Element?i:i?.parentElement,n=s?.closest(".notes-prose"),o=n?null:s?.closest("chat-message"),a=n||o?null:s?.closest("[data-quote-from]");if(!e||!n&&!o&&!a)return;const l=e.toString().trim().slice(0,4e3);if(e.isCollapsed||!l||!e.rangeCount){this.quote=null;return}let c;if(a)c=a.dataset.quoteFrom;else if(n){const u=n.firstElementChild?.textContent?.trim().slice(0,120)??"";c=u?`the note "${u}"`:"the note"}else c=o.chatRole==="user"?"my earlier message":"your reply";this.quote={text:l,from:c,range:e.getRangeAt(0).cloneRange()}},this.onGlobalKeyDown=t=>{(t.metaKey||t.ctrlKey)&&!t.altKey&&!t.shiftKey&&(t.key==="n"||t.key==="N")&&(t.preventDefault(),this.startNewChat())},this.startNewChat=()=>{m.getState().selectThread(null),this.updateComplete.then(()=>this.textarea?.focus())},this.onChatAttach=t=>{const i=t.detail?.files??[];(async()=>{for(const s of i)await this.uploadFile(s,!1)})()},this.onDictateKey=t=>{if(t.key==="Escape"&&(this.dictation==="listening"||this.dictation==="opening")){t.preventDefault(),t.stopImmediatePropagation(),this.cancelDictation();return}const e=Oe(m.getState().settings?.[Gs])??Oe(Ws);t.repeat||!ha(e,t)||(t.preventDefault(),t.stopImmediatePropagation(),this.dictation==="off"&&document.dispatchEvent(new CustomEvent("mana-reveal-chat")),this.toggleDictation())},this.queue=[]}connectedCallback(){super.connectedCallback(),this.unsubCurrent=U(this,m,t=>t.currentThreadId),this.prevThreadId=m.getState().currentThreadId,this.unsubComposer=m.subscribe(t=>{t.currentThreadId!==this.prevThreadId&&(this.prevThreadId=t.currentThreadId,this.attachments=[],this.usage=[],this.turnsCompleted=0,this.showUsage=!1);const e=qi(t.settings["cockpit.mentor_model"]);e!==this.model&&(this.model=e)}),this.unsubProviders=Bd(()=>{this.model=qi(m.getState().settings["cockpit.mentor_model"])}),document.addEventListener("chat-attach",this.onChatAttach),document.addEventListener("keydown",this.onGlobalKeyDown),document.addEventListener("mana-new-chat",this.startNewChat),document.addEventListener("keydown",this.onDictateKey,!0),document.addEventListener("selectionchange",this.onSelection),document.addEventListener("select",this.onSelection,!0),document.addEventListener("mana-chat-quote",this.onQuoteRequest),document.addEventListener("mana-chat-ask",this.onAsk)}disconnectedCallback(){super.disconnectedCallback(),this.unsubCurrent?.(),this.unsubComposer?.(),this.unsubProviders?.(),document.removeEventListener("chat-attach",this.onChatAttach),document.removeEventListener("keydown",this.onGlobalKeyDown),document.removeEventListener("mana-new-chat",this.startNewChat),document.removeEventListener("keydown",this.onDictateKey,!0),this.takeTimer&&clearTimeout(this.takeTimer),this.recorder.cancel(),document.removeEventListener("selectionchange",this.onSelection),document.removeEventListener("select",this.onSelection,!0),document.removeEventListener("mana-chat-quote",this.onQuoteRequest),document.removeEventListener("mana-chat-ask",this.onAsk)}updated(t){super.updated?.(t),!(!t.has("quote")||typeof CSS>"u"||!("highlights"in CSS))&&(this.quote?.range?CSS.highlights.set("chat-quote",new Highlight(this.quote.range)):CSS.highlights.delete("chat-quote"))}async uploadFile(t,e){const i=await $p(t),s={localId:yr(),file:t,dataUrl:i,uploaded:!1,ephemeral:e};this.attachments=[...this.attachments,s];try{const n=await Bt.uploads.upload(i,e,t.name);this.attachments=this.attachments.map(o=>o.localId===s.localId?{...o,uploaded:!0,path:n.path,url:n.url}:o)}catch(n){console.warn("[composer] upload failed",n),this.attachments=this.attachments.filter(o=>o.localId!==s.localId)}}onAttachClick(){this.fileInput?.click()}async onFilesChosen(t){const e=t.target,i=Array.from(e.files??[]);for(const s of i)await this.uploadFile(s,!1);e.value=""}async onPaste(t){const e=t.clipboardData?.items??[],i=[];for(const s of Array.from(e))if(s.kind==="file"){const n=s.getAsFile();n&&xr(n)&&i.push(n)}if(i.length){t.preventDefault();for(const s of i)await this.uploadFile(s,!1)}}onDragOver(t){!t.dataTransfer||!Array.from(t.dataTransfer.items).some(i=>i.kind==="file")||(t.preventDefault(),t.dataTransfer.dropEffect="copy")}async onDrop(t){const e=Array.from(t.dataTransfer?.files??[]).filter(xr);if(e.length){t.preventDefault();for(const i of e)await this.uploadFile(i,!1)}}onTrayRemove(t){const e=t.detail.localId;this.attachments=this.attachments.filter(i=>i.localId!==e)}async toggleDictation(){if(this.dictation==="listening")return this.finishDictation();if(this.dictation==="off"){this.dictationNote="",this.dictation="opening";try{await this.recorder.start()}catch{this.dictation="off",this.dictationNote="The mic is blocked or unavailable.";return}this.dictation!=="opening"||!this.recorder.active||(this.dictation="listening",this.takeTimer=setTimeout(()=>void this.finishDictation(),rc))}}async finishDictation(){this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="writing";try{const t=await this.recorder.stop();if(this.dictation!=="writing")return;if(t&&"silent"in t){this.dictationNote=cc(t.mic);return}const e=t?await dc(t.wav):"";if(this.dictation!=="writing")return;if(!e){this.dictationNote="Didn't catch that. Try again.";return}this.insertText(e)}catch{this.dictationNote="Couldn't write that down. Try again."}finally{this.dictation==="writing"&&(this.dictation="off")}}async cancelDictation(){this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="off",await this.recorder.cancel()}insertText(t){const e=this.textarea,i=this.text,s=e&&document.activeElement===e?e.selectionStart:i.length,n=e&&document.activeElement===e?e.selectionEnd:i.length,o=i.slice(0,s),a=i.slice(n),l=o&&!/\s$/.test(o)?" ":"",c=a&&!/^\s/.test(a)?" ":"";this.text=o+l+t+c+a;const u=(o+l+t).length;this.updateComplete.then(()=>{this.textarea&&(this.textarea.focus(),this.textarea.setSelectionRange(u,u),this.textarea.style.height="auto",this.textarea.style.height=`${Math.min(this.textarea.scrollHeight,240)}px`,this.textarea.style.overflowY=this.textarea.scrollHeight>240?"auto":"hidden")})}dictationPlaceholder(){const t=Gi(m.getState().settings?.[Gs]??Ws);return this.dictation==="opening"?"Opening the mic…":this.dictation==="listening"?`Listening… ${t} to finish, Esc to cancel`:this.dictation==="writing"?"Writing it down…":this.dictationNote||this.promptLabel||"Type / for commands"}onVoiceToggle(){this.dispatchEvent(new CustomEvent("voice-toggle",{bubbles:!0,composed:!0}))}onInput(t){const e=t.target;this.text=e.value,this.dictationNote="",e.style.height="auto",e.style.height=`${Math.min(e.scrollHeight,240)}px`,e.style.overflowY=e.scrollHeight>240?"auto":"hidden"}onKeyDown(t){t.key==="Enter"&&!t.shiftKey&&(t.preventDefault(),this.send())}async handleSlash(t){const[e,...i]=t.slice(1).trim().split(/\s+/),s=i.join(" ").trim(),n=o=>{this.dispatchEvent(new CustomEvent("slash-message",{detail:{user:t,mentor:o},bubbles:!0,composed:!0}))};switch(e){case"help":case"?":return n(wp),!0;case"clear":case"new":return await m.getState().selectThread(null),n("New thread."),!0;case"stop":case"cancel":{const o=this.sending;return await this.stop(),o||n("Nothing was running."),!0}case"mana":case"goals":case"grocery":{const o=e==="mana"?"mana":e==="grocery"?"grocery-keeper":"goals-advisor";try{await m.getState().createThread({kind:"chat",persona:o})}catch(a){const l=a instanceof Error?a.message:String(a);return n(`Couldn't switch to ${e}: ${l}`),!0}return s?(this.text=s,!1):(n(`Switched to a new ${Vl[o]} thread. Type a message to begin.`),!0)}case"model":{const o=(s||"").toLowerCase(),a={opus:"claude-opus-5-5",fable:"claude-fable-5-1",sonnet:"claude-sonnet-5-5",haiku:"claude-haiku-4-5-20251001",gpt:"gpt-6.1-sol",sol:"gpt-6.1-sol",astra:"gpt-6-astra",luna:"gpt-6-luna",terra:"gpt-6-luna","gpt-mini":"gpt-6-luna"},l=a[o],c={};l&&(c[o]={id:l,label:Va(l)?.label??l});const u=c[o],p=new Set(la().map(g=>g.id));if(!u){const g=Object.keys(a).filter(f=>!["gpt","terra","gpt-mini"].includes(f)&&p.has(a[f]));return n(`Usage: \`/model ${g.join("|")}\` (current: ${qi(m.getState().settings["cockpit.mentor_model"])}).`),!0}return p.has(u.id)?(await m.getState().setSetting("cockpit.mentor_model",u.id),n(`Workshop model → **${u.label}** (\`${u.id}\`). Applies to your next message.`),!0):(n(Fd(u.id)),!0)}default:return!1}}async stop(){this.queue=[],this.dispatchEvent(new CustomEvent("queue-clear",{bubbles:!0,composed:!0})),this.abortController?.abort();const t=m.getState().currentThreadId;if(t!=null)try{await fetch("/api/chat/stop",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({threadId:t})})}catch{}}async send(){let t=this.text.trim();const e=this.attachments.filter(n=>n.uploaded&&n.path&&n.url);if(!t&&e.length===0)return;if(t.startsWith("/")&&e.length===0){if(await this.handleSlash(t)){this.text="",this.textarea&&(this.textarea.style.height="auto"),this.updateComplete.then(()=>this.textarea?.focus());return}if(t=this.text.trim(),!t&&e.length===0)return}if(this.quotePrevThread=null,this.pendingTopic=null,this.quote?.topic&&t){const n=m.getState().currentThreadId;n==null?this.pendingTopic=this.quote.topic:br(n)||vr(n,this.quote.topic)}if(this.quote&&t){const n=this.quote;t=`Selected in ${n.from}:
${n.text.split(`
`).map(o=>`> ${o}`).join(`
`)}

${t}`}const i=e.map(n=>({path:n.path,url:n.url,ephemeral:!!n.ephemeral})),s=e.filter(n=>!n.ephemeral).map(n=>({url:n.url}));if(this.text="",this.textarea&&(this.textarea.style.height="auto"),this.attachments=[],this.quote=null,this.sending){const n=yr();this.queue.push({id:n,text:t,attachments:i,bubbleAttachments:s}),this.dispatchEvent(new CustomEvent("queue-add",{detail:{id:n,text:t,attachments:s},bubbles:!0,composed:!0}));return}this.sending=!0;try{for(await this.runTurn(t,i,s);this.queue.length>0;){const n=this.queue.shift();if(!n)break;this.dispatchEvent(new CustomEvent("queue-remove",{detail:{id:n.id},bubbles:!0,composed:!0})),await this.runTurn(n.text,n.attachments,n.bubbleAttachments)}}finally{this.sending=!1,this.updateComplete.then(()=>this.textarea?.focus())}}async runTurn(t,e,i){const s=m.getState(),n=s.currentThreadId,o={};this.dispatchEvent(new CustomEvent("user-send",{detail:{text:t,attachments:i,liveDetail:o},bubbles:!0,composed:!0}));let a=!1;try{let l=n;const c=n==null?aa(s):void 0;this.abortController=new AbortController;for await(const g of Ac({threadId:n,message:t,attachments:e,persona:c,view:s.viewContext??void 0,signal:this.abortController.signal}))switch(g.type){case"thread":l=g.threadId,n==null&&this.pendingTopic&&(vr(g.threadId,this.pendingTopic),this.pendingTopic=null),n==null&&this.prevThreadId==null&&(this.prevThreadId=g.threadId);break;case"text":a=!0,o.append?.(g.text);break;case"ops":this.dispatchOps(g.action);break;case"error":a=!0,o.append?.(`

_error: ${g.error}_`);break;case"done":{const f=m.getState().currentThreadId;if(f!==n&&f!==l)break;this.turnsCompleted+=1,this.usage=[...this.usage,{turn:this.turnsCompleted,model:this.model,context:g.contextTokens??null,start:g.startTokens??null,window:g.contextWindow??null,out:g.tokensOut??null}];break}}a||o.append?.("_(done)_"),o.finalize?.(),await m.getState().loadThreads();const u=m.getState().currentThreadId,p=u===n||u===l;l!=null&&p&&await m.getState().selectThread(l,{keep:!0})}catch(l){l?.name==="AbortError"?o.append?.(`

_stopped_`):(console.warn("[composer] send failed",l),o.append?.(`

_error: ${l.message}_`)),o.finalize?.()}finally{this.abortController=void 0}}dispatchOps(t){document.dispatchEvent(new CustomEvent("ops-event",{detail:t,bubbles:!0,composed:!0}))}renderUsagePill(){const t=Va(this.model)?.short??this.model,e=this.contextNow(),s=e?(p=>p>=1e3?`${(p/1e3).toFixed(1)}k`:String(p))(e):"—",n=this.contextLimit(),o=e?Math.min(100,e/n*100):0,l=2*Math.PI*6,c=o/100*l,u=o>80?"#f87171":o>50?"#fbbf24":"var(--accent, #3b82f6)";return r`
      <button
        type="button"
        class="shrink-0 flex items-center gap-1.5 h-7 px-1 rounded-full text-xs text-muted hover:text-ink transition-colors"
        title="Model & context usage"
        @click=${()=>{this.showUsage=!this.showUsage}}
      >
        <span class="font-medium text-ink">${t}</span>
        <span class="text-line">·</span>
        <svg width="16" height="16" viewBox="0 0 16 16" class="shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2.5" class="text-line" />
          <circle
            cx="8" cy="8" r="6" fill="none" stroke=${u} stroke-width="2.5" stroke-linecap="round"
            stroke-dasharray="${c} ${l}"
            style="transition: stroke-dasharray .3s"
          />
        </svg>
        <span>${s}</span>
      </button>
    `}contextNow(){return this.usage[this.usage.length-1]?.context??0}contextLimit(){for(let t=this.usage.length-1;t>=0;t--){const e=this.usage[t];if(e&&e.model===this.model&&e.window)return e.window}return Ud(this.model)}async onModelChange(t){this.model=t,await m.getState().setSetting("cockpit.mentor_model",t)}renderUsageModal(){if(!this.showUsage)return null;const t=this.usage.some(a=>a.context!=null),e=this.contextNow(),i=this.usage[0]?.start??0,s=this.contextLimit(),n=e?Math.min(100,Math.round(e/s*100)):0,o=a=>a>=1e3?`${(a/1e3).toFixed(1)}k`:String(a);return r`
      <!-- click-away backdrop -->
      <div
        class="fixed inset-0 z-40"
        @click=${()=>{this.showUsage=!1}}
      ></div>
      <!-- panel anchored above the pill, like a dropdown -->
      <div class="absolute bottom-full right-0 mb-2 z-50 w-72 rounded-xl border border-line bg-surface shadow-xl p-4 text-sm">
          <div class="flex items-center justify-between mb-3">
            <span class="font-semibold text-ink">Context usage</span>
            <button
              class="text-muted hover:text-ink"
              @click=${()=>{this.showUsage=!1}}
            >✕</button>
          </div>

          <!-- model picker — lives here, not in a separate place -->
          <div class="mb-3">
            <label class="block text-xs text-muted mb-1">Model</label>
            <select
              class="w-full rounded-lg border border-line bg-subtle px-2.5 py-1.5 text-sm text-ink"
              .value=${this.model}
              @change=${a=>void this.onModelChange(a.target.value)}
            >
              ${Sp(this.model).map(a=>r`<option value=${a.id} ?selected=${a.id===this.model}>${a.label}</option>`)}
            </select>
          </div>

          ${t?r`
            <!-- context bar -->
            <div class="mb-3">
              <div class="flex justify-between text-xs text-muted mb-1">
                <span>Context window</span>
                <span>${o(e)} / ${o(s)} (${n}%)</span>
              </div>
              <div class="h-2 rounded-full bg-line overflow-hidden">
                <div
                  class="h-full rounded-full transition-all ${n>80?"bg-red-400":n>50?"bg-amber-400":"bg-accent"}"
                  style="width: ${n}%"
                ></div>
              </div>
            </div>

            <!-- baseline stat -->
            <div class="rounded-lg bg-subtle p-2.5 mb-3">
              <div class="text-xs text-muted mb-0.5">Loaded this chat</div>
              <div class="font-semibold text-ink">${i?o(i):"—"}</div>
              <div class="text-[10px] text-muted mt-0.5">system + history at start</div>
            </div>

            <!-- per-turn list -->
            ${this.usage.length>1?r`
              <div class="text-xs text-muted mb-1.5">Context growth per turn</div>
              <div class="flex flex-col gap-1 max-h-36 overflow-y-auto">
                ${this.usage.map(a=>{const l=a.context??0,c=this.usage.reduce((u,p)=>Math.max(u,p.context??0),1);return r`
                  <div class="flex items-center gap-2 text-xs">
                    <span class="text-muted w-10">T${a.turn}</span>
                    <div class="flex-1 h-1.5 rounded-full bg-line overflow-hidden">
                      <div class="h-full rounded-full bg-accent/60" style="width: ${Math.min(100,Math.round(l/c*100))}%"></div>
                    </div>
                    <span class="text-ink w-10 text-right">${l?o(l):"—"}</span>
                  </div>
                `})}
              </div>
            `:null}
          `:r`
            <p class="text-xs text-muted text-center py-3">
              Token data not available for this session.<br>
              <span class="text-[11px]">${this.turnsCompleted} turn${this.turnsCompleted!==1?"s":""} completed.</span>
            </p>
          `}
      </div>
    `}render(){return r`
      <!-- Same centered column as the messages (chat-column), so the input
           lines up with the text above it on a wide window. -->
      <div class="chat-column">
      <attachment-tray
        .items=${this.attachments}
        @remove=${t=>this.onTrayRemove(t)}
      ></attachment-tray>

      <form
        class="relative flex flex-col gap-1.5"
        @submit=${t=>{t.preventDefault(),this.send()}}
        @dragover=${this.onDragOver}
        @drop=${t=>void this.onDrop(t)}
      >
        <!-- The quote floats over the bottom of the chat instead of pushing
             the box up, so selecting text never shifts the page. -->
        ${this.quote?r`
          <div class="absolute bottom-full left-0 right-0 mb-2 z-10 flex items-start gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-muted shadow-[0_4px_14px_rgba(0,0,0,0.08)]">
            <div class="flex-1 min-w-0">
              <div class="mb-0.5 text-[10px] font-semibold not-italic uppercase tracking-wide text-accent">${this.quote.from}</div>
              <p class="line-clamp-2 italic" title=${this.quote.text}>“${this.quote.text}”</p>
              ${this.quotePrevThread!=null&&m.getState().currentThreadId==null?r`
                <button type="button" class="mt-1 text-xs not-italic text-muted hover:text-ink hover:underline underline-offset-2"
                  @click=${this.continuePrevious}>New chat · continue the previous one instead</button>`:d}
            </div>
            <button type="button" class="shrink-0 w-6 h-6 -mr-1 flex items-center justify-center rounded-md hover:bg-hover hover:text-ink"
              aria-label="Don't include the highlighted text" @click=${()=>{this.quote=null,this.quotePrevThread=null}}>×</button>
          </div>
`:d}
        <!-- input box: textarea + send/voice button, both inside the border
             (the button is part of prompting, so it stays in the field) -->
        <div class="chat-composer-box flex items-end gap-2 rounded-2xl border ${this.dictation==="listening"?"border-accent":"border-line"} bg-surface pl-4 pr-2.5 py-2.5 transition-colors focus-within:border-muted/60">
          <textarea
            data-composer-input
            rows="1"
            aria-label=${this.promptLabel||"Message Mana"}
            placeholder=${this.dictationPlaceholder()}
            class="flex-1 resize-none bg-transparent text-ink text-base leading-[1.5] px-1 py-1 border-0 focus:outline-none max-h-60 overflow-hidden"
            .value=${this.text}
            @input=${this.onInput}
            @keydown=${this.onKeyDown}
            @paste=${t=>void this.onPaste(t)}
            @focus=${()=>{this.inputFocused=!0}}
            @blur=${()=>{this.inputFocused=!1}}
          ></textarea>

          ${this.text.trim()||this.sending?r`
                <button
                  type="submit"
                  class="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-ink/60 hover:text-ink hover:bg-hover"
                  title=${this.sending?"Queue (in-flight reply still streaming)":"Send"}
                >
                  ${this.sending?r`<span class="block w-3 h-3 rounded-sm bg-muted"></span>`:r`
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="9 10 4 15 9 20"/>
                        <path d="M20 4v7a4 4 0 0 1-4 4H4"/>
                      </svg>
                    `}
                </button>
              `:r`
                <button
                  type="button"
                  class="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-ink/60 hover:text-ink hover:bg-hover"
                  title="Voice"
                  @click=${this.onVoiceToggle}
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                    <line x1="6" y1="9" x2="6" y2="15" />
                    <line x1="10" y1="6" x2="10" y2="18" />
                    <line x1="14" y1="3" x2="14" y2="21" />
                    <line x1="18" y1="7" x2="18" y2="17" />
                  </svg>
                </button>
              `}
        </div>

        <!-- model+context pill, outside the input border, bottom-right.
             relative so the usage panel anchors directly above it. Hidden on
             mobile while typing — the keyboard already eats the screen and
             this line just adds noise. Always visible on desktop (lg+). -->
        <div
          class="relative ${this.inputFocused?"hidden lg:flex":"flex"} items-center justify-end px-1"
        >
          ${this.renderUsageModal()}
          ${this.renderUsagePill()}
        </div>
      </form>
      </div>
    `}};yt([v({attribute:"prompt-label"})],dt.prototype,"promptLabel",2);yt([h()],dt.prototype,"text",2);yt([h()],dt.prototype,"attachments",2);yt([h()],dt.prototype,"sending",2);yt([h()],dt.prototype,"showUsage",2);yt([h()],dt.prototype,"usage",2);yt([h()],dt.prototype,"turnsCompleted",2);yt([h()],dt.prototype,"model",2);yt([h()],dt.prototype,"inputFocused",2);yt([h()],dt.prototype,"dictation",2);yt([h()],dt.prototype,"dictationNote",2);yt([h()],dt.prototype,"quote",2);yt([h()],dt.prototype,"quotePrevThread",2);yt([Q("input[data-attach-input]")],dt.prototype,"fileInput",2);yt([Q("textarea[data-composer-input]")],dt.prototype,"textarea",2);dt=yt([T("chat-composer")],dt);const Uo='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',cs='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',ds='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';function Tp(t){return t?`var(--nsc-${t}, currentColor)`:"currentColor"}class en{constructor(e,i){this.host=e,this.kind=i,this.ids=new Set,this.ghosts=[],this.onPress=s=>{if(!this.ids.size&&!this.ghosts.length)return;const n=`${this.kind}:`;for(const o of s.composedPath()){const a=o instanceof HTMLElement?o.dataset.flash:void 0;if(a?.startsWith(n)){this.seen(Number(a.slice(n.length)));return}if(o===this.host)return}},e.addController(this)}take(e){if(!e||e.action!=="refresh")return;const i=(e.changed??[]).filter(n=>n.kind===this.kind).map(n=>n.id),s=(e.removed??[]).filter(n=>n.kind===this.kind);if(!(!i.length&&!s.length)){if(i.length&&(this.ids=new Set([...this.ids,...i])),s.length){const n=new Set(s.map(o=>o.id));this.ghosts=[...this.ghosts.filter(o=>!n.has(o.id)),...s.map(({id:o,title:a})=>({id:o,title:a}))],this.ids=new Set([...this.ids].filter(o=>!n.has(o)))}this.host.requestUpdate()}}has(e){return this.ids.has(e)}cls(e){return this.ids.has(e)?"agent-flash":""}key(e){return`${this.kind}:${e}`}seen(e){if(this.ids.has(e)){const i=new Set(this.ids);i.delete(e),this.ids=i,this.host.requestUpdate()}this.ghosts.some(i=>i.id===e)&&(this.ghosts=this.ghosts.filter(i=>i.id!==e),this.host.requestUpdate())}hostConnected(){this.host.addEventListener("pointerdown",this.onPress)}hostDisconnected(){this.host.removeEventListener("pointerdown",this.onPress),this.ids=new Set,this.ghosts=[]}}const Cp="(max-width: 639px)";function se(){return typeof matchMedia=="function"&&matchMedia(Cp).matches}const Bs=new Set,ai="mana-pending-delete";function Ca(t){return Bs.has(t)}function Bn(){window.dispatchEvent(new Event(ai))}function $n(t,e,i){Bs.add(t),Bn(),Ue(e,{onUndo:()=>{Bs.delete(t),Bn()},onExpire:async()=>{try{await i()}catch(s){console.warn("[goals] delete failed",s)}finally{Bs.delete(t),Bn()}}})}const Ep=4e3;let Ve=null;function Ue(t,e){Ve&&(clearTimeout(Ve.timer),Ve.expire());const i=document.createElement("div");i.className="mana-undo-toast",i.setAttribute("role","status");const s=document.createElement("span");s.textContent=t;const n=document.createElement("button");n.type="button",n.textContent="Undo",i.append(s,n),document.body.append(i);let o=!1;const a=()=>{i.classList.add("is-leaving"),setTimeout(()=>i.remove(),180),Ve?.el===i&&(Ve=null)},l=()=>{o||(o=!0,a(),e.onExpire?.())};n.addEventListener("click",()=>{o||(o=!0,clearTimeout(Ve?.timer),a(),e.onUndo())}),Ve={el:i,timer:window.setTimeout(l,Ep),expire:l}}const Fn=84;function Ea(t,e){let i=null,s=0,n=0,o=0,a=!1;const l=()=>{t.style.transition="transform .18s ease, background-color .18s ease",t.style.transform="",t.style.backgroundColor="",t.classList.remove("is-swiping","swipe-right","swipe-left","swipe-armed"),setTimeout(()=>t.style.transition="",200)},c=f=>{f.pointerType!=="touch"||!se()||f.target.closest("input, textarea, [contenteditable]")||(i=f.pointerId,s=f.clientX,n=f.clientY,o=0,a=!1)},u=f=>{if(f.pointerId!==i)return;const b=f.clientX-s,y=f.clientY-n;if(!a){if(Math.abs(y)>10&&Math.abs(y)>Math.abs(b)){i=null;return}if(Math.abs(b)<12)return;if(b>0&&!e.onRight||b<0&&!e.onLeft){i=null;return}a=!0,t.setPointerCapture(f.pointerId),t.classList.add("is-swiping")}o=b>0?e.onRight?b:0:e.onLeft?b:0,t.style.transform=`translateX(${o}px)`,t.classList.toggle("swipe-right",o>0),t.classList.toggle("swipe-left",o<0),t.classList.toggle("swipe-armed",Math.abs(o)>=Fn)},p=f=>{if(f.pointerId!==i||(i=null,!a))return;const b=o>=Fn?e.onRight:o<=-Fn?e.onLeft:void 0,y=x=>{x.stopPropagation(),x.preventDefault()};t.addEventListener("click",y,{capture:!0,once:!0}),setTimeout(()=>t.removeEventListener("click",y,{capture:!0}),350),l(),b?.()},g=f=>{f.pointerId===i&&(i=null,a&&l())};return t.addEventListener("pointerdown",c),t.addEventListener("pointermove",u),t.addEventListener("pointerup",p),t.addEventListener("pointercancel",g),()=>{t.removeEventListener("pointerdown",c),t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",p),t.removeEventListener("pointercancel",g)}}function Dp(t){m.getState().updateCommitment(t,{hidden:!0}),Ue("Task hidden",{onUndo:()=>void m.getState().updateCommitment(t,{hidden:!1})})}function Ho(t){t.hidden?$n(`commit:${t.id}`,"Task deleted",()=>m.getState().deleteCommitment(t.id)):Dp(t.id)}function Fc(){document.dispatchEvent(new CustomEvent("mana-ideas-changed"))}async function wr(t,e){await Ie(`/api/ideas/${t}`,{hidden:e}),Fc()}function Mp(t){wr(t,!0).catch(()=>{}),Ue("Idea hidden",{onUndo:()=>void wr(t,!1).catch(()=>{})})}function qo(t){t.hidden?$n(`idea:${t.id}`,"Idea deleted",async()=>{await yn(`/api/ideas/${t.id}`),Fc()}):Mp(t.id)}const Yi="mana-fresh-rows",Da={commitment:new Set,idea:new Set},jc=()=>document.dispatchEvent(new CustomEvent(Yi));function Sn(t,e){Da[t].add(e),jc()}function Uc(t,e){Da[t].delete(e)&&jc()}function sn(t){return new Set(Da[t])}function $t(t,e){const i={text:t,kind:e};document.dispatchEvent(new CustomEvent("mana-planner-note",{detail:i}))}async function Ma(t,e){const i=crypto.randomUUID();try{const s=await Ft("/api/ideas",{text:e},i);if(!s?.id)throw new Error("no parked item id");Sn("idea",s.id)}catch{return $t(`Couldn't park: ${e}`,"error"),!1}try{await yn(`/api/commitments/${t}`,i)}catch{$t(`Parked, but the task wasn't removed: ${e}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),m.getState().loadCommitments().catch(()=>{}),!0}async function Pp(t,e){const i=crypto.randomUUID();let s;try{const n=m.getState().currentWeek??void 0,o=await Ft("/api/commitments",{title:e,week:n},i);if(!o?.id)throw new Error("no task id");s=o.id,await Ie(`/api/commitments/${s}`,{done:!0},i)}catch{return $t(`Couldn't mark it done: ${e}`,"error"),!1}try{await yn(`/api/ideas/${t}`,i)}catch{$t(`Done this week, but it's still parked: ${e}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),m.getState().loadCommitments().catch(()=>{}),Ue("Done this week",{onUndo:()=>void Ma(s,e)}),!0}async function Tn(t,e,i){const s=crypto.randomUUID();try{const n=m.getState().currentWeek??void 0,o=await Ft("/api/commitments",{title:e,week:n,goalId:i,keepOther:i===null},s);if(!o?.id)throw new Error("no task id");Sn("commitment",o.id)}catch{return $t(`Couldn't add to the week: ${e}`,"error"),!1}try{await yn(`/api/ideas/${t}`,s)}catch{$t(`Added, but it's still parked: ${e}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),m.getState().loadCommitments().catch(()=>{}),!0}function Fs(t){return t?`this week's tasks, under ${t}`:"this week's tasks"}function Pa(t,e,i){document.dispatchEvent(new CustomEvent("mana-reveal-chat"));const s={text:t,from:e,topic:i};requestAnimationFrame(()=>document.dispatchEvent(new CustomEvent("mana-chat-quote",{detail:s})))}async function Hc(t){try{return(await Ft("/api/tidy-text",{text:t}))?.text?.trim()||null}catch(e){return $t(e instanceof Error?e.message:"Couldn't fix the wording. Try again.","error"),null}}async function Ap(t){try{return(await Ft("/api/tidy-text",{text:t}))?.text?.trim()||null}catch{return null}}let jn;function Ip(){return jn??=fetch("/api/me").then(t=>t.ok?t.json():null).then(t=>t?.login??null).catch(()=>(jn=void 0,null)),jn}async function Op(){const t=await Ip();return t?`user:${t}:tasks.auto_fix_wording`:null}async function qc(t,e){if(t==null)return;const i=await Op();!i||m.getState().settings[i]!=="1"||await Aa(t,e,void 0,!0)}async function Aa(t,e,i,s=!1){const n=s?await Ap(e):await Hc(e);return n?n===e?(s||$t("The wording already reads fine.","agent"),e):s&&m.getState().commitments.find(a=>a.id===t)?.title!==e?null:(await m.getState().updateCommitment(t,{title:n}),Ue("Wording fixed",{onUndo:()=>{i?.(e),m.getState().updateCommitment(t,{title:e})}}),n):null}async function zc(t,e,i){const s=await Hc(e);if(!s)return null;if(s===e)return $t("The wording already reads fine.","agent"),e;const n=async o=>{await Ie(`/api/ideas/${t}`,{text:o}),document.dispatchEvent(new CustomEvent("mana-ideas-changed"))};try{await n(s)}catch{return $t("Couldn't save the fixed wording.","error"),null}return Ue("Wording fixed",{onUndo:()=>{i?.(e),n(e).catch(()=>{})}}),s}let ys;function Kc(t){ys?.();const{anchor:e}=t,i=document.createElement("div");i.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-1.5 shadow-lg",i.style.fontFamily=getComputedStyle(e).fontFamily,i.style.width="200px",i.setAttribute("role","menu"),i.setAttribute("aria-label",`Actions for ${t.label}`),document.body.appendChild(i);let s=!1,n=!1;const o=()=>{n||(n=!0,document.removeEventListener("pointerdown",l,!0),document.removeEventListener("keydown",p,!0),window.removeEventListener("scroll",c,!0),window.removeEventListener("resize",a),at(d,i),i.remove(),ys===a&&(ys=void 0))},a=()=>o();ys=a;const l=x=>{x.composedPath().includes(i)||o()},c=x=>{(!(x.target instanceof Node)||!i.contains(x.target))&&o()},u=()=>[...i.querySelectorAll("button:not(:disabled)")],p=x=>{if(x.key==="Escape"){x.preventDefault(),x.stopPropagation(),o();return}if(x.key==="Tab"){o();return}if(x.key!=="ArrowDown"&&x.key!=="ArrowUp")return;x.preventDefault();const w=u(),S=w.indexOf(document.activeElement);w[(S+(x.key==="ArrowUp"?-1:1)+w.length)%w.length]?.focus()},g=async()=>{if(!s){s=!0,b();try{await t.onFix()}finally{o()}}},f=(x,w)=>r`<button type="button" role="menuitem"
    class="flex w-full items-center rounded px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none disabled:text-muted"
    ?disabled=${s} @click=${w}>${x}</button>`,b=()=>{i.setAttribute("aria-busy",String(s)),at(r`
      ${f("Ask Mana about this",()=>{o(),t.onQuote()})}
      ${f(s?"Fixing wording…":"Fix wording",()=>void g())}
      ${(t.extra??[]).map(x=>f(x.label,()=>{o(),x.run()}))}
    `,i)};b();const y=i.getBoundingClientRect();i.style.left=`${Math.max(8,Math.min(t.point.x,window.innerWidth-y.width-8))}px`,i.style.top=`${Math.max(8,Math.min(t.point.y,window.innerHeight-y.height-8))}px`,document.addEventListener("pointerdown",l,!0),document.addEventListener("keydown",p,!0),window.addEventListener("scroll",c,!0),window.addEventListener("resize",a),u()[0]?.focus({preventScroll:!0})}function Qi(t,e){return t.goal_id!=null?e.find(i=>i.id===t.goal_id)??null:t.key_result_id!=null?e.find(i=>(i.keyResults??[]).some(s=>s.id===t.key_result_id))??null:null}var _p=Object.defineProperty,Lp=Object.getOwnPropertyDescriptor,Yt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Lp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&_p(e,i,n),n};function ri(t){document.querySelector("goals-sheet")?.remove();const e=document.createElement("goals-sheet");e.target=t,document.body.append(e)}function xs(){return m.getState().goals.filter(t=>t.status==="active"&&!t.archived)}function Rp(t,e){return e!=null?`k:${e}`:t!=null?`g:${t}`:""}function kr(t){return t.startsWith("k:")?{goalId:null,keyResultId:Number(t.slice(2))}:t.startsWith("g:")?{goalId:Number(t.slice(2)),keyResultId:null}:{goalId:null,keyResultId:null}}const Np=r`<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`,Bp=r`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>`;let Ot=class extends D{constructor(){super(...arguments),this.target={kind:"new-commit"},this.draft="",this.newLink="",this.newGoalId=null,this.newDate="",this.busy=!1,this.added=0,this.fixing=!1,this.ideaHidden=!1,this.closing=!1,this.onKey=t=>{t.key==="Escape"&&(t.preventDefault(),this.close())},this.onTitleKey=t=>{t.key!=="Enter"||t.shiftKey||t.isComposing||(t.preventDefault(),this.target.kind==="new-commit"||this.target.kind==="new-kr"?this.add():this.close())}}connectedCallback(){super.connectedCallback(),this.unsub=m.subscribe(()=>this.requestUpdate()),document.addEventListener("keydown",this.onKey);const t=this.target;t.kind==="commit"&&(this.draft=this.commit?.title??""),t.kind==="kr"&&(this.draft=this.kr?.kr.title??""),t.kind==="idea"&&(this.draft=t.text,this.ideaHidden=t.hidden),t.kind==="new-kr"&&(this.newGoalId=t.goalId??xs()[0]?.id??null),document.documentElement.classList.add("goals-sheet-open")}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),document.removeEventListener("keydown",this.onKey),document.documentElement.classList.remove("goals-sheet-open")}firstUpdated(){const t=this.titleEl;t&&(this.grow(t),(this.target.kind==="new-commit"||this.target.kind==="new-kr")&&t.focus())}get commit(){const t=this.target;return t.kind==="commit"?m.getState().commitments.find(e=>e.id===t.id):void 0}get kr(){const t=this.target;if(t.kind==="kr")for(const e of m.getState().goals){const i=e.keyResults.find(s=>s.id===t.id);if(i)return{kr:i,goal:e}}}grow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}async close(){this.closing||(this.closing=!0,await this.saveTitle(),this.slideAway())}slideAway(){this.closing=!0,this.classList.add("is-leaving"),setTimeout(()=>this.remove(),180)}async saveTitle(){const t=this.draft.trim(),e=m.getState();this.target.kind==="commit"&&this.commit&&t&&t!==this.commit.title&&await e.updateCommitment(this.commit.id,{title:t}).catch(n=>console.warn("[goals] save failed",n));const i=this.kr;this.target.kind==="kr"&&i&&t&&t!==i.kr.title&&await e.updateKeyResult(i.kr.id,{title:t}).catch(n=>console.warn("[goals] save failed",n));const s=this.target;if(s.kind==="idea"&&t&&t!==s.text)try{await Ie(`/api/ideas/${s.id}`,{text:t}),this.target={...s,text:t},document.dispatchEvent(new CustomEvent("mana-ideas-changed"))}catch(n){console.warn("[goals] save failed",n)}}async ask(){const t=this.draft.trim();if(!t)return;const e=this.target.kind==="idea"?"the parked list":Fs(this.commit?Qi(this.commit,m.getState().goals)?.title:null),i=this.target,s=i.kind==="commit"?`task:${i.id}`:i.kind==="idea"?`idea:${i.id}`:i.kind==="kr"?`kr:${i.id}`:void 0;await this.close(),Pa(t,e,s)}async fix(){if(!(this.fixing||!this.draft.trim())){this.fixing=!0;try{await this.saveTitle();const t=this.target,e=this.commit,i=n=>{this.closing||(this.draft=n,this.target.kind==="idea"&&(this.target={...this.target,text:n}),this.updateComplete.then(()=>{this.titleEl&&this.grow(this.titleEl)}))},s=t.kind==="idea"?await zc(t.id,t.text,i):e?await Aa(e.id,e.title,i):null;s&&!this.closing&&(this.draft=s,t.kind==="idea"&&(this.target={...t,text:s}),await this.updateComplete,this.titleEl&&this.grow(this.titleEl))}finally{this.fixing=!1}}}moveIdeaToWeek(){const t=this.target;t.kind==="idea"&&(this.slideAway(),Tn(t.id,this.draft.trim()||t.text))}setIdeaHidden(t){const e=this.target;e.kind==="idea"&&(this.ideaHidden=t,Ie(`/api/ideas/${e.id}`,{hidden:t}).then(()=>document.dispatchEvent(new CustomEvent("mana-ideas-changed"))).catch(()=>{this.ideaHidden=!t}))}async add(){const t=this.draft.trim();if(!t||this.busy)return;const e=m.getState();this.busy=!0;try{if(this.target.kind==="new-commit"){const i=await e.createCommitment({title:t,...kr(this.newLink)});qc(i,t)}else this.newGoalId!=null&&await e.addKeyResult(this.newGoalId,t,this.newDate||null);this.draft="",this.added+=1,this.titleEl&&(this.titleEl.value="",this.grow(this.titleEl),this.titleEl.focus())}catch(i){console.warn("[goals] add failed",i)}finally{this.busy=!1}}toggleDone(){if(this.target.kind==="idea"){this.moveIdeaToWeek();return}const t=m.getState();this.commit&&t.updateCommitment(this.commit.id,{done:!this.commit.done});const e=this.kr;e&&t.updateKeyResult(e.kr.id,{done:!e.kr.done})}remove_(){const t=m.getState(),e=this.commit,i=this.kr;this.closing=!0,this.classList.add("is-leaving"),setTimeout(()=>this.remove(),180),e&&Ho(e),i&&$n(`kr:${i.kr.id}`,"Key result deleted",()=>t.deleteKeyResult(i.kr.id));const s=this.target;s.kind==="idea"&&qo({id:s.id,hidden:this.ideaHidden})}renderTextActions(){return r`<button type="button" class="gs-field gs-action" @click=${()=>void this.ask()}>
        <span class="gs-label">Ask Mana about this</span><span class="gs-chev" aria-hidden="true">›</span>
      </button>
      <button type="button" class="gs-field gs-action" ?disabled=${this.fixing} aria-busy=${this.fixing} @click=${()=>void this.fix()}>
        <span class="gs-label">${this.fixing?"Fixing wording…":"Fix wording"}</span>
      </button>`}renderLinkSelect(t,e){return r`<label class="gs-field">
      <span class="gs-label">Goal</span>
      <select class="gs-select" .value=${t} @change=${i=>e(i.target.value)}>
        <option value="" ?selected=${t===""}>No goal</option>
        ${xs().map(i=>r`
          <option value=${`g:${i.id}`} ?selected=${t===`g:${i.id}`}>${i.title}</option>
          ${i.keyResults.filter(s=>!s.done||t===`k:${s.id}`).map(s=>r`<option value=${`k:${s.id}`} ?selected=${t===`k:${s.id}`}> ${s.title}</option>`)}
        `)}
      </select>
    </label>`}renderTitle(t,e){return r`<div class="gs-title-row">
      ${e?r`<button type="button" class="gs-check ${e.done?"is-done":""}" aria-label=${e.label??(e.done?"Mark incomplete":"Mark complete")} title=${e.label??d} @click=${this.toggleDone}>${e.done?Np:d}</button>`:d}
      <textarea
        class="gs-title ${e?.done?"is-done":""}"
        rows="1"
        enterkeyhint=${e?"done":"send"}
        placeholder=${t}
        .value=${this.draft}
        @input=${i=>{const s=i.target;this.draft=s.value,this.grow(s)}}
        @keydown=${this.onTitleKey}
      ></textarea>
      ${e?d:r`<button type="button" class="gs-send" aria-label="Add" ?disabled=${!this.draft.trim()||this.busy} @click=${()=>this.add()}>${Bp}</button>`}
    </div>`}renderBody(){const t=this.target,e=m.getState();if(t.kind==="commit"){const i=this.commit;return i?r`
        ${this.renderTitle("Task name",i.publisher_count!=null?null:{done:i.done===1})}
        <div class="gs-fields">
          ${this.renderLinkSelect(Rp(i.goal_id,i.key_result_id),s=>void e.updateCommitment(i.id,kr(s)))}
          <label class="gs-field">
            <span class="gs-label">Repeat every week</span>
            <input type="checkbox" class="gs-switch" .checked=${i.recurring===1} @change=${s=>void e.updateCommitment(i.id,{recurring:s.target.checked})} />
          </label>
          <label class="gs-field">
            <span class="gs-label">Target</span>
            <input class="gs-chip" type="number" min="1" max="999" .value=${String(zs(i))}
              @change=${s=>{const n=s.currentTarget;n.value&&n.validity.valid?e.updateCommitment(i.id,{weeklyTarget:n.valueAsNumber}):n.value=String(zs(i))}} />
          </label>
          ${this.renderTextActions()}
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>${i.hidden?"Delete task":"Hide task"}</button>`:r`<p class="gs-empty">This task is gone.</p>`}if(t.kind==="idea")return r`
        ${this.renderTitle("Parked idea",{done:!1,label:"Move to this week"})}
        <div class="gs-fields">
          <button type="button" class="gs-field gs-action" @click=${()=>this.moveIdeaToWeek()}>
            <span class="gs-label">Move to this week</span><span class="gs-chev" aria-hidden="true">›</span>
          </button>
          <label class="gs-field">
            <span class="gs-label">Hide from the list</span>
            <input type="checkbox" class="gs-switch" .checked=${this.ideaHidden} @change=${i=>this.setIdeaHidden(i.target.checked)} />
          </label>
          ${this.renderTextActions()}
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>${this.ideaHidden?"Delete idea":"Hide idea"}</button>`;if(t.kind==="kr"){const i=this.kr;if(!i)return r`<p class="gs-empty">This key result is gone.</p>`;const{kr:s,goal:n}=i;return r`
        <p class="gs-context">${n.title}</p>
        ${this.renderTitle("Key result",{done:s.done===1})}
        <div class="gs-fields">
          <label class="gs-field">
            <span class="gs-label">Due</span>
            <input type="date" class="gs-date" .value=${s.target_date??""} @change=${o=>void e.updateKeyResult(s.id,{targetDate:o.target.value||null})} />
          </label>
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>Delete key result</button>`}if(t.kind==="new-kr"){const i=xs();return i.length===0?r`<p class="gs-empty">Add a goal first, then its key results.</p>`:r`
        ${this.renderTitle("New key result",null)}
        <div class="gs-chips">
          <select class="gs-chip" aria-label="Goal" @change=${s=>this.newGoalId=Number(s.target.value)}>
            ${i.map(s=>r`<option value=${s.id} ?selected=${s.id===this.newGoalId}>${s.title}</option>`)}
          </select>
          <input type="date" class="gs-chip" aria-label="Due date" .value=${this.newDate} @change=${s=>this.newDate=s.target.value} />
        </div>
        ${this.added?r`<p class="gs-added">${this.added} added</p>`:d}`}return r`
      ${this.renderTitle("New task this week",null)}
      <div class="gs-chips">
        <select class="gs-chip" aria-label="Goal" @change=${i=>this.newLink=i.target.value}>
          <option value="" ?selected=${this.newLink===""}>Mana picks the goal</option>
          ${xs().map(i=>r`
            <option value=${`g:${i.id}`} ?selected=${this.newLink===`g:${i.id}`}>${i.title}</option>
            ${i.keyResults.filter(s=>!s.done).map(s=>r`<option value=${`k:${s.id}`} ?selected=${this.newLink===`k:${s.id}`}> ${s.title}</option>`)}
          `)}
        </select>
      </div>
      ${this.added?r`<p class="gs-added">${this.added} added</p>`:d}`}render(){return r`
      <div class="gs-backdrop" @click=${()=>this.close()}></div>
      <div class="gs-panel" role="dialog" aria-modal="true" aria-label="Edit">
        <div class="gs-grip" aria-hidden="true"></div>
        ${this.renderBody()}
      </div>
    `}};Yt([v({attribute:!1})],Ot.prototype,"target",2);Yt([h()],Ot.prototype,"draft",2);Yt([h()],Ot.prototype,"newLink",2);Yt([h()],Ot.prototype,"newGoalId",2);Yt([h()],Ot.prototype,"newDate",2);Yt([h()],Ot.prototype,"busy",2);Yt([h()],Ot.prototype,"added",2);Yt([h()],Ot.prototype,"fixing",2);Yt([h()],Ot.prototype,"ideaHidden",2);Yt([Q("textarea")],Ot.prototype,"titleEl",2);Ot=Yt([T("goals-sheet")],Ot);var Fp=Object.defineProperty,jp=Object.getOwnPropertyDescriptor,pi=(t,e,i,s)=>{for(var n=s>1?void 0:s?jp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Fp(e,i,n),n};const Up=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Hp(t){const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(!e)return t;const i=Number(e[3]),s=Up[Number(e[2])-1],n=e[1].slice(2);return`${i} ${s} ${n}`}function qp(t){if(!/^(\d{4})-(\d{2})-(\d{2})$/.exec(t))return null;const i=new Date(`${t}T00:00:00`).getTime();return Math.round((i-Date.now())/864e5)}let _e=class extends D{constructor(){super(...arguments),this.index=0,this.highlight=!1,this.editing=!1,this.dragEnabled=!1,this.dragOverPos=null,this.onPendingDelete=()=>this.requestUpdate(),this.onRowTap=t=>{!se()||this.editing||t.target.closest("button, input, textarea, mana-date-picker")||(this.clearHighlight(),ri({kind:"kr",id:this.kr.id}))},this.onHandleDown=()=>{this.dragEnabled=!0},this.onDragStart=t=>{if(!this.dragEnabled){t.preventDefault();return}t.dataTransfer&&(t.dataTransfer.setData("text/x-kr-id",String(this.kr.id)),t.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.dragEnabled=!1,this.dragOverPos=null},this.onDragOver=t=>{if(!t.dataTransfer?.types.includes("text/x-kr-id"))return;t.preventDefault(),t.dataTransfer.dropEffect="move";const e=t.currentTarget.getBoundingClientRect();this.dragOverPos=t.clientY<e.top+e.height/2?"before":"after"},this.onDragLeave=()=>{this.dragOverPos=null},this.onDrop=async t=>{const e=t.dataTransfer?.getData("text/x-kr-id"),i=e?Number(e):NaN,s=this.dragOverPos;if(this.dragOverPos=null,!Number.isFinite(i)||i===this.kr.id)return;t.preventDefault();const n=s==="after"?this.index+1:this.index;await m.getState().reorderKeyResult(i,n)},this.onEditKeydown=t=>{t.key==="Enter"?(t.preventDefault(),this.commitEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editing=!1)}}connectedCallback(){super.connectedCallback(),this.unsubFocused=U(this,m,t=>t.focusedRowKey),window.addEventListener(ai,this.onPendingDelete)}disconnectedCallback(){super.disconnectedCallback(),this.unsubFocused?.(),this.detachSwipe?.(),this.detachSwipe=void 0,window.removeEventListener(ai,this.onPendingDelete)}updated(){if(this.style.display=Ca(`kr:${this.kr.id}`)?"none":"",this.detachSwipe)return;const t=this.querySelector("li.kr");t&&(this.detachSwipe=Ea(t,{onRight:()=>{const e=this.kr.done===1;this.toggleDone(),Ue(e?"Marked not done":"Completed",{onUndo:()=>void m.getState().updateKeyResult(this.kr.id,{done:e})})},onLeft:()=>{const e=this.kr.id;$n(`kr:${e}`,"Key result deleted",()=>m.getState().deleteKeyResult(e))}}))}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("kr-touched",{detail:{id:this.kr.id},bubbles:!0,composed:!0}))}async toggleDone(){this.clearHighlight(),await m.getState().updateKeyResult(this.kr.id,{done:!this.kr.done})}async delete(){await m.getState().deleteKeyResult(this.kr.id)}startEdit(){if(!this.editing){if(this.clearHighlight(),se()){ri({kind:"kr",id:this.kr.id});return}this.editing=!0}}async focusTitle(){this.editing||(this.clearHighlight(),this.editing=!0),await this.updateComplete;const t=this.querySelector("input.kr-title");t?.focus(),t?.select()}async commitEdit(t){const e=t.trim();this.editing=!1,!(!e||e===this.kr.title)&&await m.getState().updateKeyResult(this.kr.id,{title:e})}async pickDate(t){t.stopPropagation(),await this.querySelector("mana-date-picker.kr-date-picker")?.show(t.currentTarget)}async onDateChange(t){const e=t.target.value;await m.getState().updateKeyResult(this.kr.id,{targetDate:e||null})}renderDateChip(){if(this.kr.done===1)return r`<span
        class="kr-chip shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-full"
        style="color:var(--nsc-green);background:color-mix(in srgb, var(--nsc-green) 13%, transparent);"
        >Done</span
      >`;if(this.kr.target_date){const t=qp(this.kr.target_date);if(t!=null&&t<0)return r`<button
          type="button"
          class="kr-date-btn shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-full"
          style="color:var(--nsc-red);background:color-mix(in srgb, var(--nsc-red) 13%, transparent);"
          title="Change target date"
          @click=${this.pickDate}
        >
          Overdue
        </button>`;const e=t!=null&&t<=7;return r`<button
        type="button"
        class="kr-date-btn shrink-0 text-xs hover:opacity-80"
        style="color:${e?"var(--nsc-amber)":"var(--color-muted)"};"
        title="Change target date"
        @click=${this.pickDate}
      >
        ${Hp(this.kr.target_date)}
      </button>`}return r`<button
      type="button"
      class="kr-date-btn empty shrink-0 text-xs text-muted opacity-0 group-hover/kr:opacity-60 hover:!opacity-100"
      title="Set target date"
      @click=${this.pickDate}
    >
      + date
    </button>`}render(){const t=this.kr.done===1,e=this.dragOverPos==="before"?"border-t-2 border-t-accent":this.dragOverPos==="after"?"border-b-2 border-b-accent":"border-t-2 border-b-2 border-transparent",i=`kr:${this.kr.id}`,n=m.getState().focusedRowKey===i?"bg-hover":"";return r`
      <li
        class="kr group/kr relative flex items-center gap-2 py-0.5 px-2 -mx-2 rounded hover:bg-hover ${e} ${t?"done opacity-60":""} ${n}"
        data-row-key=${i}
        draggable=${this.dragEnabled?"true":"false"}
        @dragstart=${this.onDragStart}
        @dragend=${this.onDragEnd}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @click=${this.onRowTap}
      >
        <span
          class="kr-handle hidden lg:inline-flex shrink-0 cursor-grab text-muted opacity-0 group-hover/kr:opacity-60 hover:!opacity-100 select-none leading-none"
          title="Drag to reorder"
          style="font-size:14px;letter-spacing:-1px;"
          @mousedown=${this.onHandleDown}
          @mouseup=${()=>this.dragEnabled=!1}
        >⠿</span>
        <button
          type="button"
          class="kr-check row-check shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${t?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
          style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
          aria-label=${t?"Mark incomplete":"Mark complete"}
          @click=${this.toggleDone}
        >
          ${t?r`<svg
                width="10"
                height="10"
                viewBox="0 0 16 16"
                fill="none"
                stroke="#fff"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="transition: transform .14s cubic-bezier(.34,1.56,.64,1);"
              >
                <path d="M3 8.5 L6.5 12 L13 4.5" />
              </svg>`:d}
        </button>
        ${this.renderDateChip()}
        ${this.editing?r`<input
              class="kr-title inline-edit flex-1 bg-transparent border-b border-line text-sm outline-none"
              .value=${this.kr.title}
              placeholder="Unnamed key result"
              aria-label="Key result title"
              autofocus
              @keydown=${this.onEditKeydown}
              @blur=${o=>this.commitEdit(o.target.value)}
            />`:r`<span
              class="kr-title flex-1 text-sm cursor-text ${t?"line-through":this.highlight?"font-medium":""} ${this.kr.title?"":"text-muted"}"
              style=${this.highlight&&!t?"color:var(--nsc-green);":""}
              @click=${this.startEdit}
              >${this.kr.title||"Unnamed key result"}</span
            >`}
        <mana-date-picker
          headless
          clearable
          class="kr-date-picker"
          label="Target date"
          .value=${this.kr.target_date??""}
          @change=${this.onDateChange}
        ></mana-date-picker>
        <button
          type="button"
          class="kr-del shrink-0 opacity-0 group-hover/kr:opacity-60 hover:!opacity-100 text-muted text-base leading-none px-1"
          aria-label="Delete key result"
          @click=${this.delete}
        >
          ×
        </button>
      </li>
    `}};pi([v({attribute:!1})],_e.prototype,"kr",2);pi([v({attribute:!1})],_e.prototype,"index",2);pi([v({type:Boolean})],_e.prototype,"highlight",2);pi([h()],_e.prototype,"editing",2);pi([h()],_e.prototype,"dragEnabled",2);pi([h()],_e.prototype,"dragOverPos",2);_e=pi([T("key-result-row")],_e);const Wc=["slate","red","orange","amber","green","teal","blue","indigo","violet","pink"],Gc=["target","rocket","compass","flag","flame","lightbulb","heart","dumbbell","brain","book","briefcase","code","pen","megaphone","camera","mountain","globe","zap","star","sparkles"];let ws;function zp(t){ws?.();const{goal:e,anchor:i}=t,s=document.createElement("div");s.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",s.style.fontFamily=getComputedStyle(i).fontFamily,s.style.width=`${Math.min(256,window.innerWidth-16)}px`,s.style.maxHeight=`${window.innerHeight-16}px`,s.dataset.goalMenu=String(e.id),document.body.appendChild(s);let n=t.page??"main",o=!1,a="",l=!1;const c=($=!1)=>{l||(l=!0,document.removeEventListener("pointerdown",p,!0),document.removeEventListener("keydown",x,!0),window.removeEventListener("scroll",g,!0),window.removeEventListener("resize",f),at(d,s),s.remove(),ws===u&&(ws=void 0),$&&i.isConnected&&i.focus({preventScroll:!0}))},u=()=>c();ws=u;const p=$=>{$.composedPath().includes(s)||c()},g=$=>{(!($.target instanceof Node)||!s.contains($.target))&&c()},f=()=>c(),b=()=>[...s.querySelectorAll("button:not(:disabled)")],y=()=>b()[0]?.focus({preventScroll:!0}),x=$=>{if($.key==="Escape"){$.preventDefault(),$.stopPropagation(),n!=="main"?S("main"):c(!0);return}if($.key==="Tab"){c();return}if(!s.contains(document.activeElement)||!["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Home","End"].includes($.key))return;$.preventDefault(),$.stopPropagation();const M=b(),J=M.indexOf(document.activeElement),ze=$.key==="Home"?0:$.key==="End"?M.length-1:(J+(["ArrowUp","ArrowLeft"].includes($.key)?-1:1)+M.length)%M.length;M[ze]?.focus()},w=()=>{const $=i.getBoundingClientRect(),M=s.getBoundingClientRect(),J=t.point?.x??$.left,ze=t.point?.y??($.bottom+6+M.height>window.innerHeight-8?$.top-M.height-6:$.bottom+6);s.style.left=`${Math.max(8,Math.min(J,window.innerWidth-M.width-8))}px`,s.style.top=`${Math.max(8,Math.min(ze,window.innerHeight-M.height-8))}px`},S=$=>{n=$,a="",ct(),y()},F=$=>{c(),t.onAction($)},z=async $=>{if(!o){o=!0,a="",ct();try{await $(),c(!0)}catch(M){o=!1,a=M instanceof Error?M.message:"Could not update goal. Try again.",l||(ct(),y())}}},K=($,M,J=!1)=>r`<button
    type="button" role=${n==="status"?"menuitemradio":"menuitem"}
    aria-checked=${n==="status"?String(J):d}
    class="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
    ?disabled=${o} @click=${M}><span class="flex-1">${$}</span>${J?r`<span aria-hidden="true">✓</span>`:d}</button>`,ct=()=>{s.setAttribute("role",n==="main"||n==="status"?"menu":"dialog"),s.setAttribute("aria-label",n==="main"?`Actions for ${e.title}`:`Goal ${n}`),s.setAttribute("aria-busy",String(o)),at(r`
      ${n!=="main"?r`<button type="button" role=${n==="status"?"menuitem":d} class="w-full rounded px-3 py-2 text-left text-sm font-medium hover:bg-hover" ?disabled=${o} @click=${()=>S("main")}>‹ Back</button>`:d}
      ${n==="main"?r`
        ${K("Rename",()=>F("rename"))}
        ${K("Add key result",()=>F("add-kr"))}
        ${K("Change target date",()=>F("target-date"))}
        ${K("Change color",()=>S("color"))}
        ${K("Change icon",()=>S("icon"))}
        ${K("Change status",()=>S("status"))}
        ${K(t.expanded?"Collapse key results":"Expand key results",()=>F("toggle"))}
        ${K("Edit details and history",()=>F("details"))}
        ${e.archived?K("Restore goal",()=>void z(()=>m.getState().updateGoal(e.id,{status:"active"}))):K("Archive goal",()=>void z(()=>m.getState().deleteGoal(e.id,!1)))}
      `:d}
      ${n==="color"?r`<div class="grid grid-cols-5 gap-2 p-2" role="group" aria-label="Color">
        ${[null,...Wc].map($=>r`<button type="button"
          class="grid h-8 w-8 place-items-center rounded-full text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style="background:${$?`var(--nsc-${$})`:"var(--color-hover)"};${(e.color??null)===$?"box-shadow:0 0 0 2px var(--color-ink);":""}"
          aria-label=${$??"No color"} aria-pressed=${(e.color??null)===$} title=${$??"No color"}
          ?disabled=${o} @click=${()=>void z(()=>m.getState().updateGoal(e.id,{color:$}))}
        >${$?d:"∅"}</button>`)}
      </div>`:d}
      ${n==="icon"?r`<div class="grid grid-cols-5 gap-1 p-2" role="group" aria-label="Icon">
        ${[null,...Gc].map($=>r`<button type="button"
          class="grid h-8 w-8 place-items-center rounded hover:bg-hover focus-visible:bg-hover outline-none"
          style=${(e.symbol??null)===$?"background:var(--color-hover);box-shadow:inset 0 0 0 1.5px var(--color-ink);":""}
          aria-label=${$??"No icon"} aria-pressed=${(e.symbol??null)===$} title=${$??"No icon"}
          ?disabled=${o} @click=${()=>void z(()=>m.getState().updateGoal(e.id,{symbol:$}))}
        ><span class="inline-flex h-4 w-4 items-center justify-center">${$?tt(Si(Ti[$])):"∅"}</span></button>`)}
      </div>`:d}
      ${n==="status"?["active","paused","shipped"].map($=>K({active:"Active",paused:"Paused",shipped:"Shipped"}[$],()=>void z(()=>m.getState().updateGoal(e.id,{status:$})),e.status===$)):d}
      ${a?r`<p role="alert" class="px-3 py-2 text-xs text-red-500">${a}</p>`:d}
    `,s),w()};return document.addEventListener("pointerdown",p,!0),document.addEventListener("keydown",x,!0),window.addEventListener("scroll",g,!0),window.addEventListener("resize",f),ct(),y(),u}var Kp=Object.defineProperty,Wp=Object.getOwnPropertyDescriptor,le=(t,e,i,s)=>{for(var n=s>1?void 0:s?Wp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Kp(e,i,n),n};const Ia="mana.cockpit.collapsedGoals",Gp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Vp(t){if(!/^(\d{4})-(\d{2})-(\d{2})$/.exec(t))return"";const i=new Date(`${t}T00:00:00`),s=new Date,n=Math.round((i.getTime()-s.getTime())/864e5);if(n<0)return"overdue";if(n===0)return"due today";if(n<31)return`${n} day${n===1?"":"s"} left`;const o=Math.round(n/30.44);if(o<12)return`${o} month${o===1?"":"s"} left`;const a=n/365.25,l=a<2?a.toFixed(1):String(Math.round(a));return`${l} year${l==="1"||l==="1.0"?"":"s"} left`}function Yp(t){const e=/^(\d{4})-(\d{2})-\d{2}$/.exec(t);return e?`${Gp[Number(e[2])-1]} ${e[1]}`:t}function $r(){try{const t=localStorage.getItem(Ia);if(!t)return new Set;const e=JSON.parse(t);return Array.isArray(e)?new Set(e.filter(i=>typeof i=="number")):new Set}catch{return new Set}}function Sr(t){try{localStorage.setItem(Ia,JSON.stringify(Array.from(t)))}catch{}}let Ut=class extends D{constructor(){super(...arguments),this.northStars=[],this.highlight=!1,this.highlightKrIds=new Set,this.flashKrIds=new Set,this.editingTitle=!1,this.markerOpen=!1,this.creatingKR=!1,this.collapsed=$r(),this.onStorage=t=>{(t.key===Ia||t.key==null)&&(this.collapsed=$r())},this.onDocClick=t=>{this.markerOpen&&!this.contains(t.target)&&(this.markerOpen=!1)},this.onTitleKeydown=t=>{t.key==="Enter"?(t.preventDefault(),this.commitTitle(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocClick),window.addEventListener("storage",this.onStorage),this.unsubFocused=U(this,m,t=>t.focusedRowKey)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocClick),window.removeEventListener("storage",this.onStorage),this.unsubFocused?.(),this.closeMenu?.()}get expanded(){return!this.collapsed.has(this.goal.id)}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("goal-touched",{detail:{id:this.goal.id},bubbles:!0,composed:!0}))}toggleExpand(t){if(t.target?.closest("[data-no-toggle]"))return;this.clearHighlight();const i=new Set(this.collapsed);this.expanded?i.add(this.goal.id):i.delete(this.goal.id),this.collapsed=i,Sr(i)}onCardClick(t){const e=t.target;(!this.expanded||e.closest(".goal-head"))&&this.toggleExpand(t)}starFor(t){return t?this.northStars.find(e=>e.slug===t)??null:null}openModal(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("open-modal",{detail:{id:this.goal.id},bubbles:!0,composed:!0}))}async commitTitle(t){const e=t.trim();this.editingTitle=!1,!(!e||e===this.goal.title)&&await m.getState().updateGoal(this.goal.id,{title:e})}async pickDate(t){t.stopPropagation(),await this.querySelector("mana-date-picker.goal-date-picker")?.show(t.currentTarget)}async onDateChange(t){const e=t.target.value;await m.getState().updateGoal(this.goal.id,{targetDate:e||null})}async recategorize(t){this.markerOpen=!1,(this.goal.north_star??null)!==t&&await m.getState().updateGoal(this.goal.id,{northStar:t})}async beginAddKR(t){if(t?.stopPropagation(),this.creatingKR)return;if(this.clearHighlight(),se()){ri({kind:"new-kr",goalId:this.goal.id});return}const e=new Set(this.collapsed);e.delete(this.goal.id),this.collapsed=e,Sr(e),this.creatingKR=!0;try{const i=await m.getState().addKeyResult(this.goal.id,"");await this.updateComplete,await[...this.querySelectorAll("key-result-row")].find(n=>n.kr.id===i)?.focusTitle()}catch(i){$t(i instanceof Error?i.message:"Couldn't add key result","error")}finally{this.creatingKR=!1}}get krProgress(){const t=this.goal.keyResults??[],e=t.length,i=t.filter(n=>n.done===1).length,s=e?Math.round(i/e*100):0;return{done:i,total:e,pct:s}}renderMarker(){const t=this.goal.symbol??null,e=this.goal.color??null,i=t?Ti[t]:void 0,s=Tp(e),{done:n,total:o,pct:a}=this.krProgress,l=i?r`<span
          style="display:inline-block;width:15px;height:15px;color:${s};position:relative;"
          >${tt(Si(i))}</span
        >`:d;if(o===0)return i?r`
        <span
          class="goal-marker-slot inline-flex items-center justify-center shrink-0"
          title=${this.goal.title}
          style="width:18px;height:18px;"
        >
          ${l}
        </span>
      `:d;const c=97.39,u=c*(1-a/100);return r`
      <span
        class="goal-marker-slot relative inline-flex items-center justify-center shrink-0"
        title=${`${n}/${o} key results · ${a}%`}
        style="width:34px;height:34px;"
      >
        <svg
          viewBox="0 0 36 36"
          width="34"
          height="34"
          style="position:absolute;inset:0;transform:rotate(-90deg);"
        >
          <circle
            cx="18" cy="18" r="15.5" fill="none"
            stroke="var(--color-line)" stroke-width="1.5"
          />
          <circle
            cx="18" cy="18" r="15.5" fill="none"
            stroke=${s} stroke-width="1.5" stroke-linecap="round"
            stroke-dasharray=${c} stroke-dashoffset=${u}
            style="transition:stroke-dashoffset .35s ease;"
          />
        </svg>
        ${l}
      </span>
    `}renderTargetLine(){if(this.goal.target_date){const t=Vp(this.goal.target_date);return r`<button
        type="button"
        class="goal-date-btn whitespace-nowrap text-xs text-muted hover:text-ink"
        title=${t||"Change target date"}
        data-no-toggle
        @click=${this.pickDate}
      >
        ${Yp(this.goal.target_date)}
      </button>`}return r`<button
      type="button"
      class="goal-date-btn empty text-xs text-muted opacity-0 group-hover:opacity-60 hover:!opacity-100"
      title="Set target date"
      data-no-toggle
      @click=${this.pickDate}
    >
      + set target date
    </button>`}renderStatusBadge(){if(!this.goal.archived)return d;const t=this.goal.status==="killed"?"archived":this.goal.status;return r`<span
      class="goal-status-badge ml-2 text-[10px] px-1.5 py-0.5 rounded border border-line text-muted"
      >${t}</span
    >`}openMenu(t,e="main"){if(t.target.closest("input, textarea, [contenteditable]"))return;t.preventDefault(),t.stopPropagation(),this.clearHighlight();const s=this.querySelector(".goal-kebab");if(!s)return;const n=t.type==="contextmenu"&&"clientX"in t&&(t.clientX||t.clientY)?{x:t.clientX,y:t.clientY}:void 0;this.closeMenu=zp({goal:this.goal,anchor:s,point:n,page:e,expanded:this.expanded,onAction:o=>{o==="details"?this.openModal(new Event("click")):o==="target-date"?this.pickDate(new Event("click")):o==="toggle"?this.toggleExpand(new Event("click")):o==="rename"?(this.editingTitle=!0,this.updateComplete.then(()=>{const a=this.querySelector("input.goal-title");a?.focus(),a?.select()})):o==="add-kr"&&this.beginAddKR()}})}onMenuKey(t){(t.key==="ContextMenu"||t.shiftKey&&t.key==="F10")&&this.openMenu(t)}statusChipMeta(t){switch(t){case"shipped":return{label:"Shipped",color:"var(--nsc-green)",always:!0};case"paused":return{label:"Paused",color:"var(--nsc-amber)",always:!0};case"killed":return{label:"Archived",color:"var(--color-muted)",always:!0};default:return{label:"Active",color:"var(--color-muted)",always:!1}}}renderStatusChip(){const t=this.goal.status??"active";if(t==="active")return d;const e=this.statusChipMeta(t);return r`<span class="goal-status-wrap relative" data-no-toggle>
      <button
        type="button"
        class="goal-status-chip ${"opacity-90 hover:opacity-100"} text-[10px] font-medium tracking-wide px-2 py-0.5 rounded-full transition-opacity"
        style="color:${e.color};background:color-mix(in srgb, ${e.color} 13%, transparent);"
        title="Change status"
        data-no-toggle
        @click=${s=>this.openMenu(s,"status")}
      >
        ${e.label}
      </button>
    </span>`}render(){const t=this.goal.keyResults??[],e=this.expanded,i=this.goal.archived?"opacity-60":"",s=`goal:${this.goal.id}`,o=m.getState().focusedRowKey===s?"bg-hover":"";return r`
      <li
        class="goal group relative flex flex-col px-2 -mx-2 py-3 rounded-lg ${e?"":"cursor-pointer hover:bg-hover"} ${i} ${o}"
        data-id=${this.goal.id}
        data-row-key=${s}
        tabindex="0"
        @click=${this.onCardClick}
        @contextmenu=${a=>this.openMenu(a)}
        @keydown=${this.onMenuKey}
      >
        <div
          class="goal-head flex items-start gap-2.5 cursor-pointer select-none"
        >
          <button
            type="button"
            aria-label=${`${e?"Collapse":"Expand"} ${this.goal.title}`}
            aria-expanded=${e}
            aria-controls=${`goal-krs-${this.goal.id}`}
            class="text-muted opacity-40 hover:opacity-100 shrink-0 mt-1"
            style="width:11px;height:11px;display:inline-flex;"
            >${tt(e?cs:ds)}</button
          >
          <span class="goal-marker-col mt-px">${this.renderMarker()}</span>
          <div class="flex-1 min-w-0 flex flex-col gap-0.5">
            <div class="flex items-center gap-2 flex-wrap">
              ${this.editingTitle?r`<input
                    class="goal-title inline-edit flex-1 bg-transparent border-b border-line outline-none text-base font-semibold"
                    .value=${this.goal.title}
                    autofocus
                    data-no-toggle
                    @keydown=${this.onTitleKeydown}
                    @blur=${a=>this.commitTitle(a.target.value)}
                  />`:r`<span
                    class="goal-title text-base font-semibold"
                    style=${this.highlight?"color:var(--nsc-green);":""}
                    >${this.goal.title}</span
                  >`}
              ${this.renderTargetLine()}
              ${this.renderStatusChip()}
            </div>
          </div>
          <mana-date-picker
            headless
            clearable
            class="goal-date-picker"
            label="Target date"
            .value=${this.goal.target_date??""}
            data-no-toggle
            @change=${this.onDateChange}
          ></mana-date-picker>
          <button
            type="button"
            class="goal-add-kr inline-flex items-center gap-1 shrink-0 rounded px-1 py-1 text-xs text-muted hover:text-ink hover:bg-hover transition-opacity [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 ${this.creatingKR?"!opacity-100":""}"
            aria-label=${`Add key result to ${this.goal.title}`}
            title="Add key result"
            ?disabled=${this.creatingKR}
            aria-busy=${this.creatingKR}
            data-no-toggle
            @click=${this.beginAddKR}
          >
            <span class="inline-flex h-3.5 w-3.5" aria-hidden="true">${tt(Uo)}</span>
            New KR
          </button>
          <button
            type="button"
            class="goal-kebab text-muted hover:text-ink px-1 text-lg leading-none shrink-0"
            aria-label=${`Actions for ${this.goal.title}`}
            aria-haspopup="menu"
            data-no-toggle
            @click=${a=>this.openMenu(a)}
          >
            ⋮
          </button>
        </div>
        ${e&&t.length>0?r`<ul id=${`goal-krs-${this.goal.id}`} class="kr-list relative pl-[65px] lg:pl-[49px] mt-2 flex flex-col">
              ${e?t.map((a,l)=>r`<key-result-row class=${this.flashKrIds.has(a.id)?"agent-flash":""} data-flash=${`kr:${a.id}`} .kr=${a} .index=${l} .highlight=${this.highlightKrIds.has(a.id)}></key-result-row>`):d}
            </ul>`:d}
      </li>
    `}};le([v({attribute:!1})],Ut.prototype,"goal",2);le([v({attribute:!1})],Ut.prototype,"northStars",2);le([v({type:Boolean})],Ut.prototype,"highlight",2);le([v({attribute:!1})],Ut.prototype,"highlightKrIds",2);le([v({attribute:!1})],Ut.prototype,"flashKrIds",2);le([h()],Ut.prototype,"editingTitle",2);le([h()],Ut.prototype,"markerOpen",2);le([h()],Ut.prototype,"creatingKR",2);le([h()],Ut.prototype,"collapsed",2);Ut=le([T("goal-row")],Ut);var Qp=Object.defineProperty,Xp=Object.getOwnPropertyDescriptor,Vc=(t,e,i,s)=>{for(var n=s>1?void 0:s?Xp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Qp(e,i,n),n};let zo=class extends D{constructor(){super(...arguments),this.events=[]}fmt(t){return new Date(t*1e3).toLocaleDateString("en-CA")}render(){return this.events.length?r`
      <ul class="gm-history flex flex-col gap-1 text-xs">
        ${this.events.map(t=>r`
            <li class="grid grid-cols-[auto_auto_1fr] gap-2 items-baseline">
              <time class="text-muted">${this.fmt(t.changed_at)}</time>
              <span class="ev font-medium">${t.event}</span>
              <span class="text-muted">
                ${t.from_value||t.to_value?r`${t.from_value||""} → ${t.to_value||""}`:d}
              </span>
            </li>
          `)}
      </ul>
    `:r`<div class="text-xs text-muted italic">
        (no events yet)
      </div>`}};Vc([v({attribute:!1})],zo.prototype,"events",2);zo=Vc([T("goal-history-popover")],zo);var Jp=Object.defineProperty,Zp=Object.getOwnPropertyDescriptor,ut=(t,e,i,s)=>{for(var n=s>1?void 0:s?Zp(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Jp(e,i,n),n};const tm=[{value:"active",label:"active"},{value:"paused",label:"paused"},{value:"shipped",label:"shipped"},{value:"killed",label:"archived"}];let rt=class extends D{constructor(){super(...arguments),this.goalId=null,this.creating=!1,this.northStars=[],this.goal=null,this.keyResults=[],this.commitments=[],this.events=[],this.stats=null,this.loading=!1,this.completedOpen=!1,this.editTitle="",this.editNorthStar="",this.editTargetDate="",this.editStatus="active",this.editColor=null,this.editSymbol=null}updated(t){t.has("goalId")&&(this.goalId==null?this.reset():this.fetch(this.goalId)),t.has("creating")&&this.creating&&(this.reset(),this.editTitle="",this.editNorthStar="",this.editTargetDate="",this.editStatus="active",this.editColor=null,this.editSymbol=null)}reset(){this.goal=null,this.keyResults=[],this.commitments=[],this.events=[],this.stats=null}async fetch(t){this.loading=!0;try{const e=await Bt.goals.summary(t);this.goal=e.goal,this.keyResults=e.keyResults,this.commitments=e.commitments,this.events=e.events,this.stats=e.stats,this.editNorthStar=e.goal.north_star??"",this.editTargetDate=e.goal.target_date??"",this.editStatus=e.goal.status,this.editColor=e.goal.color??null,this.editSymbol=e.goal.symbol??null}finally{this.loading=!1}}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}async save(){this.goal&&(await m.getState().updateGoal(this.goal.id,{northStar:this.editNorthStar||null,targetDate:this.editTargetDate||null,status:this.editStatus,color:this.editColor,symbol:this.editSymbol}),this.close())}async archive(){this.goal&&confirm(`archive "${this.goal.title}"? it stays in history, hidden from the board.`)&&(await m.getState().deleteGoal(this.goal.id,!1),this.close())}async destroy(){this.goal&&confirm(`permanently delete "${this.goal.title}"? this cannot be undone — key results, commits' goal link, and event history all go.`)&&(await m.getState().deleteGoal(this.goal.id,!0),this.close())}async unarchive(){this.goal&&(await m.getState().updateGoal(this.goal.id,{status:"active"}),this.close())}renderStats(){return this.stats?r`
      <div class="gm-stats flex gap-4 text-sm mb-3">
        <div class="flex flex-col">
          <strong>${this.stats.doneKRs}</strong>
          <span class="text-xs text-muted"
            >done / ${this.stats.totalKRs} KRs</span
          >
        </div>
        <div class="flex flex-col">
          <strong>${this.stats.doneCommits}</strong>
          <span class="text-xs text-muted"
            >done / ${this.stats.totalCommits} commits</span
          >
        </div>
        <div class="flex flex-col">
          <strong>${this.goal?.status}</strong>
          <span class="text-xs text-muted">status</span>
        </div>
      </div>
    `:d}renderCompleted(){const t=this.keyResults.filter(s=>s.done),e=this.commitments.filter(s=>s.done),i=t.length+e.length;return i===0?d:r`
      <div class="gm-field mb-3">
        <button
          type="button"
          class="flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          @click=${()=>this.completedOpen=!this.completedOpen}
        >
          <span style="width:11px;height:11px;display:inline-flex;"
            >${tt(this.completedOpen?cs:ds)}</span
          >
          Completed (${i})
        </button>
        ${this.completedOpen?r`<div class="mt-2">
              ${t.length?r`<div class="mb-3">
                    <label class="block text-xs text-muted mb-1">achieved KRs</label>
                    <ul class="text-sm">
                      ${t.map(s=>r`<li>✓ ${s.title}</li>`)}
                    </ul>
                  </div>`:d}
              ${e.length?r`<div>
                    <label class="block text-xs text-muted mb-1"
                      >shipped commitments</label
                    >
                    <ul class="text-sm">
                      ${e.map(s=>r`
                          <li class="flex justify-between gap-2">
                            <span>✓ ${s.title}</span>
                            <span class="text-xs text-muted">${s.week}</span>
                          </li>
                        `)}
                    </ul>
                  </div>`:d}
            </div>`:d}
      </div>
    `}async createNew(){const t=this.editTitle.trim();t&&(await m.getState().createGoal({title:t,targetDate:this.editTargetDate||null,color:this.editColor,symbol:this.editSymbol}),this.close())}renderColorField(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">color</label>
        <div class="flex flex-wrap gap-2 items-center">
          <button
            type="button"
            class="w-6 h-6 rounded-full border-2 grid place-items-center transition-all ${this.editColor==null?"border-ink":"border-line"}"
            title="none"
            @click=${()=>this.editColor=null}
          >
            <span class="text-muted text-xs">—</span>
          </button>
          ${Wc.map(t=>r`
              <button
                type="button"
                class="w-6 h-6 rounded-full border-2 transition-all ${this.editColor===t?"border-ink scale-110":"border-transparent"}"
                style="background:var(--nsc-${t})"
                title=${t}
                @click=${()=>this.editColor=this.editColor===t?null:t}
              ></button>
            `)}
        </div>
      </div>
    `}renderSymbolField(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">icon</label>
        <div class="flex flex-wrap gap-1">
          <button
            type="button"
            class="w-7 h-7 grid place-items-center rounded border transition-colors ${this.editSymbol==null?"border-ink bg-hover":"border-line hover:bg-hover"}"
            title="none"
            @click=${()=>this.editSymbol=null}
          >
            <span class="text-muted">—</span>
          </button>
          ${Gc.map(t=>r`
              <button
                type="button"
                class="w-7 h-7 grid place-items-center rounded border transition-colors ${this.editSymbol===t?"border-ink bg-hover":"border-line hover:bg-hover"}"
                title=${t}
                @click=${()=>this.editSymbol=this.editSymbol===t?null:t}
              >
                <sc-icon name="lucide-${t}"></sc-icon>
              </button>
            `)}
        </div>
      </div>
    `}renderTargetDateField(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">target date</label>
        <mana-date-picker
          clearable
          class="block"
          label="Target date"
          placeholder="No target date"
          field-class="w-full border border-line rounded px-2 py-1 text-sm bg-transparent"
          .value=${this.editTargetDate}
          @change=${t=>this.editTargetDate=t.target.value}
        ></mana-date-picker>
      </div>
    `}renderCreateForm(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">title</label>
        <input
          type="text"
          class="w-full border border-line rounded px-2 py-1 text-sm bg-transparent"
          placeholder="What do you want to achieve?"
          .value=${this.editTitle}
          autofocus
          @input=${t=>this.editTitle=t.target.value}
          @keydown=${t=>{t.key==="Enter"&&(t.preventDefault(),this.createNew())}}
        />
      </div>
      ${this.renderColorField()} ${this.renderSymbolField()}
      ${this.renderTargetDateField()}
      <div class="gm-actions flex gap-2 justify-end pt-3 border-t border-line">
        <button
          type="button"
          class="text-sm px-3 py-1 border border-line rounded"
          @click=${()=>this.close()}
        >
          cancel
        </button>
        <button type="button" class="btn-primary" @click=${this.createNew}>
          create goal
        </button>
      </div>
    `}render(){const t=this.goalId!=null||this.creating,e=this.goal?.status==="killed";return r`
      <sc-dialog
        ?open=${t}
        style="--sc-dialog-width: 624px;"
        .label=${this.creating?"New goal":this.goal?.title??""}
        @sc-hide=${()=>this.close()}
      >
        ${this.creating?this.renderCreateForm():this.loading||!this.goal?r`<div class="text-sm text-muted">loading…</div>`:r`
              ${this.renderStats()}

              ${this.renderColorField()} ${this.renderSymbolField()}
              ${this.renderTargetDateField()}

              <div class="gm-field mb-3">
                <label class="block text-xs text-muted mb-1">status</label>
                <select
                  class="w-full border border-line rounded px-2 py-1 text-sm bg-transparent"
                  .value=${this.editStatus}
                  @change=${i=>this.editStatus=i.target.value}
                >
                  ${tm.map(i=>r`
                      <option
                        value=${i.value}
                        ?selected=${this.editStatus===i.value}
                      >
                        ${i.label}
                      </option>
                    `)}
                </select>
              </div>

              <div class="gm-field mb-3">
                <label class="block text-xs text-muted mb-1">history</label>
                <goal-history-popover
                  .events=${this.events}
                ></goal-history-popover>
              </div>

              ${this.renderCompleted()}

              <div
                class="gm-actions flex gap-2 justify-end pt-3 border-t border-line"
              >
                ${e?r`<button
                        type="button"
                        class="text-sm text-red-500 hover:underline px-2"
                        @click=${this.destroy}
                      >
                        delete permanently
                      </button>
                      <button
                        type="button"
                        class="text-sm px-3 py-1 border border-line rounded"
                        @click=${this.unarchive}
                      >
                        unarchive
                      </button>`:r`<button
                      type="button"
                      class="text-sm text-red-500 hover:underline px-2"
                      @click=${this.archive}
                    >
                      archive goal
                    </button>`}
                <button
                  type="button"
                  class="btn-primary"
                  @click=${this.save}
                >
                  save
                </button>
              </div>
            `}
      </sc-dialog>
    `}};ut([v({type:Number})],rt.prototype,"goalId",2);ut([v({type:Boolean})],rt.prototype,"creating",2);ut([v({attribute:!1})],rt.prototype,"northStars",2);ut([h()],rt.prototype,"goal",2);ut([h()],rt.prototype,"keyResults",2);ut([h()],rt.prototype,"commitments",2);ut([h()],rt.prototype,"events",2);ut([h()],rt.prototype,"stats",2);ut([h()],rt.prototype,"loading",2);ut([h()],rt.prototype,"completedOpen",2);ut([h()],rt.prototype,"editTitle",2);ut([h()],rt.prototype,"editNorthStar",2);ut([h()],rt.prototype,"editTargetDate",2);ut([h()],rt.prototype,"editStatus",2);ut([h()],rt.prototype,"editColor",2);ut([h()],rt.prototype,"editSymbol",2);rt=ut([T("goal-modal")],rt);function Oa({open:t,label:e,onToggle:i,controls:s,align:n="row"}){return r`<button
    type="button"
    class="fold-toggle mt-3 flex items-center gap-2 py-1 ${n==="row"?"pl-4":"pl-2"} pr-2 -mx-2 rounded text-xs text-muted hover:text-ink"
    aria-expanded=${t}
    aria-controls=${s??""}
    @click=${i}
  >${n==="row"?r`<span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;" aria-hidden="true">⠿</span>`:""}<sc-icon name=${t?"lucide-chevron-down":"lucide-chevron-right"} class="w-4 h-4"></sc-icon
    ><span>${e}</span></button>`}var em=Object.defineProperty,im=Object.getOwnPropertyDescriptor,Te=(t,e,i,s)=>{for(var n=s>1?void 0:s?im(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&em(e,i,n),n};const Tr="mana.cockpit.goalsSectionCollapsed",Un="mana.cockpit.goalsSection.title",Hn="Goals";let ne=class extends D{constructor(){super(...arguments),this.tabbed=!1,this.sectionCollapsed=!1,this.editingTitle=!1,this.titleValue=Hn,this.creatingGoal=!1,this.activeModalId=null,this.highlightGoalIds=new Set,this.highlightKrIds=new Set,this.flashGoals=new en(this,"goal"),this.flashKrs=new en(this,"kr"),this.onOpsEvent=t=>{const e=t.detail;e&&(e.action==="refresh"||e.action==="load-week")&&(this.flashGoals.take(e),this.flashKrs.take(e),e.action==="refresh"&&e.added?.kind==="goal"?this.highlightGoalIds=new Set(this.highlightGoalIds).add(e.added.id):e.action==="refresh"&&e.added?.kind==="kr"&&(this.highlightKrIds=new Set(this.highlightKrIds).add(e.added.id)),m.getState().loadGoals().catch(()=>{}))},this.onGoalTouched=t=>{const e=t.detail?.id;if(e==null||!this.highlightGoalIds.has(e))return;const i=new Set(this.highlightGoalIds);i.delete(e),this.highlightGoalIds=i},this.onKrTouched=t=>{const e=t.detail?.id;if(e==null||!this.highlightKrIds.has(e))return;const i=new Set(this.highlightKrIds);i.delete(e),this.highlightKrIds=i},this.toggleSection=()=>{const t=this.sectionCollapsed;if(this.sectionCollapsed=!this.sectionCollapsed,localStorage.setItem(Tr,this.sectionCollapsed?"1":"0"),t&&!this.sectionCollapsed)try{localStorage.setItem("mana.cockpit.collapsedGoals","[]"),window.dispatchEvent(new StorageEvent("storage",{key:"mana.cockpit.collapsedGoals"}))}catch{}}}connectedCallback(){super.connectedCallback(),this.sectionCollapsed=localStorage.getItem(Tr)==="1",this.titleValue=localStorage.getItem(Un)??Hn,fetch("/api/settings").then(t=>t.json()).then(t=>{const e=t["ui.section.goals.title"];e&&(this.titleValue=e,localStorage.setItem(Un,e))}).catch(()=>{}),this.unsubGoals=U(this,m,t=>t.goals),this.unsubArchived=U(this,m,t=>`${t.goalsArchivedCount}:${t.includeArchivedGoals}`),this.unsubStars=U(this,m,t=>t.northStars),m.getState().loadGoals().catch(()=>{}),m.getState().loadNorthStars().catch(()=>{}),document.addEventListener("ops-event",this.onOpsEvent)}disconnectedCallback(){super.disconnectedCallback(),this.unsubGoals?.(),this.unsubArchived?.(),this.unsubStars?.(),document.removeEventListener("ops-event",this.onOpsEvent)}async toggleArchived(){const t=m.getState();await t.toggleArchivedGoals(!t.includeArchivedGoals)}openCreate(){this.creatingGoal=!0}startEditTitle(t){t.stopPropagation(),this.editingTitle=!0}commitTitleEdit(t){const e=t.trim()||Hn;this.editingTitle=!1,this.titleValue=e,localStorage.setItem(Un,e),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.goals.title":e})})}onTitleKey(t){t.key==="Enter"?(t.preventDefault(),this.commitTitleEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}renderGoalList(t,e){const i=m.getState().northStars;return r`
      <ul
        id=${e} class="goal-list flex flex-col"
        @goal-touched=${this.onGoalTouched}
        @kr-touched=${this.onKrTouched}
      >
        ${t.map(s=>r`
            <goal-row
              .goal=${s}
              .northStars=${i}
              .highlight=${this.highlightGoalIds.has(s.id)}
              .highlightKrIds=${this.highlightKrIds}
              .flashKrIds=${this.flashKrs.ids}
              class=${this.flashGoals.cls(s.id)}
              data-flash=${this.flashGoals.key(s.id)}
              @open-modal=${n=>this.activeModalId=n.detail.id}
            ></goal-row>
          `)}
      </ul>
    `}render(){const t=m.getState(),e=t.goals,i=t.northStars,s=t.goalsArchivedCount,n=t.includeArchivedGoals,o=this.tabbed||!this.sectionCollapsed;return r`
      <section class="goals-section flex flex-col gap-1 ${this.tabbed?"":"pb-16"}">
        ${this.tabbed?d:r`<header
              class="goals-header flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleSection}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${tt(this.sectionCollapsed?ds:cs)}</span
              >
              ${this.editingTitle?r`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${a=>a.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${a=>this.commitTitleEdit(a.target.value)}
                  />`:r`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
            </header>`}

        ${o?r`
              ${this.renderGoalList(e.filter(a=>!a.archived),"active-goals")}
              ${s>0?Oa({open:n,label:`${s} archived`,controls:"archived-goals",align:"goal",onToggle:()=>void this.toggleArchived()}):d}
              ${n?this.renderGoalList(e.filter(a=>a.archived),"archived-goals"):d}
            `:d}

        <goal-modal
          .goalId=${this.activeModalId}
          .creating=${this.creatingGoal}
          .northStars=${i}
          @close=${()=>{this.activeModalId=null,this.creatingGoal=!1}}
        ></goal-modal>
      </section>
    `}};Te([v({type:Boolean})],ne.prototype,"tabbed",2);Te([h()],ne.prototype,"sectionCollapsed",2);Te([h()],ne.prototype,"editingTitle",2);Te([h()],ne.prototype,"titleValue",2);Te([h()],ne.prototype,"creatingGoal",2);Te([h()],ne.prototype,"activeModalId",2);Te([h()],ne.prototype,"highlightGoalIds",2);Te([h()],ne.prototype,"highlightKrIds",2);ne=Te([T("goals-section")],ne);var sm=Object.defineProperty,nm=Object.getOwnPropertyDescriptor,Yc=(t,e,i,s)=>{for(var n=s>1?void 0:s?nm(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&sm(e,i,n),n};const Cr=[{text:"Indeed, with hardship comes ease.",source:"Quran 94:6"},{text:"So verily, with every hardship there is ease.",source:"Quran 94:5"},{text:"Did We not expand for you your breast?",source:"Quran 94:1"},{text:"So when you have finished, then stand up for worship.",source:"Quran 94:7"},{text:"And to your Lord direct your longing.",source:"Quran 94:8"},{text:"And that there is nothing for man except what he strives for.",source:"Quran 53:39"},{text:"And that his effort is going to be seen.",source:"Quran 53:40"},{text:"Indeed, Allah will not change the condition of a people until they change what is in themselves.",source:"Quran 13:11"},{text:"Verily, in the remembrance of Allah do hearts find rest.",source:"Quran 13:28"},{text:"So remember Me; I will remember you, and be grateful to Me.",source:"Quran 2:152"},{text:"Seek help through patience and prayer. Indeed, Allah is with the patient.",source:"Quran 2:153"},{text:"And seek help through patience and prayer.",source:"Quran 2:45"},{text:"And when My servants ask you concerning Me — indeed I am near.",source:"Quran 2:186"},{text:"Our Lord, give us good in this world and good in the Hereafter.",source:"Quran 2:201"},{text:"Perhaps you hate a thing and it is good for you.",source:"Quran 2:216"},{text:"Our Lord, pour upon us patience and plant firmly our feet.",source:"Quran 2:250"},{text:"Allah does not burden a soul beyond what it can bear.",source:"Quran 2:286"},{text:"So race to all that is good.",source:"Quran 2:148"},{text:"And speak to people good words.",source:"Quran 2:83"},{text:"And give good tidings to the patient.",source:"Quran 2:155"},{text:"Whatever good you put forward for yourselves, you will find it with Allah.",source:"Quran 2:110"},{text:"A kind word and forgiveness are better than charity followed by injury.",source:"Quran 2:263"},{text:"Indeed, Allah loves those who are constantly repentant and those who purify themselves.",source:"Quran 2:222"},{text:"And do good; indeed, Allah loves the doers of good.",source:"Quran 2:195"},{text:"And whoever relies upon Allah — then He is sufficient for him.",source:"Quran 65:3"},{text:"And whoever fears Allah — He will make for him a way out.",source:"Quran 65:2"},{text:"My Lord, increase me in knowledge.",source:"Quran 20:114"},{text:"My Lord, expand for me my breast and ease for me my task.",source:"Quran 20:25"},{text:"Establish prayer for My remembrance.",source:"Quran 20:14"},{text:"Call upon Me; I will respond to you.",source:"Quran 40:60"},{text:"Do not despair of the mercy of Allah; indeed, Allah forgives all sins.",source:"Quran 39:53"},{text:"Are those who know equal to those who do not know?",source:"Quran 39:9"},{text:"The patient will be given their reward without measure.",source:"Quran 39:10"},{text:"Whoever does righteousness, We will surely cause them to live a good life.",source:"Quran 16:97"},{text:"Indeed, Allah orders justice and good conduct.",source:"Quran 16:90"},{text:"Indeed, Allah is with those who fear Him and those who do good.",source:"Quran 16:128"},{text:"And He found you lost and guided you.",source:"Quran 93:7"},{text:"And your Lord is going to give you, and you will be satisfied.",source:"Quran 93:5"},{text:"Indeed, my Lord is near and responsive.",source:"Quran 11:61"},{text:"And be patient, for Allah does not let the reward of those who do good be lost.",source:"Quran 11:115"},{text:"My success is not but through Allah; upon Him I rely.",source:"Quran 11:88"},{text:"Indeed, my Lord is Guardian over all things.",source:"Quran 11:57"},{text:"Perhaps you dislike a thing and Allah places much good in it.",source:"Quran 4:19"},{text:"When you are greeted with a greeting, greet in return with one better.",source:"Quran 4:86"},{text:"Worship Allah and be good to parents.",source:"Quran 4:36"},{text:"And put your trust in Allah; sufficient is Allah as a Disposer of affairs.",source:"Quran 33:3"},{text:"O you who believe, remember Allah with much remembrance.",source:"Quran 33:41"},{text:"The men and women who remember Allah often — Allah has prepared for them forgiveness and a great reward.",source:"Quran 33:35"},{text:"Fear Allah and speak words of appropriate justice.",source:"Quran 33:70"},{text:"So which of the favors of your Lord would you deny?",source:"Quran 55:13"},{text:"Is the reward for good anything but good?",source:"Quran 55:60"},{text:"If you are grateful, I will surely increase you.",source:"Quran 14:7"},{text:"And upon Allah let the believers rely.",source:"Quran 14:11"},{text:"My mercy encompasses all things.",source:"Quran 7:156"},{text:"Indeed, the mercy of Allah is near to the doers of good.",source:"Quran 7:56"},{text:"Allah will raise those who believe and those given knowledge by degrees.",source:"Quran 58:11"},{text:"Read in the name of your Lord who created.",source:"Quran 96:1"},{text:"Who taught by the pen — taught man that which he knew not.",source:"Quran 96:4"},{text:"By time, indeed mankind is in loss.",source:"Quran 103:1"},{text:"Except those who believe, do righteous deeds, and advise each other to truth and patience.",source:"Quran 103:3"},{text:"So whoever does an atom's weight of good will see it.",source:"Quran 99:7"},{text:"Repel evil by that which is better, and your enemy will become a devoted friend.",source:"Quran 41:34"},{text:"And none is granted it except one of great fortune.",source:"Quran 41:35"},{text:"Indeed, good deeds do away with misdeeds.",source:"Quran 11:114"},{text:"And do good, as Allah has done good to you.",source:"Quran 28:77"},{text:"Sufficient for us is Allah, and He is the best Disposer of affairs.",source:"Quran 3:173"},{text:"And when you have decided, then rely upon Allah.",source:"Quran 3:159"},{text:"Do not weaken and do not grieve, for you will be superior if you are believers.",source:"Quran 3:139"},{text:"And hold firmly to the rope of Allah all together, and do not become divided.",source:"Quran 3:103"},{text:"Those who restrain anger and pardon people — Allah loves the doers of good.",source:"Quran 3:134"},{text:"Be patient, endure, remain stationed, and fear Allah.",source:"Quran 3:200"},{text:"Every soul will taste death.",source:"Quran 3:185"},{text:"Indeed, Allah does not allow the reward of the believers to be lost.",source:"Quran 3:171"},{text:"And those who strive for Us — We will surely guide them to Our ways.",source:"Quran 29:69"},{text:"And whoever strives only strives for himself.",source:"Quran 29:6"},{text:"Indeed, prayer restrains from immorality and wrongdoing.",source:"Quran 29:45"},{text:"Whoever is grateful is grateful for the benefit of himself.",source:"Quran 31:12"},{text:"And be patient over what befalls you.",source:"Quran 31:17"},{text:"And be moderate in your pace and lower your voice.",source:"Quran 31:19"},{text:"Be grateful to Me and to your parents.",source:"Quran 31:14"},{text:"Indeed, my prayer, my rites, my living and my dying are for Allah, Lord of the worlds.",source:"Quran 6:162"},{text:"Whoever brings a good deed will have ten times the like of it.",source:"Quran 6:160"},{text:"They were commanded only to worship Allah, sincere to Him in faith.",source:"Quran 98:5"},{text:"Indeed, the most noble of you before Allah is the most righteous.",source:"Quran 49:13"},{text:"Avoid much suspicion; indeed, some suspicion is sin.",source:"Quran 49:12"},{text:"Do not ridicule others; perhaps they are better than you.",source:"Quran 49:11"},{text:"And cooperate in righteousness and piety.",source:"Quran 5:2"},{text:"And be patient; indeed, Allah is with the patient.",source:"Quran 8:46"},{text:"So be patient with beautiful patience.",source:"Quran 70:5"},{text:"And remember the name of your Lord and devote yourself to Him wholly.",source:"Quran 73:8"},{text:"And He is with you wherever you are.",source:"Quran 57:4"},{text:"So flee to Allah.",source:"Quran 51:50"},{text:"And in the heaven is your provision, and whatever you are promised.",source:"Quran 51:22"},{text:"Whoever purifies himself does so for the benefit of his own soul.",source:"Quran 35:18"},{text:"Indeed, this Qur'an guides to that which is most upright.",source:"Quran 17:9"},{text:"And do not walk upon the earth arrogantly.",source:"Quran 17:37"},{text:"Your Lord has decreed that you worship none but Him, and be good to parents.",source:"Quran 17:23"},{text:"And lower to them the wing of humility out of mercy.",source:"Quran 17:24"},{text:"The servants of the Most Merciful are those who walk upon the earth humbly.",source:"Quran 25:63"},{text:"And when they pass by idle talk, they pass by with dignity.",source:"Quran 25:72"},{text:"My Lord, forgive and have mercy, for You are the best of the merciful.",source:"Quran 23:118"},{text:"And worship your Lord until there comes to you certainty.",source:"Quran 15:99"},{text:"And lower your wing to the believers.",source:"Quran 15:88"},{text:"And say: Work, for Allah will see your work.",source:"Quran 9:105"},{text:"So fear Allah as much as you are able.",source:"Quran 64:16"},{text:"Whoever is patient and forgives — that is of the matters requiring determination.",source:"Quran 42:43"},{text:"And do not despair of relief from Allah.",source:"Quran 12:87"},{text:"Let them pardon and overlook. Would you not love that Allah should forgive you?",source:"Quran 24:22"},{text:"If you support Allah, He will support you and plant your feet firmly.",source:"Quran 47:7"},{text:"Why do you say that which you do not do?",source:"Quran 61:2"},{text:"Great is hatred in the sight of Allah that you say what you do not do.",source:"Quran 61:3"},{text:"Actions are but by intentions, and each person will have only what he intended.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The most beloved deeds to Allah are the most consistent, even if small.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Take benefit of five before five: your health before sickness, your free time before busyness, your youth before old age, your wealth before poverty, and your life before death.",source:"Muhammad ﷺ (Al-Hakim)"},{text:"Whoever treads a path seeking knowledge, Allah makes easy for him a path to Paradise.",source:"Muhammad ﷺ (Muslim)"},{text:"The strong believer is better and more beloved to Allah than the weak believer, though in both there is good.",source:"Muhammad ﷺ (Muslim)"},{text:"Strive for what benefits you, seek help from Allah, and do not feel helpless.",source:"Muhammad ﷺ (Muslim)"},{text:"None of you truly believes until he loves for his brother what he loves for himself.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of people are those most beneficial to people.",source:"Muhammad ﷺ (Al-Tabarani)"},{text:"Allah loves that when one of you does a task, he does it with excellence.",source:"Muhammad ﷺ (Al-Bayhaqi)"},{text:"Whoever believes in Allah and the Last Day, let him speak good or remain silent.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever believes in Allah and the Last Day, let him honor his neighbor.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever believes in Allah and the Last Day, let him honor his guest.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The Muslim is the one from whose tongue and hand people are safe.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Richness is not in many possessions; richness is the richness of the soul.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Be in this world as though you were a stranger or a traveler.",source:"Muhammad ﷺ (Bukhari)"},{text:"Whoever does not thank people has not thanked Allah.",source:"Muhammad ﷺ (Abu Dawud & Tirmidhi)"},{text:"The believer is not stung from the same hole twice.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Make things easy and do not make them difficult; give glad tidings and do not repel.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of you are those with the best character.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"A good word is charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Do not belittle any good deed, even meeting your brother with a cheerful face.",source:"Muhammad ﷺ (Muslim)"},{text:"Fear Allah wherever you are, follow a bad deed with a good one to erase it, and treat people with good character.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever relieves a believer's hardship in this world, Allah will relieve his hardship on the Day of Resurrection.",source:"Muhammad ﷺ (Muslim)"},{text:"Allah does not look at your appearance or wealth, but at your hearts and your deeds.",source:"Muhammad ﷺ (Muslim)"},{text:"The best of you is the one who is best to his family.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Truthfulness leads to righteousness, and righteousness leads to Paradise.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever guides another to good will have a reward like the one who does it.",source:"Muhammad ﷺ (Muslim)"},{text:"The upper hand is better than the lower hand.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"No one eats better food than that which he eats from the work of his own hands.",source:"Muhammad ﷺ (Bukhari)"},{text:"Seeking knowledge is an obligation upon every Muslim.",source:"Muhammad ﷺ (Ibn Majah)"},{text:"Whoever does not show mercy to people, Allah will not show mercy to him.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"How wonderful is the affair of the believer — all of his affairs are good for him.",source:"Muhammad ﷺ (Muslim)"},{text:"Tie your camel, then put your trust in Allah.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The most complete of believers in faith are those best in character.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Give the worker his wages before his sweat dries.",source:"Muhammad ﷺ (Ibn Majah)"},{text:"Whoever wakes secure in his home, healthy in body, with food for the day, has been given the whole world.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The best charity is that given when you are healthy and hopeful of wealth.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Cleanliness is half of faith.",source:"Muhammad ﷺ (Muslim)"},{text:"Purity is half of faith, and praise of Allah fills the scale.",source:"Muhammad ﷺ (Muslim)"},{text:"Modesty brings nothing but good.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Modesty is part of faith.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Verily Allah is beautiful and loves beauty.",source:"Muhammad ﷺ (Muslim)"},{text:"Patience is at the first strike.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"There are two blessings which many people lose: health and free time.",source:"Muhammad ﷺ (Bukhari)"},{text:"The strong man is not the good wrestler; the strong man is the one who controls himself when angry.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Kindness is not found in anything except that it beautifies it.",source:"Muhammad ﷺ (Muslim)"},{text:"He is not one of us who does not show mercy to our young and respect to our elders.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever is deprived of gentleness is deprived of all good.",source:"Muhammad ﷺ (Muslim)"},{text:"Part of the excellence of a person's Islam is his leaving what does not concern him.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"A believer to another believer is like a building whose parts support one another.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of you are those who learn the Qur'an and teach it.",source:"Muhammad ﷺ (Bukhari)"},{text:"There is no envy except in two: a man given wealth who spends it rightly, and a man given wisdom who acts by it and teaches it.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Beware of suspicion, for suspicion is the falsest of speech.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"A person is upon the religion of his close friend, so let each of you consider whom he befriends.",source:"Muhammad ﷺ (Abu Dawud & Tirmidhi)"},{text:"The example of a good companion and a bad one is like the seller of musk and the blacksmith's bellows.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Charity does not decrease wealth.",source:"Muhammad ﷺ (Muslim)"},{text:"Whoever conceals the faults of another, Allah will conceal his faults in this world and the next.",source:"Muhammad ﷺ (Muslim)"},{text:"The supplication of a Muslim for his brother in his absence is answered.",source:"Muhammad ﷺ (Muslim)"},{text:"The two feet of a servant will not move on the Day of Judgment until he is asked about his life and how he spent it, and his knowledge and what he did with it.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever seeks the pleasure of Allah though it displeases the people, Allah will suffice him.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"This world is enjoyment, and the best enjoyment of this world is a righteous spouse.",source:"Muhammad ﷺ (Muslim)"},{text:"Deeds are judged by their endings.",source:"Muhammad ﷺ (Bukhari)"},{text:"Whoever calls others to guidance will have a reward like the rewards of those who follow him.",source:"Muhammad ﷺ (Muslim)"},{text:"Whoever among you sees an evil, let him change it with his hand; if he cannot, then with his tongue; if he cannot, then with his heart.",source:"Muhammad ﷺ (Muslim)"},{text:"A man's spending on his family is a charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever suppresses his anger while able to enact it, Allah will fill his heart with security and faith.",source:"Muhammad ﷺ (Abu Dawud)"},{text:"The believer who mixes with people and bears their harm has greater reward than one who does not.",source:"Muhammad ﷺ (Tirmidhi & Ibn Majah)"},{text:"The best of people are those who live long and do good deeds.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The best of you are the best in paying off debts.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever loves to meet Allah, Allah loves to meet him.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Every act of kindness is charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Do not be people without minds of your own; if others do good, do good — and if they do wrong, do not be unjust.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The believer is a mirror to his brother.",source:"Muhammad ﷺ (Abu Dawud)"},{text:"Righteousness is good character.",source:"Muhammad ﷺ (Muslim)"},{text:"The believer is not one who eats his fill while his neighbor goes hungry.",source:"Muhammad ﷺ (Al-Bayhaqi)"},{text:"Take account of yourselves before you are taken to account, and weigh your deeds before they are weighed.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"May Allah have mercy on the one who shows me my faults.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Acquire knowledge before you become leaders.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"I have never regretted my silence; as for my speech, I have often regretted it.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Whoever does not know evil is more likely to fall into it.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Sit with those who repent often, for they have the tenderest hearts.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"I hate to see a man idle — working neither for this world nor the next.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"The worth of a person is measured by what he does well.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Knowledge guards you, while you guard wealth.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"People are of two kinds: your brothers in faith, or your equals in humanity.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Do not be a slave to another when Allah has created you free.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"The tongue of the wise is behind his heart, and the heart of the fool is behind his tongue.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Today is action without reckoning, and tomorrow is reckoning without action.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Anxiety over guaranteed provision, and neglect of required duty, are signs of a weak heart.",source:"Uthman ibn Affan رضي الله عنه"},{text:"Concern for this world is darkness in the heart; concern for the Hereafter is light in the heart.",source:"Uthman ibn Affan رضي الله عنه"},{text:"Knowledge without action is a tree without fruit.",source:"Abu Bakr as-Siddiq رضي الله عنه"}];let Ko=class extends D{constructor(){super(...arguments),this.loaded=!1}connectedCallback(){super.connectedCallback(),this.unsubGoals=U(this,m,t=>t.goals),this.unsubCommits=U(this,m,t=>t.commitments),Promise.allSettled([m.getState().loadGoals(),m.getState().loadCommitments()]).then(()=>{this.loaded=!0})}disconnectedCallback(){super.disconnectedCallback(),this.unsubGoals?.(),this.unsubCommits?.()}todaysReminder(){const t=Math.floor(Date.now()/864e5);return Cr[t%Cr.length]}renderSource(t){const e=t.split("ﷺ");return e.length===1?t:e.flatMap((i,s)=>s===0?[i]:[r`<span class="inline-block text-[1.35em] leading-none align-[-0.15em]">\ufdfa</span>`,i])}render(){const t=m.getState(),e=t.goals.filter(n=>!n.archived),i=t.commitments;if(this.loaded&&e.length===0&&i.length===0)return d;const s=this.todaysReminder();return r`<section class="goals-metrics">
      <h1 class="sr-only">Goals</h1>
      <p class="goals-quote">
        <span class="goals-quote-text">${s.text}</span>
        <span class="goals-quote-source">${this.renderSource(s.source)}</span>
      </p>
    </section>`}};Yc([h()],Ko.prototype,"loaded",2);Ko=Yc([T("goals-metrics")],Ko);var om=Object.defineProperty,am=Object.getOwnPropertyDescriptor,hs=(t,e,i,s)=>{for(var n=s>1?void 0:s?am(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&om(e,i,n),n};const Qc=["January","February","March","April","May","June","July","August","September","October","November","December"],Xc=["M","T","W","T","F","S","S"];function rm(t){const e=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())),i=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-i);const s=new Date(Date.UTC(e.getUTCFullYear(),0,1)),n=Math.ceil(((e.getTime()-s.getTime())/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function lm(t){const e=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())),i=e.getUTCDay()||7;return e.setUTCDate(e.getUTCDate()-(i-1)),e}function Jc(t){const e=/^(\d{4})-W(\d{2})$/.exec(t);if(!e||!e[1]||!e[2])return null;const i=Number(e[1]),s=Number(e[2]),n=new Date(Date.UTC(i,0,4)),o=n.getUTCDay()||7,a=new Date(n.getTime()-(o-1)*864e5);return new Date(a.getTime()+(s-1)*7*864e5)}function Zc(t,e){const i=new Date(Date.UTC(t,e,1)),s=lm(i),n=[];for(let o=0;o<6;o++){const a=[];for(let c=0;c<7;c++)a.push(new Date(s.getTime()+(o*7+c)*864e5));const l=a[0];n.push({week:rm(l),days:a})}return n}let Ei=class extends D{constructor(){super(...arguments),this.selected=At(),this.open=!1,this.viewYear=new Date().getUTCFullYear(),this.viewMonth=new Date().getUTCMonth(),this.outsideHandler=t=>{this.open&&(this.contains(t.target)||this.close())},this.keyHandler=t=>{t.key==="Escape"&&this.open&&this.close()}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.outsideHandler),document.addEventListener("keydown",this.keyHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.outsideHandler),document.removeEventListener("keydown",this.keyHandler)}willUpdate(t){if(t.has("open")&&this.open||t.has("selected")&&this.open){const e=Jc(this.selected);if(e){const i=new Date(e.getTime()+2592e5);this.viewYear=i.getUTCFullYear(),this.viewMonth=i.getUTCMonth()}}}close(){this.open=!1,this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}select(t){this.selected=t,this.dispatchEvent(new CustomEvent("select",{detail:{week:t},bubbles:!0,composed:!0})),this.close()}shiftMonth(t){const e=new Date(Date.UTC(this.viewYear,this.viewMonth+t,1));this.viewYear=e.getUTCFullYear(),this.viewMonth=e.getUTCMonth()}goToday(){this.select(At())}render(){if(!this.open)return d;const t=Zc(this.viewYear,this.viewMonth),e=new Date,i=`${e.getUTCFullYear()}-${e.getUTCMonth()}-${e.getUTCDate()}`;return r`
      <div
        class="absolute z-50 mt-1 right-0 top-full w-[280px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-surface shadow-lg p-2 font-ui text-[12px] text-ink"
        @mousedown=${s=>s.stopPropagation()}
      >
        <div class="flex items-center justify-between px-1 pb-2">
          <div class="flex items-center gap-1">
            <button
              class="w-6 h-6 grid place-items-center rounded hover:bg-[var(--hover)] text-muted hover:text-ink"
              aria-label="Previous month"
              @click=${()=>this.shiftMonth(-1)}
            >‹</button>
            <div class="px-1 font-medium">${Qc[this.viewMonth]} ${this.viewYear}</div>
            <button
              class="w-6 h-6 grid place-items-center rounded hover:bg-[var(--hover)] text-muted hover:text-ink"
              aria-label="Next month"
              @click=${()=>this.shiftMonth(1)}
            >›</button>
          </div>
          <button
            class="text-[10px] px-1.5 py-0.5 rounded text-muted hover:text-ink hover:bg-[var(--hover)]"
            @click=${this.goToday}
          >This week</button>
        </div>

        <div class="grid grid-cols-[28px_repeat(7,1fr)] gap-y-0.5 text-[10px] text-muted px-0.5">
          <div class="text-center">Wk</div>
          ${Xc.map(s=>r`<div class="text-center">${s}</div>`)}
        </div>

        <div class="mt-1">
          ${t.map(s=>{const n=s.week===this.selected;return r`
              <button
                class="grid grid-cols-[28px_repeat(7,1fr)] w-full items-center rounded text-[12px] py-0.5 ${n?"bg-[var(--accent-soft)] text-ink":"hover:bg-[var(--hover)] text-muted"}"
                @click=${()=>this.select(s.week)}
                aria-label=${`Select week ${s.week}`}
              >
                <div class="text-center text-[10px] ${n?"text-[var(--accent)] font-medium":"text-muted"}">
                  ${Number(s.week.slice(-2))}
                </div>
                ${s.days.map(o=>{const a=o.getUTCMonth()===this.viewMonth,c=`${o.getUTCFullYear()}-${o.getUTCMonth()}-${o.getUTCDate()}`===i;return r`
                    <div
                      class="h-7 grid place-items-center rounded-sm ${c?"font-semibold text-[var(--accent)]":""} ${a?n?"text-ink":"":"opacity-40"}"
                    >${o.getUTCDate()}</div>
                  `})}
              </button>
            `})}
        </div>
      </div>
    `}};hs([v()],Ei.prototype,"selected",2);hs([v({type:Boolean})],Ei.prototype,"open",2);hs([h()],Ei.prototype,"viewYear",2);hs([h()],Ei.prototype,"viewMonth",2);Ei=hs([T("week-picker")],Ei);var cm=Object.defineProperty,dm=Object.getOwnPropertyDescriptor,_a=(t,e,i,s)=>{for(var n=s>1?void 0:s?dm(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&cm(e,i,n),n};function At(){const t=new Date,e=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())),i=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-i);const s=new Date(Date.UTC(e.getUTCFullYear(),0,1)),n=Math.ceil(((e.getTime()-s.getTime())/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function nn(t,e){const i=/^(\d{4})-W(\d{2})$/.exec(t);if(!i||!i[1]||!i[2])return t;const s=Number(i[1]),n=Number(i[2]),o=new Date(Date.UTC(s,0,4)),a=o.getUTCDay()||7,l=new Date(o.getTime()-(a-4)*864e5),c=new Date(l.getTime()+(n-1+e)*7*864e5);return hm(c)}function hm(t){const e=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())),i=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-i);const s=new Date(Date.UTC(e.getUTCFullYear(),0,1)),n=Math.ceil(((e.getTime()-s.getTime())/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function um(t){const e=/^(\d{4})-W(\d{2})$/.exec(t);if(!e||!e[1]||!e[2])return null;const i=Number(e[1]),s=Number(e[2]),n=new Date(Date.UTC(i,0,4)),o=n.getUTCDay()||7,a=new Date(n.getTime()-(o-1)*864e5),l=new Date(a.getTime()+(s-1)*7*864e5),c=new Date(l.getTime()+6*864e5);return{start:l,end:c}}const Er=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Xe(t){const e=um(t);if(!e)return t;const i=Er[e.start.getUTCMonth()],s=Er[e.end.getUTCMonth()],n=e.start.getUTCDate(),o=e.end.getUTCDate();return i===s?`${i} ${n}–${o}`:`${i} ${n} – ${s} ${o}`}let on=class extends D{constructor(){super(...arguments),this.jump=!1,this.pickerOpen=!1}connectedCallback(){super.connectedCallback(),this.unsub=U(this,m,t=>t.currentWeek)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.()}async goto(t){await m.getState().setWeek(t)}togglePicker(t){t.stopPropagation(),this.pickerOpen=!this.pickerOpen}onPickerSelect(t){this.pickerOpen=!1,t.detail?.week&&this.goto(t.detail.week)}onPickerClose(){this.pickerOpen=!1}render(){const t=m.getState().currentWeek??At(),e=At(),i=t!==e,s=`week-nav-date rounded px-2 whitespace-nowrap tabular-nums font-medium hover:bg-hover ${i?"text-muted hover:text-ink":"text-ink"}`,n="week-nav-arrow w-6 h-6 grid place-items-center rounded text-muted hover:text-ink hover:bg-hover";return r`
      <div class="week-nav-controls flex items-center gap-2 text-sm" role="group" aria-label="Week navigation">
        ${i&&!this.jump?r`<button type="button" class="week-nav-reset rounded px-2 text-xs font-medium text-accent hover:bg-hover whitespace-nowrap" @click=${()=>void this.goto(e)}>This week</button>`:d}
        <div class="week-nav-range relative flex items-center gap-0.5">
          <button type="button" class=${n} aria-label="Previous week" title="Previous week" @click=${()=>void this.goto(nn(t,-1))}>
            <sc-icon name="lucide-chevron-left" class="w-4 h-4"></sc-icon>
          </button>
          ${this.jump?r`<button
                type="button"
                class="week-nav-date rounded px-2 whitespace-nowrap tabular-nums font-medium ${i?"text-muted hover:text-ink hover:bg-hover":"text-ink cursor-default"}"
                aria-label=${i?`${Xe(t)}, back to this week`:`${Xe(t)}, this week`}
                title=${i?"Back to this week":d}
                aria-disabled=${i?"false":"true"}
                @click=${()=>{i&&this.goto(e)}}
              >${Xe(t)}</button>`:r`<button
                type="button"
                class=${s}
                aria-label=${`Pick a week, ${Xe(t)} selected`}
                aria-haspopup="dialog"
                aria-expanded=${this.pickerOpen}
                @click=${this.togglePicker}
              >${Xe(t)}</button>`}
          <button type="button" class=${n} aria-label="Next week" title="Next week" @click=${()=>void this.goto(nn(t,1))}>
            <sc-icon name="lucide-chevron-right" class="w-4 h-4"></sc-icon>
          </button>
          ${this.jump?d:r`<week-picker
                .selected=${t}
                .open=${this.pickerOpen}
                @select=${this.onPickerSelect}
                @close=${this.onPickerClose}
              ></week-picker>`}
        </div>
      </div>
    `}};_a([v({type:Boolean})],on.prototype,"jump",2);_a([h()],on.prototype,"pickerOpen",2);on=_a([T("week-nav")],on);const an=/\[([^\]]+)\]\((https?:\/\/[^)]+)\)|\[([^\]]+)\]\[(https?:\/\/[^\]\s]+)\]|https?:\/\/[^\s]+|\*\*([^*]+)\*\*|~~([^~]+)~~|\*([^*\n]+)\*|_([^_\n]+)_|`([^`]+)`/g;function td(t){const e=[];let i=0,s,n=0;for(an.lastIndex=0;(s=an.exec(t))!==null;){s.index>i&&e.push(t.slice(i,s.index));const[,o,a,l,c,u,p,g,f,b]=s,y=o??l;if(y||s[0].startsWith("http")){const x=y?a??c:s[0];e.push(r`<a
          href=${x}
          data-link-index=${n++}
          target="_blank"
          rel="noopener noreferrer"
          class="underline opacity-70 hover:opacity-100"
          @click=${w=>w.stopPropagation()}
          >${y??x}</a
        >`)}else u?e.push(r`<strong class="font-semibold">${u}</strong>`):p?e.push(r`<s class="opacity-70">${p}</s>`):g||f?e.push(r`<em class="italic">${g??f}</em>`):b&&e.push(r`<code
          class="font-mono text-[0.85em] px-1 py-0.5 rounded"
          style="background:color-mix(in srgb, var(--color-muted) 15%, transparent);"
          >${b}</code
        >`);i=s.index+s[0].length}return i<t.length&&e.push(t.slice(i)),e}function ed(t){const e=[];let i;for(an.lastIndex=0;(i=an.exec(t))!==null;){const s=i[1]??i[3];s?e.push({start:i.index,end:i.index+i[0].length,label:s,url:i[2]??i[4]}):i[0].startsWith("http")&&e.push({start:i.index,end:i.index+i[0].length,label:"",url:i[0]})}return e}function pm(t,e,i,s){const n=ed(t)[e];if(!n)return t;const o=i.replace(/[[\]]/g,"").trim(),a=s.trim().replace(/\(/g,"%28").replace(/\)/g,"%29"),l=a?o?`[${o}](${a})`:a:o;return t.slice(0,n.start)+l+t.slice(n.end)}function rn(t){const e=t.target,i=e.selectionStart??0,s=e.selectionEnd??0;if(i===s)return;const n=(t.clipboardData?.getData("text/plain")??"").trim();if(!/^https?:\/\/\S+$/.test(n))return;const o=e.value.slice(i,s).replace(/[[\]]/g,"");if(!o.trim())return;t.preventDefault();const a=n.replace(/\(/g,"%28").replace(/\)/g,"%29");e.setRangeText(`[${o}](${a})`,i,s,"end"),e.dispatchEvent(new Event("input",{bubbles:!0}))}function id(t){const e=document.getSelection();return!!e&&!e.isCollapsed&&!!e.toString().trim()&&!!e.anchorNode&&t.contains(e.anchorNode)}let ks;function sd(t,e,i){const s=t.target.closest("a[data-link-index]");if(!s)return!1;const n=Number(s.dataset.linkIndex),o=ed(e)[n];return o?(t.preventDefault(),t.stopPropagation(),mm({point:{x:t.clientX,y:t.clientY},font:getComputedStyle(s).fontFamily,label:o.label,url:o.url,onSave:(a,l)=>{const c=pm(e,n,a,l);c!==e&&i(c)}}),!0):!1}function mm(t){ks?.();const e=document.createElement("div");e.className="link-editor fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-3 shadow-lg",e.style.fontFamily=t.font,e.style.width="320px",e.setAttribute("role","dialog"),e.setAttribute("aria-label","Edit link"),document.body.appendChild(e);let i=!1;const s=()=>{i||(i=!0,document.removeEventListener("pointerdown",n,!0),window.removeEventListener("resize",s),at(d,e),e.remove(),ks===s&&(ks=void 0))};ks=s;const n=f=>{f.composedPath().includes(e)||s()},o=f=>e.querySelector(`input[name=${f}]`),a=()=>{const f=o("label").value,b=o("url").value;s(),t.onSave(f,b)},l=f=>{f.stopPropagation(),f.key==="Enter"?(f.preventDefault(),a()):f.key==="Escape"&&(f.preventDefault(),s())},c="w-full rounded-md border border-line bg-transparent px-2.5 py-1.5 text-sm text-ink outline-none focus:border-accent",u="mb-1 block text-[11px] font-medium uppercase tracking-wide text-muted";at(r`
    <label class="block">
      <span class=${u}>Label</span>
      <input name="label" class=${c} .value=${t.label} placeholder="Text to show" @keydown=${l} />
    </label>
    <label class="mt-2 block">
      <span class=${u}>URL</span>
      <input name="url" type="url" class=${c} .value=${t.url} placeholder="https://" @keydown=${l} />
    </label>
    <div class="mt-3 flex items-center justify-end gap-2">
      <button type="button" class="rounded-md px-3 py-1.5 text-sm text-muted hover:bg-hover hover:text-ink" @click=${s}>Cancel</button>
      <button type="button" class="rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-white hover:opacity-90" @click=${a}>Save</button>
    </div>
  `,e);const p=e.getBoundingClientRect();e.style.left=`${Math.max(8,Math.min(t.point.x,window.innerWidth-p.width-8))}px`,e.style.top=`${Math.max(8,Math.min(t.point.y,window.innerHeight-p.height-8))}px`,document.addEventListener("pointerdown",n,!0),window.addEventListener("resize",s);const g=o("label");g.focus({preventScroll:!0}),g.select()}var fm=Object.defineProperty,gm=Object.getOwnPropertyDescriptor,ce=(t,e,i,s)=>{for(var n=s>1?void 0:s?gm(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&fm(e,i,n),n};let Ht=class extends D{constructor(){super(...arguments),this.grouped=!1,this.index=0,this.highlight=!1,this.editing=!1,this.dragOverPos=null,this.onPendingDelete=()=>this.requestUpdate(),this.onRowTap=t=>{!se()||this.editing||t.target.closest("button, textarea, a")||(this.clearHighlight(),ri({kind:"commit",id:this.commit.id}))},this.onContextMenu=t=>{if(se()||this.editing)return;const e=this.commit.id;if(sd(t,this.commit.title,s=>void m.getState().updateCommitment(e,{title:s}))||t.target.closest("a, textarea"))return;t.preventDefault(),this.clearHighlight();const i=this.commit;Kc({anchor:t.currentTarget,point:{x:t.clientX,y:t.clientY},label:i.title,onQuote:()=>Pa(i.title,Fs(this.linkedGoal?.title),`task:${i.id}`),onFix:()=>Aa(i.id,i.title),extra:[{label:"Change goal or key result",run:()=>this.openPicker()},{label:"Set target",run:()=>void this.editTarget()},{label:i.recurring?"Stop repeating":"Repeat weekly",run:()=>void m.getState().updateCommitment(i.id,{recurring:!i.recurring})}]})},this.editingTarget=!1,this.dismissCounter=t=>{this.querySelector(".week-counter")?.contains(t.target)||this.closeCounter()},this.onDragStart=t=>{t.dataTransfer&&(t.dataTransfer.setData("text/x-commit-id",String(this.commit.id)),t.dataTransfer.setData("text/plain",this.commit.title),t.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.dragOverPos=null},this.onDragOver=t=>{if(!t.dataTransfer?.types.includes("text/x-commit-id"))return;t.preventDefault(),t.dataTransfer.dropEffect="move";const e=t.currentTarget.getBoundingClientRect();this.dragOverPos=t.clientY<e.top+e.height/2?"before":"after"},this.onDragLeave=()=>{this.dragOverPos=null},this.onDrop=async t=>{const e=t.dataTransfer?.getData("text/x-commit-id"),i=e?Number(e):NaN,s=this.dragOverPos;if(this.dragOverPos=null,!Number.isFinite(i)||i===this.commit.id)return;t.preventDefault();const n=m.getState(),o=n.commitments.findIndex(p=>p.id===i);let a=s==="after"?this.index+1:this.index;o>=0&&o<a&&(a-=1);const l=n.commitments[o],c=this.linkedGoal?.id??null,u=this.grouped&&l&&(Qi(l,n.goals)?.id??null)!==c;l&&(u||l.hidden!==this.commit.hidden)&&await n.updateCommitment(i,{...l.hidden!==this.commit.hidden?{hidden:this.commit.hidden===1}:{},...u?{goalId:c}:{}}),await n.reorderCommitment(i,a)}}connectedCallback(){super.connectedCallback(),this.unsub=U(this,m,t=>t.goals),this.unsubFocused=U(this,m,t=>t.focusedRowKey),window.addEventListener(ai,this.onPendingDelete)}disconnectedCallback(){super.disconnectedCallback(),this.closeCounter(),this.unsub?.(),this.unsubFocused?.(),this.detachSwipe?.(),this.detachSwipe=void 0,window.removeEventListener(ai,this.onPendingDelete)}updated(t){if(t.has("editing")&&this.editing&&this.editInput&&(this.editInput.focus(),this.editInput.select(),this.editInput.dataset.quoteSkip="1",this.autoGrow(this.editInput)),this.style.display=Ca(`commit:${this.commit.id}`)?"none":"",!this.detachSwipe){const e=this.querySelector("li.commit-li");e&&(this.detachSwipe=Ea(e,{onRight:()=>{const i=this.commit;if(i.publisher_count!=null)return;const s=i.done===1;this.clearHighlight(),m.getState().updateCommitment(i.id,{done:!s}),Ue(s?"Marked not done":"Completed",{onUndo:()=>void m.getState().updateCommitment(i.id,{done:s})})},onLeft:()=>Ho(this.commit)}))}}autoGrow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}get linkedGoal(){return Qi(this.commit,m.getState().goals)}async toggleDone(t){t.stopPropagation(),this.clearHighlight(),await m.getState().updateCommitment(this.commit.id,{done:!this.commit.done})}async toggleRecurring(t){t.stopPropagation(),this.clearHighlight(),await m.getState().updateCommitment(this.commit.id,{recurring:!this.commit.recurring})}onDelete(t){t.stopPropagation(),Ho(this.commit)}onShow(t){t.stopPropagation(),m.getState().updateCommitment(this.commit.id,{hidden:!1})}goalButton(){const t=this.linkedGoal,e=t?.symbol?Ti[t.symbol]:void 0,i=t?.title??"Assign goal or key result";return r`<button type="button" class="commit-goal-inline" title=${i}
      aria-label=${t?`Change goal: ${i}`:i}
      style=${t?.color?`--goal-color:var(--nsc-${t.color})`:""}
      @click=${s=>{s.stopPropagation(),this.openPicker()}}>
      ${e?tt(Si(e)):t?r`<span class="w-2.5 h-2.5 rounded-full bg-current"></span>`:r`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 1.5 14.4 9.6 22.5 12 14.4 14.4 12 22.5 9.6 14.4 1.5 12 9.6 9.6Z"/>
          </svg>`}
    </button>`}openPicker(){const t=this.querySelector(".commit-goal-inline")??this;this.dispatchEvent(new CustomEvent("open-picker",{detail:{commitId:this.commit.id,anchor:t},bubbles:!0,composed:!0}))}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("commit-touched",{detail:{id:this.commit.id},bubbles:!0,composed:!0}))}startEdit(t){if(t.stopPropagation(),this.clearHighlight(),!id(this)){if(se()){if(t.target.closest("a"))return;ri({kind:"commit",id:this.commit.id});return}this.editing=!0}}async commitEdit(t){if(!this.editing)return;const i=(this.editInput?.value??"").trim(),s=this.commit.title;this.editing=!1,t&&i&&i!==s&&await m.getState().updateCommitment(this.commit.id,{title:i})}onEditKey(t){t.key==="Enter"?(t.preventDefault(),this.commitEdit(!0)):t.key==="Escape"&&(t.preventDefault(),this.commitEdit(!1))}closeCounter(){this.expandedCounterId=void 0,document.removeEventListener("pointerdown",this.dismissCounter,!0),document.removeEventListener("focusin",this.dismissCounter,!0)}expandCounter(){this.expandedCounterId=this.commit.id,document.addEventListener("pointerdown",this.dismissCounter,!0),document.addEventListener("focusin",this.dismissCounter,!0)}async editTarget(){this.closeCounter(),this.editingTarget=!0,await this.updateComplete;const t=this.querySelector(".week-counter input");t?.focus(),t?.select()}counter(t){const e=zs(t),i=t.publisher_count??(t.done?e:t.weekly_count??0),s=t.publisher_count!=null,n=!s&&this.expandedCounterId===t.id,o=a=>m.getState().updateCommitment(t.id,{weeklyDelta:a});return r`<span class="week-counter" @keydown=${a=>{a.key==="Escape"&&this.closeCounter()}} @click=${a=>a.stopPropagation()}>
      ${n?r`<button aria-label="Decrease count" ?disabled=${!i} @click=${()=>o(-1)}>−</button>`:d}
      ${this.editingTarget?r`<input aria-label="Task target" type="number" min="1" max="999" .value=${String(e)}
        @keydown=${a=>{const l=a.currentTarget;a.key==="Escape"&&(l.value=String(e)),(a.key==="Escape"||a.key==="Enter")&&(a.preventDefault(),l.blur())}}
        @blur=${a=>{this.editingTarget=!1;const l=a.currentTarget;l.value&&l.validity.valid&&l.valueAsNumber!==e&&m.getState().updateCommitment(t.id,{weeklyTarget:l.valueAsNumber})}} />`:!s&&!n?r`<button aria-expanded="false" aria-label=${`${i} of ${e}. Adjust count`}
            @click=${this.expandCounter}>${i}/${e}</button>`:r`<button title=${s?"From Publisher · Change target":"Change target"} aria-label=${`${i} of ${e}. Change target`}
          @click=${this.editTarget}>${i}/${e}</button>`}
      ${n?r`<button aria-label="Increase count" ?disabled=${!!t.done} @click=${()=>o(1)}>+</button>`:d}
    </span>`}render(){const t=this.commit,e=this.linkedGoal,i=e?.keyResults.find(c=>c.id===t.key_result_id),s=t.done===1,n=s?"shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-accent border-accent":"shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-transparent border-line hover:border-ink",o=`commit:${t.id}`,l=m.getState().focusedRowKey===o?"bg-hover":"";return r`
      <li
        class="wk-row commit-li group/row flex items-center gap-2 py-1.5 pl-4 pr-2 -mx-2 rounded hover:bg-hover ${l} ${this.dragOverPos==="before"?"border-t-2 border-t-accent":this.dragOverPos==="after"?"border-b-2 border-b-accent":"border-t-2 border-b-2 border-transparent"}"
        data-id=${t.id}
        data-row-key=${o}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @click=${this.onRowTap}
        @contextmenu=${this.onContextMenu}
      >
        <span
          class="commit-handle shrink-0 cursor-grab text-muted opacity-0 group-hover/row:opacity-60 hover:!opacity-100 select-none leading-none"
          title="Drag to reorder or move to another goal"
          style="font-size:14px;letter-spacing:-1px;"
          draggable="true"
          @dragstart=${this.onDragStart}
          @dragend=${this.onDragEnd}
        >⠿</span>
        <button
          type="button"
          class="commit-check row-check ${n}"
          style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
          ?disabled=${t.publisher_count!=null}
          title=${t.publisher_count!=null?"Tracked by Publisher":d}
          aria-label=${t.publisher_count!=null?"Tracked by Publisher":s?"Mark incomplete":"Mark complete"}
          @click=${this.toggleDone}
        >
          ${s?r`<svg
                width="10"
                height="10"
                viewBox="0 0 16 16"
                fill="none"
                stroke="#fff"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="transition: transform .14s cubic-bezier(.34,1.56,.64,1);"
              ><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`:d}
        </button>
        ${this.goalButton()}
        <div class="commit-body flex-1 min-w-0 flex items-center gap-2">
        ${this.editing?r`
              <textarea
                class="inline-edit flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none p-0 resize-none overflow-hidden leading-snug"
                rows="1"
                data-quote-from=${Fs(e?.title)}
                @pointerdown=${c=>delete c.currentTarget.dataset.quoteSkip}
                @keydown=${c=>{delete c.currentTarget.dataset.quoteSkip,this.onEditKey(c)}}
                .value=${t.title}
                @input=${c=>this.autoGrow(c.target)}
                @paste=${rn}
                @blur=${()=>this.commitEdit(!0)}
              ></textarea>
            `:r`
              <span
                class="commit-title min-w-0 text-sm cursor-text ${s?"line-through text-muted":t.hidden?"text-muted":this.highlight?"font-medium":"text-ink"}"
                style=${this.highlight&&!s?"color:var(--nsc-green);":""}
                data-quote-from=${Fs(e?.title)}
                @click=${this.startEdit}
                title=${i?.title??d}
              >${td(t.title)}</span>
            `}
        ${""}
        ${!s&&!t.recurring&&(t.carried??0)>=2?r`<span class="commit-pulled ${(t.carried??0)>=3?"is-stuck":""}"
              title=${`Pulled forward ${t.carried} weeks without being done. Do it, park it in Backlog, or delete it.`}
              >Pulled ${t.carried}×</span>`:d}
        ${t.owner==="agent"?r`<span
              class="shrink-0 self-center text-[11px] text-muted px-1.5 py-0.5 rounded-full leading-none"
              style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
              title="An agent owns this task and may pick it up"
              >agent</span
            >`:d}
        ${t.recurring?r`<button
          class="commit-repeat-btn text-accent w-6 h-6 grid place-items-center rounded hover:bg-hover"
          aria-label="Stop repeating weekly"
          aria-pressed="true"
          title="Repeats every week. Click to stop."
          @click=${this.toggleRecurring}
        ><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m17 2 4 4-4 4"></path><path d="M3 11v-1a4 4 0 0 1 4-4h14"></path>
          <path d="m7 22-4-4 4-4"></path><path d="M21 13v1a4 4 0 0 1-4 4H3"></path>
        </svg></button>`:d}
        ${this.editingTarget||zs(t)>1?this.counter(t):d}
        ${t.hidden?r`<button
          class="commit-show ml-auto w-5 h-5 grid place-items-center text-muted hover:text-ink opacity-0 group-hover/row:opacity-100 focus:opacity-100 transition-opacity"
          aria-label=${`Show task: ${t.title}`}
          title="Show in the week again"
          @click=${this.onShow}
        ><span style="width:14px;height:14px;display:inline-flex;">${tt(Si(Ti.eye))}</span></button>`:d}
        <button
          class="commit-del ${t.hidden?"":"ml-auto"} w-5 h-5 grid place-items-center text-muted hover:text-ink opacity-0 group-hover/row:opacity-100 transition-opacity"
          aria-label=${t.hidden?"Delete for good":"Hide"}
          title=${t.hidden?"Delete for good":"Hide (Undo for a few seconds)"}
          @click=${this.onDelete}
        >×</button>
        </div>
      </li>
    `}};ce([v({attribute:!1})],Ht.prototype,"commit",2);ce([v({type:Boolean})],Ht.prototype,"grouped",2);ce([v({attribute:!1})],Ht.prototype,"index",2);ce([v({type:Boolean})],Ht.prototype,"highlight",2);ce([h()],Ht.prototype,"editing",2);ce([h()],Ht.prototype,"dragOverPos",2);ce([Q("textarea.inline-edit")],Ht.prototype,"editInput",2);ce([h()],Ht.prototype,"editingTarget",2);ce([h()],Ht.prototype,"expandedCounterId",2);Ht=ce([T("commit-row")],Ht);var bm=Object.defineProperty,vm=Object.getOwnPropertyDescriptor,mi=(t,e,i,s)=>{for(var n=s>1?void 0:s?vm(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&bm(e,i,n),n};const ym=448,Ri=8;function $s(t,e,i=""){const s=Ti[t];return s?r`<span
    class="inline-flex items-center justify-center shrink-0 ${i}"
    style="width:${e}px;height:${e}px"
    >${tt(Si(s))}</span
  >`:d}let Le=class extends D{constructor(){super(...arguments),this.anchor=null,this.currentGoalId=null,this.currentKeyResultId=null,this.query="",this.expanded=null,this.outsideClickHandler=t=>{const e=t.target;e&&(this.contains(e)||this.anchor&&this.anchor.contains(e)||this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})))}}connectedCallback(){super.connectedCallback(),this.unsub=U(this,m,t=>t.goals),requestAnimationFrame(()=>{document.addEventListener("click",this.outsideClickHandler),this.searchEl?.focus()})}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),document.removeEventListener("click",this.outsideClickHandler)}updated(){this.positionToAnchor()}positionToAnchor(){if(!this.anchor)return;const t=this.anchor.getBoundingClientRect(),e=window.innerWidth,i=this.firstElementChild?.getBoundingClientRect().width||ym;this.style.position="fixed",this.style.zIndex="1000";const s=e-i-Ri;this.style.left=`${Math.max(Ri,Math.min(t.left,s))}px`;const n=this.getBoundingClientRect().height||320,o=window.innerHeight-t.bottom,a=t.top;o>=n+Ri||o>=a?(this.style.top=`${t.bottom+6}px`,this.style.bottom="",this.style.maxHeight=`${Math.max(160,o-Ri)}px`):(this.style.top="",this.style.bottom=`${window.innerHeight-t.top+6}px`,this.style.maxHeight=`${Math.max(160,a-Ri)}px`),this.style.display="flex",this.style.flexDirection="column"}activeGoals(){return m.getState().goals.filter(t=>t.status==="active")}expandedSet(t){if(this.expanded)return this.expanded;const e=new Set,i=this.currentKeyResultId!=null?t.find(s=>(s.keyResults??[]).some(n=>n.id===this.currentKeyResultId)):t.find(s=>s.id===this.currentGoalId);return i&&e.add(i.id),this.expanded=e,e}toggleGoal(t,e){e.stopPropagation();const i=new Set(this.expandedSet(this.activeGoals()));i.has(t)?i.delete(t):i.add(t),this.expanded=i}buildItems(){const t=this.query.trim().toLowerCase(),e=this.activeGoals(),i=this.expandedSet(e),s=[];for(const n of e){const o=n.keyResults??[],a=n.title.toLowerCase();if(!(!t||a.includes(t)||o.some(u=>u.title.toLowerCase().includes(t))))continue;const c=t?!0:i.has(n.id);if(s.push({kind:"goal",id:n.id,label:n.title,current:this.currentGoalId===n.id&&this.currentKeyResultId==null,krCount:o.length,expanded:c}),!!c)for(const u of o)t&&!a.includes(t)&&!u.title.toLowerCase().includes(t)||s.push({kind:"kr",id:u.id,parent:n.id,label:u.title,current:this.currentKeyResultId===u.id})}return t||s.push({kind:"none",label:"None",current:this.currentGoalId==null&&this.currentKeyResultId==null}),s}pick(t){let e;t.kind==="none"?e={goalId:null,keyResultId:null}:t.kind==="goal"?e={goalId:t.id,keyResultId:null}:e={goalId:null,keyResultId:t.id},this.dispatchEvent(new CustomEvent("pick",{detail:e,bubbles:!0,composed:!0}))}onSearchKey(t){if(t.key==="Escape"){if(t.preventDefault(),this.query){this.query="";return}this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}));return}if(t.key==="Enter"&&this.query.trim()){const e=this.buildItems(),i=e.find(s=>s.kind==="kr")??e.find(s=>s.kind==="goal");i&&(t.preventDefault(),this.pick(i))}}renderCheck(t){return t?$s("check",14,"text-accent ml-auto"):d}renderRow(t){const e="flex items-center gap-2 min-h-8 px-2 py-1.5 rounded-md cursor-pointer text-sm select-none transition-colors",i=t.current?"bg-accent-soft":"hover:bg-hover";if(t.kind==="none")return r`
        <li
          class="${e} ${i} text-muted"
          role="option"
          aria-selected=${t.current?"true":"false"}
          @click=${()=>this.pick(t)}
        >
          <span class="w-5 shrink-0"></span>
          <span class="truncate flex-1">${t.label}</span>
          ${this.renderCheck(t.current)}
        </li>
      `;if(t.kind==="goal"){const s=t.krCount>0;return r`
        <li
          class="${e} ${i} mt-1 font-semibold text-ink"
          role="option"
          aria-selected=${t.current?"true":"false"}
          @click=${()=>this.pick(t)}
        >
          ${s?r`<button
                type="button"
                class="w-5 h-5 grid place-items-center rounded text-muted hover:text-ink hover:bg-hover shrink-0 transition-transform ${t.expanded?"rotate-90":""}"
                aria-label=${t.expanded?"Collapse key results":"Expand key results"}
                aria-expanded=${t.expanded?"true":"false"}
                @click=${n=>this.toggleGoal(t.id,n)}
              >
                ${$s("chevron-right",14)}
              </button>`:r`<span class="w-5 shrink-0"></span>`}
          <span class="flex-1 min-w-0 line-clamp-2 leading-snug">${t.label}</span>
          ${this.renderCheck(t.current)}
        </li>
      `}return r`
      <li
        class="${e} ${i} pl-14 text-ink/85"
        role="option"
        aria-selected=${t.current?"true":"false"}
        @click=${()=>this.pick(t)}
      >
        <span class="flex-1 min-w-0 line-clamp-2 leading-snug">${t.label}</span>
        ${this.renderCheck(t.current)}
      </li>
    `}render(){const t=this.buildItems(),e=t.some(i=>i.kind!=="none");return r`
      <div
        class="w-[28rem] max-w-[calc(100vw-1rem)] min-h-0 flex flex-col bg-popover rounded-xl overflow-hidden"
        style="box-shadow: var(--popover-shadow)"
        role="dialog"
        aria-label="Assign to goal or key result"
        @click=${i=>i.stopPropagation()}
      >
        <div class="flex items-center gap-2 h-9 px-3 border-b border-line text-muted shrink-0">
          ${$s("search",14)}
          <input
            class="cp-search flex-1 min-w-0 h-full bg-transparent text-sm text-ink placeholder:text-muted border-0 outline-none focus:outline-none focus:ring-0"
            type="text"
            placeholder="Search goals or KRs…"
            autocomplete="off"
            spellcheck="false"
            .value=${this.query}
            @input=${i=>{this.query=i.target.value}}
            @keydown=${this.onSearchKey}
          />
          ${this.query?r`<button
                type="button"
                class="w-5 h-5 grid place-items-center rounded hover:bg-hover hover:text-ink shrink-0"
                aria-label="Clear search"
                @click=${()=>{this.query="",this.searchEl?.focus()}}
              >
                ${$s("x",12)}
              </button>`:d}
        </div>
        <ul class="flex-1 min-h-0 overflow-y-auto p-1" role="listbox">
          ${t.map(i=>this.renderRow(i))}
          ${e?d:r`<li class="px-3 py-6 text-sm text-muted text-center">
                No goals or KRs match “${this.query.trim()}”
              </li>`}
        </ul>
      </div>
    `}};mi([v({attribute:!1})],Le.prototype,"anchor",2);mi([v({type:Number})],Le.prototype,"currentGoalId",2);mi([v({type:Number})],Le.prototype,"currentKeyResultId",2);mi([h()],Le.prototype,"query",2);mi([h()],Le.prototype,"expanded",2);mi([Q(".cp-search")],Le.prototype,"searchEl",2);Le=mi([T("category-picker")],Le);var xm=Object.defineProperty,wm=Object.getOwnPropertyDescriptor,Ce=(t,e,i,s)=>{for(var n=s>1?void 0:s?wm(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&xm(e,i,n),n};let oe=class extends D{constructor(){super(...arguments),this.grouped=!1,this.mode="open",this.matchingIds=null,this.pickerCommitId=null,this.pickerAnchor=null,this.dragOverIdea=!1,this.highlightIds=sn("commitment"),this.onFresh=()=>{this.highlightIds=sn("commitment")},this.flash=new en(this,"commitment"),this.onOpsEvent=t=>{const e=t.detail;this.flash.take(e),this.mode==="open"&&e?.action==="refresh"&&e.added?.kind==="commitment"&&Sn("commitment",e.added.id)},this.onCommitTouched=t=>{const e=t.detail?.id;e!=null&&Uc("commitment",e)},this.onIdeaDragOver=t=>{if(t.dataTransfer?.types.includes("text/x-commit-id")){t.preventDefault(),t.dataTransfer.dropEffect="move";return}this.mode==="open"&&t.dataTransfer?.types.includes("text/x-idea-id")&&(t.preventDefault(),t.dataTransfer.dropEffect="move",this.dragOverIdea=!0)},this.onIdeaDragLeave=()=>{this.dragOverIdea=!1},this.onIdeaDrop=async t=>{if(t.defaultPrevented)return;const e=t.target.closest("[data-week-goal]"),i=this.grouped&&e?Number(e.dataset.weekGoal)||null:void 0,s=Number(t.dataTransfer?.getData("text/x-commit-id"));if(s){t.preventDefault();const a=m.getState(),l=a.commitments.find(p=>p.id===s),c=this.mode==="hidden",u=i!==void 0&&l&&l.goal_id!==i;l&&(u||l.hidden===1!==c)&&await a.updateCommitment(s,{...l.hidden===1!==c?{hidden:c}:{},...u?{goalId:i}:{}});return}if(this.mode!=="open")return;const n=t.dataTransfer?.getData("text/x-idea-id");if(!n)return;t.preventDefault(),this.dragOverIdea=!1;const o=(t.dataTransfer?.getData("text/plain")||"").trim();o&&await Tn(Number(n),o,i)}}connectedCallback(){super.connectedCallback(),this.unsubCommits=U(this,m,t=>t.commitments),this.unsubGoals=U(this,m,t=>t.goals),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener(Yi,this.onFresh),this.onFresh()}disconnectedCallback(){document.removeEventListener(Yi,this.onFresh),super.disconnectedCallback(),this.unsubCommits?.(),this.unsubGoals?.(),document.removeEventListener("ops-event",this.onOpsEvent)}onOpenPicker(t){if(this.pickerCommitId===t.detail.commitId){this.closePicker();return}this.pickerCommitId=t.detail.commitId,this.pickerAnchor=t.detail.anchor}closePicker(){this.pickerCommitId=null,this.pickerAnchor=null}async onPick(t){const e=this.pickerCommitId;if(e==null)return;this.closePicker();const i=m.getState(),s=i.commitments.find(a=>a.id===e),{goalId:n,keyResultId:o}=t.detail;await i.updateCommitment(e,n&&n!==s?.goal_id?{goalId:n}:{goalId:n,keyResultId:o})}row(t,e){return r`<commit-row .grouped=${this.grouped} class=${this.flash.cls(t.id)} data-flash=${this.flash.key(t.id)} .commit=${t} .index=${e.indexOf(t)} .highlight=${this.highlightIds.has(t.id)}></commit-row>`}async focusAdd(t){this.addGoal=t,await this.updateComplete,this.querySelector(".new-commit-title")?.focus()}async add(t,e){const i=t.value.trim();if(i){t.value="";try{const s=m.getState(),n=e===void 0?Kd(i,s.goals.filter(a=>a.status==="active"&&!a.archived).flatMap(a=>a.keyResults)):null,o=await s.createCommitment({title:i,goalId:e,keyResultId:n,keepOther:e===null});qc(o,i)}catch{t.value||(t.value=i),$t(`Couldn't add: ${i}`,"error")}}}groups(t,e){const i=m.getState().goals,s=new Map;for(const a of t){const l=Qi(a,i)?.id??null;s.has(l)||s.set(l,[]),s.get(l).push(a)}const n=i.filter(a=>s.has(a.id)).map(a=>a.id),o=this.mode==="open"&&!this.matchingIds;return $i([...n,...s.has(null)?[null]:[]],a=>a,a=>{const l=i.find(u=>u.id===a),c=l?.title??"Other";return r`<li class="week-group" data-week-goal=${a??""}>
        <h3 class="text-sm font-semibold text-ink">${c}
          ${o&&(!l||l.status==="active"&&!l.archived)?r`
            <button type="button" aria-label=${`Add a task to ${c}`}
              @click=${()=>this.focusAdd(a)}>+</button>`:d}
        </h3>
        <ul>
          ${$i(s.get(a)??[],u=>u.id,u=>this.row(u,e))}
          ${o&&this.addGoal===a?this.addField(a):d}
        </ul>
      </li>`})}addField(t){return r`<li class="week-add" data-week-goal=${t??""}>
      <label class="flex items-center gap-2 pl-4 pr-2 -mx-2 rounded text-sm">
        <span class="commit-handle shrink-0" aria-hidden="true"></span>
        <span class="week-add-circle row-check shrink-0" aria-hidden="true"></span>
        <span class="w-5 shrink-0" aria-hidden="true"></span>
        <input type="text" class="new-commit-title flex-1 min-w-0 bg-transparent text-ink focus:outline-none"
          placeholder="Add a task" aria-label="Add a task"
          @paste=${rn} @blur=${e=>{this.add(e.currentTarget,t),this.addGoal=void 0}}
          @keydown=${e=>{const i=e.currentTarget;e.key==="Enter"&&!e.isComposing&&(e.preventDefault(),this.add(i,t)),e.key==="Escape"&&(i.value="",i.blur())}} />
      </label>
    </li>`}render(){const t=m.getState().commitments,e=t.filter(n=>(this.mode==="hidden"?n.hidden:!n.hidden&&(this.mode==="done"?n.done:!n.done))&&(!this.matchingIds||this.matchingIds.has(n.id))),i=this.grouped&&this.addGoal!==void 0&&e.some(n=>(Qi(n,m.getState().goals)?.id??null)===this.addGoal),s=e.find(n=>n.id===this.pickerCommitId)??null;return r`
      <ul
        class="commits"
        style=${this.mode==="open"&&this.dragOverIdea?"min-height:32px;box-shadow:inset 0 0 0 1.5px var(--accent);border-radius:12px;":"min-height:8px;"}
        @open-picker=${this.onOpenPicker}
        @commit-touched=${this.onCommitTouched}
        @dragover=${this.onIdeaDragOver}
        @dragleave=${this.onIdeaDragLeave}
        @drop=${this.onIdeaDrop}
      >
        ${this.grouped?this.groups(e,t):$i(e,n=>n.id,n=>this.row(n,t))}
        ${this.mode==="open"&&!this.matchingIds?this.flash.ghosts.map(n=>r`<li class="wk-row agent-flash agent-flash-removed flex items-center gap-2 py-1 pl-4 pr-2 -mx-2 border-t-2 border-b-2 border-transparent"
              data-flash=${this.flash.key(n.id)} title="Removed by the agent. Click to dismiss.">${n.title}</li>`):d}
        ${this.mode==="open"&&!this.matchingIds&&!i?this.addField():d}
      </ul>
      ${s&&this.pickerAnchor?r`
            <category-picker
              .anchor=${this.pickerAnchor}
              .currentGoalId=${s.goal_id}
              .currentKeyResultId=${s.key_result_id}
              @pick=${this.onPick}
              @close=${this.closePicker}
            ></category-picker>
          `:d}
    `}};Ce([v({type:Boolean})],oe.prototype,"grouped",2);Ce([v()],oe.prototype,"mode",2);Ce([v({attribute:!1})],oe.prototype,"matchingIds",2);Ce([h()],oe.prototype,"pickerCommitId",2);Ce([h()],oe.prototype,"pickerAnchor",2);Ce([h()],oe.prototype,"dragOverIdea",2);Ce([h()],oe.prototype,"highlightIds",2);Ce([h()],oe.prototype,"addGoal",2);oe=Ce([T("weekly-commits")],oe);function La(t){const e=t.trim().toLocaleLowerCase();if(!e)return null;const i=e.split(/\s+/);return s=>{const n=s.toLocaleLowerCase();return i.every(o=>n.includes(o))}}var km=Object.defineProperty,$m=Object.getOwnPropertyDescriptor,Ra=(t,e,i,s)=>{for(var n=s>1?void 0:s?$m(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&km(e,i,n),n};let ln=class extends D{constructor(){super(...arguments),this.selected=At(),this.open=!1}toggle(){this.dispatchEvent(new CustomEvent("toggle",{detail:{open:!this.open},bubbles:!0,composed:!0}))}pick(t){this.dispatchEvent(new CustomEvent("select",{detail:{week:t},bubbles:!0,composed:!0}))}render(){const t=new Date,e=l=>l.getUTCFullYear()===t.getFullYear()&&l.getUTCMonth()===t.getMonth()&&l.getUTCDate()===t.getDate(),i=Jc(this.selected),s=i&&new Date(i.getTime()+3*864e5),n=s?.getUTCFullYear()??t.getFullYear(),o=s?.getUTCMonth()??t.getMonth(),a=this.open||!i?Zc(n,o):[{week:this.selected,days:Array.from({length:7},(l,c)=>new Date(i.getTime()+c*864e5))}];return r`<div class="week-month ${this.open?"is-open":"is-folded"}">
      <div class="week-month-head">
        <span class="week-month-name">${Qc[o]} ${n}</span>
        <button type="button" class="week-month-arrow week-month-toggle" aria-expanded=${this.open?"true":"false"}
          aria-label=${this.open?"Show this week only":"Show the whole month"} title=${this.open?"Show this week only":"Show the whole month"}
          @click=${()=>this.toggle()}>
          <sc-icon name=${this.open?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon>
        </button>
      </div>
      <div class="week-month-days" aria-hidden="true">${Xc.map(l=>r`<span>${l}</span>`)}</div>
      ${a.map(l=>r`<button type="button"
          class="week-month-row ${l.week===this.selected?"is-open":""}"
          aria-label=${`Open the week of ${Xe(l.week)}`}
          aria-current=${l.week===this.selected?"true":"false"}
          @click=${()=>this.pick(l.week)}>
          ${l.days.map(c=>r`<span class="week-month-day ${!this.open||c.getUTCMonth()===o?"":"is-out"} ${e(c)?"is-today":""}">${c.getUTCDate()}</span>`)}
        </button>`)}
    </div>`}};Ra([v()],ln.prototype,"selected",2);Ra([v({type:Boolean})],ln.prototype,"open",2);ln=Ra([T("week-month")],ln);var Sm=Object.defineProperty,Tm=Object.getOwnPropertyDescriptor,He=(t,e,i,s)=>{for(var n=s>1?void 0:s?Tm(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Sm(e,i,n),n};const Cm=600,Em=new Intl.DateTimeFormat("en-GB",{weekday:"short"}),Dm=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),Mm=t=>Dm.format(t),Dr=t=>new Date(t).setHours(0,0,0,0),Wo="mana.meetings.",Mr="mana.weekCard.open";function Pm(t){try{return JSON.parse(localStorage.getItem(Wo+t)||"null")}catch{return null}}function Am(t){try{localStorage.setItem(Wo+t.week,JSON.stringify(t));const e=Object.keys(localStorage).filter(i=>i.startsWith(Wo)).sort();for(const i of e.slice(0,-4))localStorage.removeItem(i)}catch{}}let ke=class extends D{constructor(){super(...arguments),this.events=!0,this.taskQuery="",this.data=null,this.narrow=!1,this.unfolded=!1,this.showEarlier=!1,this.showAll=localStorage.getItem(Mr)==="1",this.sizer=new ResizeObserver(([t])=>{t&&(this.narrow=t.contentRect.width<=Cm)}),this.loadedFor=null,this.onOps=t=>{t.detail?.action==="refresh"&&this.load(!0)},this.scrolledFor="",this.markOverflow=()=>{const t=this.querySelector(".week-card-scroll");t&&t.classList.toggle("has-more",t.scrollTop+t.clientHeight<t.scrollHeight-2)}}setShowAll(t){this.showAll=t,t||(this.showEarlier=!1);try{localStorage.setItem(Mr,t?"1":"0")}catch{}}connectedCallback(){super.connectedCallback(),this.unsub=U(this,m,t=>t.currentWeek),this.sizer.observe(this.closest(".planner-panel")??this),document.addEventListener("ops-event",this.onOps),this.timer=window.setInterval(()=>{document.visibilityState==="visible"&&this.load(!0)},10*6e4)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.sizer.disconnect(),document.removeEventListener("ops-event",this.onOps),window.clearInterval(this.timer),this.request?.abort(),this.loadedFor=null}updated(){const t=m.getState().currentWeek??At();this.events&&t!==this.loadedFor&&this.load(!1),this.scrollToNext(),this.markOverflow()}scrollToNext(){const t=this.querySelector(".week-card-scroll"),e=this.data?`${this.data.week}:${this.data.fetchedAt}`:"";if(!t||!e||e===this.scrolledFor)return;this.scrolledFor=e;const i=s=>{if(t.clientHeight===0&&s>0){setTimeout(()=>i(s-1),30);return}const n=t.querySelector(".meeting-row:not(.is-over)");t.scrollTop=n?Math.max(0,n.offsetTop-4):0,this.markOverflow()};setTimeout(()=>i(20),0)}async load(t){if(!this.events)return;const e=m.getState().currentWeek??At();e!==this.loadedFor&&(this.loadedFor=e,this.data=Pm(e),this.unfolded=!1,this.showEarlier=!1),this.request?.abort();const i=new AbortController;this.request=i;const s=()=>!i.signal.aborted&&e===(m.getState().currentWeek??At());try{const n=await fetch(`/api/calendar?week=${encodeURIComponent(e)}`,{cache:"no-store",signal:i.signal});if(n.status===401||n.status===403){s()&&(this.data=null);return}if(!n.ok)throw new Error(String(n.status));const o=await n.json();s()&&o.week===e&&(this.data=o,o.error||Am(o))}catch{s()&&(!t||!this.data)&&(this.data={week:e,source:"live",events:[],error:"Couldn't reach the calendar",fetchedAt:Date.now()})}}renderRow(t,e){const i=Date.parse(t.start),s=Date.parse(t.end),n=s<=e,o=!t.allDay&&!n&&i<=e,a=t.attendees.filter(y=>!y.self).map(y=>y.name||y.email).join(", "),l=Math.round((s-i)/6e4),c=t.allDay?"":`${l} min`,u=t.meetUrl&&!n?t.meetUrl:"",p=u||t.htmlLink||"",f=[u?`Join ${t.title}`:p?`Open ${t.title} in Calendar`:t.title,c,a].filter(Boolean).join(" · "),b=`${Em.format(i)} ${new Date(i).getDate()}`;return r`<li title=${f} class="meeting-row ${o?"meeting-row-live":""} ${n?"is-over":""}">
      <span class="meeting-time">${b}</span>
      <time class="meeting-time" datetime=${t.start}>${t.allDay?"All day":Mm(i)}</time>
      <span class="meeting-details">
        ${p?r`<a class="meeting-title" href=${p} aria-label=${f} target="_blank" rel="noopener">${t.title}</a>`:r`<span class="meeting-title">${t.title}</span>`}
        ${o||!n&&t.myResponse==="needsAction"?r`<span class="meeting-meta">
              ${o?r`<span class="meeting-now">Now</span>`:d}
              ${!n&&t.myResponse==="needsAction"?r`<span class="meeting-rsvp">RSVP</span>`:d}
            </span>`:d}
      </span>
    </li>`}render(){const t=m.getState().currentWeek??At(),e=this.events&&this.data?.week===t?this.data:null,i=Date.now(),s=Dr(i),n=t===At(),o=e&&e.source!=="off"?La(this.taskQuery):null,a=e&&e.source!=="off"?e.events.filter(S=>{if(S.myResponse==="declined")return!1;if(!o)return!n||Dr(Date.parse(S.start))>=s;const F=S.attendees.filter(z=>!z.self).map(z=>z.name||z.email);return o([S.title,...F].join(" "))}):[],l=S=>Date.parse(S.end)<=i,c=a.filter(S=>!l(S)),u=a.filter(l),p=2,g=!o&&!this.narrow&&!this.showAll&&c.length>p,f=g?c.slice(0,p):c,b=o||this.showEarlier&&!g?[...f,...u]:f,y=!o&&this.narrow&&!this.unfolded,x=e?.error&&(!this.narrow||o||a.length);let w="";return o?!a.length&&!x&&(w="No matching meetings this week."):a.length&&!c.length?w="No more meetings this week.":!a.length&&!this.narrow&&e&&e.source!=="off"&&!x&&(w="No meetings this week."),r`<section class="week-card ${a.length?"":"is-empty"}" aria-label=${`Week of ${Xe(t)}`}>
      ${this.narrow?r`<div class="week-card-head"><week-nav></week-nav>
        ${!o&&a.length>0?r`<button type="button" class="week-card-more ${this.unfolded?"is-open":""}" aria-expanded=${this.unfolded?"true":"false"}
              aria-label=${this.unfolded?"Hide meetings":`Show ${a.length} meetings`} title=${this.unfolded?"Hide meetings":`${a.length} meetings`}
              @click=${()=>{this.unfolded=!this.unfolded}}><sc-icon name="lucide-chevron-down" aria-hidden="true"></sc-icon></button>`:d}</div>`:d}
      ${y?d:r`<div class="week-card-agenda"><div class="week-card-scroll" @scroll=${this.markOverflow}>
        ${x?r`<p class="meeting-error" role="status">Couldn’t refresh the calendar.</p>`:d}
        ${w?r`<p class="meeting-empty" role="status">${w}</p>`:d}
        ${b.length?r`<ul class="meeting-list" aria-label="Meetings">${b.map(S=>this.renderRow(S,i))}</ul>`:d}
        ${!o&&!this.narrow&&c.length>p?r`<button type="button" class="meeting-earlier" aria-expanded=${this.showAll?"true":"false"}
              @click=${()=>this.setShowAll(!this.showAll)}>${this.showAll?"Show less":`${c.length-p} more`}
              <sc-icon name=${this.showAll?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon></button>`:d}
        ${!o&&u.length&&!g?r`<button type="button" class="meeting-earlier" aria-expanded=${this.showEarlier?"true":"false"}
              @click=${()=>{this.showEarlier=!this.showEarlier}}>${this.showEarlier?"Hide earlier":`${u.length} earlier`}
              <sc-icon name=${this.showEarlier?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon></button>`:d}
      </div></div>`}
      <week-month class="week-card-cal" .selected=${t} .open=${this.showAll}
        @toggle=${S=>this.setShowAll(S.detail.open)}
        @select=${S=>{S.detail?.week&&m.getState().setWeek(S.detail.week)}}></week-month>
    </section>`}};He([v({type:Boolean})],ke.prototype,"events",2);He([v({attribute:!1})],ke.prototype,"taskQuery",2);He([h()],ke.prototype,"data",2);He([h()],ke.prototype,"narrow",2);He([h()],ke.prototype,"unfolded",2);He([h()],ke.prototype,"showEarlier",2);He([h()],ke.prototype,"showAll",2);ke=He([T("week-meetings")],ke);var Im=Object.defineProperty,Om=Object.getOwnPropertyDescriptor,de=(t,e,i,s)=>{for(var n=s>1?void 0:s?Om(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Im(e,i,n),n};const _m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4H6"/><polyline points="8 5 4 9 8 13"/></svg>',Pr="mana.cockpit.weekSectionCollapsed",qn="mana.cockpit.weekSection.title",Ar="mana.cockpit.weekSection.hideDone",zn="Shipping this week",nd="mana.week.stuckDismissed",Ss=t=>`${t.id}:${t.carried??0}`;function Kn(){try{const t=JSON.parse(localStorage.getItem(nd)??"[]");return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}catch{return[]}}function Ir(t){try{localStorage.setItem(nd,JSON.stringify([...new Set(t)].slice(-100)))}catch{}}let qt=class extends D{constructor(){super(...arguments),this.tabbed=!1,this.showMeetings=!1,this.grouped=!1,this.taskQuery="",this.collapsed=!1,this.hideDone=!0,this.editingTitle=!1,this.titleValue=zn,this.leftoverCount=0,this.leftoverForWeek=null,this.opsHandler=t=>{const i=t.detail;i&&(i.action==="load-week"?m.getState().setWeek(i.week):i.action==="refresh"&&m.getState().loadCommitments(i.week))}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(Pr)==="1",this.hideDone=localStorage.getItem(Ar)!=="0",this.titleValue=localStorage.getItem(qn)??zn,fetch("/api/settings").then(e=>e.json()).then(e=>{const i=e["ui.section.week.title"];i&&(this.titleValue=i,localStorage.setItem(qn,i))}).catch(()=>{}),this.unsub=U(this,m,e=>e.currentWeek),this.unsubCommits=U(this,m,e=>e.commitments),document.addEventListener("ops-event",this.opsHandler);const t=m.getState();t.goals.length||t.loadGoals().catch(()=>{}),t.currentWeek==null&&t.loadCommitments().catch(()=>{})}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.unsubCommits?.(),document.removeEventListener("ops-event",this.opsHandler)}updated(){const t=At();m.getState().currentWeek===t&&this.leftoverForWeek!==t&&(this.leftoverForWeek=t,this.refreshLeftover(t))}async refreshLeftover(t){try{this.leftoverCount=(await Bt.commitments.carryable(nn(t,-1),t)).count}catch{this.leftoverCount=0}}async doCarry(t){t.stopPropagation();const e=At();try{await Bt.commitments.carryOver(nn(e,-1),e)}catch{}this.leftoverCount=0,await m.getState().loadCommitments(e)}startEditTitle(t){t.stopPropagation(),this.editingTitle=!0}commitTitleEdit(t){const e=t.trim()||zn;this.editingTitle=!1,this.titleValue=e,localStorage.setItem(qn,e),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.week.title":e})})}onTitleKey(t){t.key==="Enter"?(t.preventDefault(),this.commitTitleEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}toggleCollapsed(){this.collapsed=!this.collapsed;try{localStorage.setItem(Pr,this.collapsed?"1":"0")}catch{}}toggleHideDone(t){t.stopPropagation(),this.hideDone=!this.hideDone;try{localStorage.setItem(Ar,this.hideDone?"1":"0")}catch{}}renderStuck(){const t=Kn(),e=m.getState().commitments.filter(o=>!o.hidden&&!o.done&&!o.recurring&&(o.carried??0)>=3&&!t.includes(Ss(o)));if(!e.length)return d;const i=e[0],s=i.title.length>60?`${i.title.slice(0,57)}…`:i.title,n=()=>{Ir([...t,...e.map(Ss)]),this.requestUpdate()};return r`<div class="week-stuck" role="status">
      <sc-icon name="lucide-info" aria-hidden="true"></sc-icon>
      <span>${e.length===1?r`“${s}” has been pulled ${i.carried} weeks running. Do it, park it, or drop it.`:r`${e.length} tasks have been pulled 3+ weeks running. Do them, park them, or drop them.`}</span>
      <button type="button" class="week-stuck-close" aria-label="Close this alert" title="Close" @click=${n}>
        <sc-icon name="lucide-x" aria-hidden="true"></sc-icon>
      </button>
    </div>`}closedStuck(){const t=Kn();return m.getState().commitments.filter(e=>!e.hidden&&!e.done&&!e.recurring&&(e.carried??0)>=3&&t.includes(Ss(e)))}renderClosedStuck(t){if(!t.length)return d;const e=i=>{Ir(Kn().filter(s=>s!==Ss(i))),this.requestUpdate()};return r`<ul class="week-stuck-closed">
      ${t.map(i=>{const s=i.title.length>60?`${i.title.slice(0,57)}…`:i.title;return r`<li class="week-stuck-note">
          <sc-icon name="lucide-info" aria-hidden="true"></sc-icon>
          <span>Alert closed: “${s}”, pulled ${i.carried} weeks running.</span>
          <button type="button" @click=${()=>e(i)}>Show again</button>
        </li>`})}
    </ul>`}render(){const{currentWeek:t,commitments:e}=m.getState(),i=t===At(),s=La(this.taskQuery),n=s?e.filter(f=>s(f.title)):e,o=s?new Set(n.map(f=>f.id)):null,a=n.filter(f=>!f.hidden),l=n.length-a.length,c=a.filter(f=>f.done).length,u=a.length,p=s?[]:this.closedStuck(),g=this.tabbed||!this.collapsed;return r`
      <section class="group/section-header flex flex-col gap-1">
        ${this.tabbed?d:r`<header
              class="flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleCollapsed}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${tt(this.collapsed?ds:cs)}</span
              >
              ${this.editingTitle?r`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${f=>f.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${f=>this.commitTitleEdit(f.target.value)}
                  />`:r`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
              <span class="flex-1"></span>
            </header>`}

        ${g?r`
              ${!this.tabbed&&this.showMeetings?r`<week-meetings></week-meetings>`:d}
              ${!s&&i&&this.leftoverCount>0?r`<div class="flex justify-end pb-1">
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
                      @click=${this.doCarry}
                    ><span style="width:14px;height:14px;display:inline-flex;">${tt(_m)}</span
                    >Pull ${this.leftoverCount} open task${this.leftoverCount===1?"":"s"} from last week</button>
                  </div>`:d}
              ${s?d:this.renderStuck()}
              <weekly-commits .grouped=${this.grouped} .mode=${"open"} .matchingIds=${o}></weekly-commits>
              ${s?r`
                    <p class=${u?"sr-only":"px-4 py-2 text-sm text-muted"} role="status">${u?`${u} matching task${u===1?"":"s"}`:"No matching tasks this week"}</p>
                    ${c>0?r`
                      <div class="mt-3 px-4 text-xs text-muted">Done</div>
                      <weekly-commits .grouped=${this.grouped} .mode=${"done"} .matchingIds=${o}></weekly-commits>
                    `:d}
                    ${l>0?r`
                      <div class="mt-3 px-4 text-xs text-muted">Hidden</div>
                      <weekly-commits .grouped=${this.grouped} .mode=${"hidden"} .matchingIds=${o}></weekly-commits>
                    `:d}
                  `:c>0||p.length>0||l>0?r`
                    <div class="week-done-row">
                      ${""}
                      ${Oa({open:!this.hideDone,label:c>0?`Done (${c})`+(l>0?` · ${l} hidden`:""):l>0?`${l} hidden`:`${p.length} closed alert${p.length===1?"":"s"}`,onToggle:f=>this.toggleHideDone(f)})}
                    </div>
                    ${this.hideDone?d:r`${this.renderClosedStuck(p)}${c>0?r`<weekly-commits .grouped=${this.grouped} .mode=${"done"}></weekly-commits>`:d}
                          ${""}
                          ${l>0?r`
                            ${c>0||p.length>0?r`<div class="mt-3 px-4 text-xs text-muted">Hidden</div>`:d}
                            <weekly-commits .grouped=${this.grouped} id="hidden-commits" .mode=${"hidden"}></weekly-commits>`:d}`}
                  `:d}
            `:d}
      </section>
    `}};de([v({type:Boolean})],qt.prototype,"tabbed",2);de([v({type:Boolean})],qt.prototype,"showMeetings",2);de([v({type:Boolean})],qt.prototype,"grouped",2);de([v({attribute:!1})],qt.prototype,"taskQuery",2);de([h()],qt.prototype,"collapsed",2);de([h()],qt.prototype,"hideDone",2);de([h()],qt.prototype,"editingTitle",2);de([h()],qt.prototype,"titleValue",2);de([h()],qt.prototype,"leftoverCount",2);qt=de([T("week-section")],qt);let od=!1,Or=!1;function _r(t){od=t.composedPath().some(e=>e instanceof Element&&e.classList.contains("mana-chat-card"))}function Lm(){return!Or&&typeof document<"u"&&(Or=!0,document.addEventListener("pointerdown",_r,!0),document.addEventListener("focusin",_r,!0)),od}const Rm="mana.demo.notes.published.v1";function Nm(t){if(!t)return!1;if(t.blog?.published)return!0;try{return t.name in JSON.parse(localStorage.getItem(Rm)||"{}")}catch{return!1}}function Bm(t){const e=t.split(/\s+/).filter(Boolean).length;return Math.max(1,Math.ceil(e/230))}function Fm(t){return t?new Date(t*1e3).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):""}var jm=Object.defineProperty,Um=Object.getOwnPropertyDescriptor,L=(t,e,i,s)=>{for(var n=s>1?void 0:s?Um(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&jm(e,i,n),n};const js=[.85,.92,1,1.08,1.16,1.25,1.35,1.5],Go=3,ad="mana.notes.textStep";function Hm(){try{const t=localStorage.getItem(ad),e=Number(t);return t!==null&&Number.isInteger(e)&&e>=0&&e<js.length?e:Go}catch{return Go}}let li=null;const Wn=(...t)=>li.getMarkdown(...t),Ni=(...t)=>li.setMarkdown(...t),qm=(...t)=>li.alignSelectedImage(...t),zm=(...t)=>li.startTitledNote(...t),Gn=(...t)=>li.isBlankNote(...t);let Vn=null;function Lr(t,e){return t.replace(/^([ \t]*#{1,6}\s+)?([^\r\n]*)/,(i,s,n)=>`${s||""}${n||"Untitled"} ${e}`)}const Km=640,Rr="mana.notes.sidebarHidden",Nr="mana.notes.sidebarWidth",Yn=864e5,Mt=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘":"Ctrl+",Qn=`New note (${Mt}N)`,Wm=[{name:"Default",v:null},{name:"Gray",v:"#6b7280"},{name:"Red",v:"#e5484d"},{name:"Orange",v:"#e8590c"},{name:"Amber",v:"#bd8400"},{name:"Green",v:"#2f9e44"},{name:"Blue",v:"#1971c2"},{name:"Violet",v:"#7048e8"},{name:"Pink",v:"#c2255c"}],Gm=[{name:"Yellow",v:"#fff3a3"},{name:"Green",v:"#c3f0ca"},{name:"Blue",v:"#c5e2ff"},{name:"Pink",v:"#ffd6e7"},{name:"Orange",v:"#ffe0b8"},{name:"Purple",v:"#ecd5ff"}],Vm=/^about-[a-z0-9-]+\.md$/,Ye=(t,e)=>e?e.kind==="about":!!t&&Vm.test(t),Br="This note is your website's About page. Changes go live when you choose Update About page.",W=(t,e="w-4 h-4")=>r`<sc-icon name="lucide-${t}" class=${e}></sc-icon>`,Bi=(t,e,i,s="text-muted hover:text-ink")=>r`
  <button type="button" title=${e} aria-label=${e}
    class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg hover:bg-hover ${s}"
    @click=${n=>{n.stopPropagation(),i()}}>${W(t)}</button>`,st=t=>t instanceof Error?t.message:String(t),Ym=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");let I=class extends D{constructor(){super(...arguments),this.files=[],this.trashCount=0,this.activeName=null,this.isDraft=!1,this.error=null,this.initialized=!1,this.wide=!0,this.view="list",this.sidebarHidden=!1,this.sidebarWidth=256,this.sidebarDrag=null,this.onSidebarDown=t=>{if(t.button!==0)return;t.preventDefault();const e=t.currentTarget;e.focus(),e.setPointerCapture(t.pointerId),this.sidebarDrag={pointerId:t.pointerId,x:t.clientX,width:Math.min(this.sidebarWidth,this.sidebarMaxWidth),hidden:this.sidebarHidden,moved:!1}},this.onSidebarMove=t=>{const e=this.sidebarDrag;if(!e||e.pointerId!==t.pointerId||!e.moved&&Math.abs(t.clientX-e.x)<4)return;e.moved=!0;const i=(e.hidden?0:e.width)+t.clientX-e.x;this.sidebarHidden=i<120,this.sidebarHidden||(this.sidebarWidth=Math.max(192,Math.min(this.sidebarMaxWidth,i)))},this.onSidebarUp=t=>{const e=this.sidebarDrag;!e||e.pointerId!==t.pointerId||(this.sidebarDrag=null,!e.moved&&this.sidebarHidden&&(this.sidebarHidden=!1),this.saveSidebar())},this.onSidebarCancel=()=>{this.sidebarDrag&&(this.sidebarWidth=this.sidebarDrag.width,this.sidebarHidden=this.sidebarDrag.hidden,this.sidebarDrag=null)},this.resetSidebar=()=>{this.sidebarHidden=!1,this.sidebarWidth=256,this.saveSidebar()},this.onSidebarKey=t=>{if(t.key==="Escape"&&this.sidebarDrag){this.onSidebarCancel();return}if(["ArrowLeft","ArrowRight","Home","End","Enter"," "].includes(t.key)){if(t.preventDefault(),t.key==="Enter"||t.key===" "){this.toggleSidebar();return}t.key==="Home"?this.sidebarHidden=!0:t.key==="End"||t.key==="ArrowRight"&&this.sidebarHidden?this.sidebarHidden=!1:t.key==="ArrowLeft"&&this.sidebarWidth<=192?this.sidebarHidden=!0:this.sidebarWidth=Math.max(192,Math.min(this.sidebarMaxWidth,this.sidebarWidth+(t.key==="ArrowLeft"?-16:16))),this.saveSidebar()}},this.searchQ="",this.hits=null,this.trashOpen=!1,this.trashItems=[],this.toast=null,this.tbMenu=null,this.tbTrigger=null,this.toolbarPortal=null,this.blogEnabled=!1,this.blogConnected=!1,this.blogBusy=!1,this.tagSaving=!1,this.syncingBlog=!1,this.activeBlog=null,this.blogLocalDirty=!1,this.noteFilter="all",this.allBlogTags=[],this.blogDeleteName=null,this.publishConfirm=null,this.rowMenuName=null,this.rowMenuPoint=null,this.duplicating=!1,this.pinnedCollapsed=!1,this.closeToolbar=()=>{this.tbMenu=null},this.onToolbarScroll=t=>{t.target instanceof Node&&this.toolbarPortal?.contains(t.target)||this.closeToolbar()},this.onToolbarMenuKey=t=>{if(t.key==="Escape"){t.preventDefault(),this.closeToolbar(),this.tbTrigger?.focus();return}if(t.target instanceof HTMLInputElement||!["ArrowDown","ArrowUp","Home","End"].includes(t.key))return;const e=[...this.toolbarPortal.querySelectorAll("button:not(:disabled)")];if(!e.length)return;const i=e.indexOf(document.activeElement),s=t.key==="Home"?0:t.key==="End"?e.length-1:(i+(t.key==="ArrowUp"?-1:1)+e.length)%e.length;t.preventDefault(),e[s]?.focus()},this.editorTick=0,this.liveTitle="",this.dragName=null,this.dropAt=null,this.mediaOpen=!1,this.mediaPurpose="body",this.mediaNote=null,this.mediaReplacement=null,this.uploading=0,this.uploadPct=0,this.suppressClick=!1,this.hostReady=!1,this.cur=null,this.dirty=!1,this.pending=0,this.queue=Promise.resolve(),this.mutGen=0,this.selfNames=new Set,this.renamed=new Map,this.pollFailed=!1,this.selectionText="",this.onDocDown=t=>{if(!this.tbMenu)return;!t.composedPath().some(i=>i instanceof HTMLElement&&i.hasAttribute("data-tb-root"))&&!t.composedPath().includes(this.toolbarPortal)&&this.closeToolbar()},this.onKey=t=>{if(t.defaultPrevented||t.isComposing||!this.getClientRects().length||this.mediaOpen)return;const e=t.target instanceof HTMLElement?t.target:null;if(e&&!this.contains(e)&&!this.toolbarPortal?.contains(e)&&(e.isContentEditable||e.closest("input, textarea, select, [role=dialog], [role=menu]")))return;if(t.key==="Escape"&&this.tbMenu){t.preventDefault(),this.closeToolbar(),this.tbTrigger?.focus();return}const i=(t.metaKey||t.ctrlKey)&&!t.altKey,s=i&&!t.shiftKey&&t.code==="KeyN"&&!Lm()||t.altKey&&!t.metaKey&&!t.ctrlKey&&!t.shiftKey&&t.code==="KeyN",n=i&&t.shiftKey&&t.code==="KeyF",o=i&&!t.shiftKey&&t.code==="Backslash",a=i&&!t.shiftKey&&t.code==="KeyS",l=i?t.code==="Equal"||t.code==="NumpadAdd"?1:t.code==="Minus"||t.code==="NumpadSubtract"?-1:t.code==="Digit0"||t.code==="Numpad0"?2:0:0;if(l){t.preventDefault(),t.stopPropagation(),this.setTextStep(l===2?Go:this.textStep+l);return}!s&&!n&&!o&&!a||(t.preventDefault(),t.stopPropagation(),!t.repeat&&(s?(this.closeToolbar(),this.newNote()):n?this.focusNotesSearch():o?(this.closeToolbar(),this.wide?this.toggleSidebar():this.view=this.view==="note"?"list":this.cur?"note":"list",(this.wide?!this.sidebarHidden:this.view==="list")?this.focusNotesSearch():this.updateComplete.then(()=>this.editor?.commands.focus())):a&&this.flush()))},this.textStep=Hm(),this.onVisibility=()=>{if(document.visibilityState!=="hidden")return;this.flush();const t=this.cur;t?.touched&&(t.touched=!1,this.queueRetitle(t))},this.onNoteHash=()=>{const t=To(location.hash);!t||t===this.cur?.name||!this.files.some(e=>e.name===t)||(this.clearSearch(),this.matchesNoteFilter(t)||(this.noteFilter="all"),this.open(t))},this.onSettle=t=>{this.flush(),t.detail?.wait?.(this.enqueue(async()=>{}))},this.onNoteChanged=t=>{const e=t.detail,i=e?.change;i?.from&&this.cur?.name===i.from&&!this.dirty?(Z.delete(i.from),this.files=this.files.filter(s=>s.name!==i.from),this.mutGen++,i.to?(this.cur.name=i.to,this.cur.mtime=0,this.cur.touched=!1,this.selfNames.add(i.to),this.syncActive(),this.loadContent(this.cur)):this.closeCurrent()):this.cur?.name&&this.cur.name===e?.file&&!this.dirty&&this.loadContent(this.cur),this.loadFiles()},this.onOpenNote=t=>{const e=t.detail;!e?.file||!/^(?!\.)[^/\\\0]+\.md$/.test(e.file)||(e.ack?.(),this.clearSearch(),this.matchesNoteFilter(e.file)||(this.noteFilter="all"),this.open(e.file))}}get sidebarMaxWidth(){return Math.max(192,Math.min(480,this.clientWidth-328))}saveSidebar(){try{localStorage.setItem(Rr,this.sidebarHidden?"1":"0"),localStorage.setItem(Nr,String(this.sidebarWidth))}catch{}}async loadBlogStatus(){try{const t=await this.api("GET","/api/notes/blog/status");this.blogEnabled=t.enabled,this.blogConnected=t.connected,t.connected&&Date.now()-t.lastSync>6e4&&this.syncBlogLibrary(!0)}catch{}}async syncBlogLibrary(t=!1){if(!this.syncingBlog){this.syncingBlog=!0;try{this.flush(),await this.queue;const e=await this.api("POST","/api/notes/blog/sync",{activeName:this.cur?.name});await this.loadFiles(),(!t||e.conflicts)&&this.showToast(e.conflicts?`${e.conflicts} article(s) have changes on both sides`:`Blog synced: ${e.imported} imported, ${e.updated} updated`)}catch(e){this.showToast(st(e))}finally{this.syncingBlog=!1}}}async savedNote(){const t=this.cur;if(this.flush(),await this.queue,!t?.name||t===this.cur&&this.dirty)throw new Error("Save a note with a title and content first.");return t}async blogAction(t){if(!(this.blogBusy||this.tagSaving||this.uploading)){this.blogBusy=!0;try{const e=await this.savedNote(),i=await this.api("POST",`/api/notes/blog/${t==="save-draft"?"publish":t}`,{name:e.name,published:t!=="save-draft"});e===this.cur&&(this.activeBlog=i.blog,this.blogLocalDirty=this.dirty||i.blog.dirty),t==="pull"&&e===this.cur&&(Z.delete(e.name),await this.loadContent(e)),await this.loadFiles(),this.showToast(t==="publish"&&i.blog.kind==="about"?"About page updated on your website":t==="publish"?"Published to blog":t==="save-draft"?"Draft saved to blog":t==="unpublish"?"Unpublished from blog":"Latest blog version pulled. Any local edits were kept as a separate note.")}catch(e){this.showToast(st(e))}finally{this.blogBusy=!1}}}async saveTags(t){if(!this.tagSaving){this.tagSaving=!0;try{await this.enqueue(async()=>{});const e=await this.savedNote(),i=await this.enqueue(()=>this.api("PATCH","/api/notes/blog/tags",{name:e.name,categories:t}));e===this.cur&&(this.activeBlog=i.blog),this.loadFiles()}catch(e){this.showToast(st(e))}finally{this.tagSaving=!1}}}async openTags(t=!1){try{this.allBlogTags=(await this.api("GET","/api/notes/blog/tags")).tags}catch{this.allBlogTags=[]}this.isConnected&&(this.tbMenu=t?"manage-tags":"tags")}async renameTag(t,e){if(e=e.trim(),!(!e||e===t)&&!this.blogBusy){this.blogBusy=!0;try{const i=await this.api("POST","/api/notes/blog/rename-tag",{from:t,to:e});await this.loadFiles(),this.allBlogTags=(await this.api("GET","/api/notes/blog/tags")).tags,this.showToast(i.failed?`${i.updated} articles updated; ${i.failed} could not be updated`:"Tag renamed across the blog")}catch(i){this.showToast(st(i))}finally{this.blogBusy=!1}}}async confirmBlogDelete(){const t=this.blogDeleteName;if(!(!t||this.blogBusy)){this.blogBusy=!0;try{await this.api("POST","/api/notes/blog/delete",{name:t,confirm:!0}),this.blogDeleteName=null,this.trashNote(t),this.cur?.name===t&&(this.activeBlog=null),this.showToast("Article deleted from the blog")}catch(e){this.showToast(st(e))}finally{this.blogBusy=!1}}}matchesNoteFilter(t){return this.noteFilter==="all"||!!this.files.find(e=>e.name===t)?.blog?.published}openRowMenu(t,e){t.preventDefault(),t.stopPropagation(),this.closeToolbar();const s=t.currentTarget.closest("[data-drop-row]")?.querySelector("button");if(!s)return;const n=s.getBoundingClientRect();this.rowMenuName=e,this.rowMenuPoint="clientX"in t&&(t.clientX||t.clientY)?{x:t.clientX,y:t.clientY}:{x:n.left+16,y:n.top+24},this.tbTrigger=s,this.tbMenu="row",this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}openDraftMenu(t){const e=this.querySelector('[data-notes-header] [aria-label="Note actions"]');e&&(t.preventDefault(),this.rowMenuPoint={x:t.clientX,y:t.clientY},this.tbTrigger=e,this.tbMenu="more")}async noteMarkdown(t){return await this.queue,t=this.renamed.get(t)??t,this.cur?.name===t&&this.cur.loaded&&this.editor?Wn(this.editor):(await this.api("GET",`/api/notes/files/${encodeURIComponent(t)}`)).content}async duplicateNote(t){if(!this.duplicating){this.duplicating=!0;try{const e=await this.noteMarkdown(t),i=Lr(e,"(copy)"),s=await this.enqueue(()=>this.api("POST","/api/notes/files",{content:i}));this.selfNames.add(s.name),Z.set(s.name,i,s.version),this.mutGen++,await this.loadFiles(),this.open(s.name),this.showToast("Note duplicated")}catch(e){this.error=st(e)}finally{this.duplicating=!1}}}async copyNote(t){try{await navigator.clipboard.writeText(await this.noteMarkdown(t)),this.showToast("Note copied")}catch{this.showToast("Could not copy note")}}paintToolbarPortal(){if(!this.tbMenu||!this.tbTrigger?.isConnected||!this.editor){this.toolbarPortal&&(at(d,this.toolbarPortal),this.toolbarPortal.remove(),this.toolbarPortal=null);return}this.toolbarPortal||(this.toolbarPortal=document.createElement("div"),this.toolbarPortal.className="fixed z-[100] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",this.toolbarPortal.id="notes-toolbar-menu",this.toolbarPortal.setAttribute("role","dialog"),document.body.appendChild(this.toolbarPortal)),this.toolbarPortal.setAttribute("role",this.tbMenu==="row"?"menu":"dialog"),this.toolbarPortal.setAttribute("aria-label",{format:"Text formatting",list:"Lists",more:"Note actions",shortcuts:"Keyboard shortcuts",row:"Note actions",tags:"Article tags","manage-tags":"Manage blog tags","featured-image":"Featured image"}[this.tbMenu]),this.toolbarPortal.style.fontFamily=getComputedStyle(this).fontFamily,this.toolbarPortal.style.width=`${Math.min(272,window.innerWidth-16)}px`,this.toolbarPortal.style.maxHeight=`${window.innerHeight-16}px`,at(this.renderToolbarMenu(),this.toolbarPortal);const t=this.tbTrigger.getBoundingClientRect(),e=this.toolbarPortal.getBoundingClientRect(),i=this.rowMenuPoint&&(this.tbMenu==="row"||this.tbMenu==="more"),s=i?this.rowMenuPoint.x:t.left;this.toolbarPortal.style.left=`${Math.max(8,Math.min(s,window.innerWidth-e.width-8))}px`;const n=i?this.rowMenuPoint.y:t.bottom+6+e.height>window.innerHeight-8?t.top-e.height-6:t.bottom+6;this.toolbarPortal.style.top=`${Math.max(8,Math.min(n,window.innerHeight-e.height-8))}px`}focusNotesSearch(){this.closeToolbar(),this.wide?(this.sidebarHidden=!1,this.saveSidebar()):this.view="list",this.updateComplete.then(()=>{const t=this.querySelector("[data-notes-search]");t?.focus(),t?.select()})}setTextStep(t){this.textStep=Math.max(0,Math.min(js.length-1,t)),this.style.setProperty("--notes-scale",String(js[this.textStep]));try{localStorage.setItem(ad,String(this.textStep))}catch{}}connectedCallback(){super.connectedCallback(),this.style.setProperty("--notes-scale",String(js[this.textStep]));try{this.sidebarHidden=localStorage.getItem(Rr)==="1";const t=Number(localStorage.getItem(Nr));Number.isFinite(t)&&t>=192&&(this.sidebarWidth=Math.min(480,t))}catch{}this.resizeObs=new ResizeObserver(()=>{this.onSidebarCancel();const t=this.clientWidth>=Km;t!==this.wide?this.wide=t:this.requestUpdate()}),this.resizeObs.observe(this),this.loadFiles(),this.loadBlogStatus(),this.pollTimer=setInterval(()=>{document.hidden||this.loadFiles()},4e3),window.addEventListener("pointerdown",this.onDocDown,!0),window.addEventListener("keydown",this.onKey,!0),document.addEventListener("visibilitychange",this.onVisibility),document.addEventListener("scroll",this.onToolbarScroll,!0),window.addEventListener("resize",this.closeToolbar),window.addEventListener("mana:notes-settle",this.onSettle),window.addEventListener("mana:note-changed",this.onNoteChanged),window.addEventListener("mana:open-note",this.onOpenNote),window.addEventListener("hashchange",this.onNoteHash),window.addEventListener("popstate",this.onNoteHash)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("mana:notes-settle",this.onSettle),window.removeEventListener("mana:note-changed",this.onNoteChanged),window.removeEventListener("mana:open-note",this.onOpenNote),window.removeEventListener("hashchange",this.onNoteHash),window.removeEventListener("popstate",this.onNoteHash),window.removeEventListener("pointerdown",this.onDocDown,!0),window.removeEventListener("keydown",this.onKey,!0),document.removeEventListener("visibilitychange",this.onVisibility),document.removeEventListener("scroll",this.onToolbarScroll,!0),window.removeEventListener("resize",this.closeToolbar),this.tbMenu=null,this.paintToolbarPortal(),this.resizeObs?.disconnect(),this.onSidebarCancel(),this.pollTimer&&clearInterval(this.pollTimer),this.searchTimer&&clearTimeout(this.searchTimer),this.toastTimer&&clearTimeout(this.toastTimer),this.closeMedia(),this.leave(),this.editor?.destroy(),this.editor=void 0}get holdReload(){return this.dirty||this.pending>0||(this.editor?.isFocused??!1)}async api(t,e,i){const s=await fetch(e,{method:t,credentials:"include",headers:i===void 0?void 0:{"content-type":"application/json"},body:i===void 0?void 0:JSON.stringify(i)});if(!s.ok){const n=await s.json().catch(()=>({}));throw new Error(n.error||`Request failed (${s.status})`)}return await s.json()}enqueue(t){const e=this.queue.then(t);return this.queue=e.catch(()=>{}),e}async loadFiles(){if(this.dragName)return;const t=this.mutGen;try{const e=await this.api("GET","/api/notes/files");if(t!==this.mutGen)return;this.pollFailed&&(this.pollFailed=!1,this.error=null);const i=new Set(this.files.map(a=>a.name));if(this.files=e.files,Z.keepOnly(new Set(e.files.map(a=>a.name))),this.trashCount=e.trashCount??0,this.cur?.name&&(this.activeBlog=this.files.find(a=>a.name===this.cur.name)?.blog??null,!this.dirty&&!this.pending&&(this.blogLocalDirty=!!this.activeBlog?.dirty)),!this.initialized){this.initialized=!0;const a=To(location.hash);!this.cur&&a&&e.files.some(l=>l.name===a)?this.open(a):this.wide&&!this.cur&&e.files[0]&&this.open(e.files[0].name);return}const s=e.files.filter(a=>!i.has(a.name)&&!this.selfNames.has(a.name));if(s.length&&!this.holdReload&&!this.syncingBlog){const a=s.reduce((l,c)=>c.modifiedAt>l.modifiedAt?c:l);this.open(a.name);return}const n=this.cur;if(!n?.name||this.holdReload)return;const o=e.files.find(a=>a.name===n.name);o?o.modifiedAt>n.mtime&&this.loadContent(n):this.closeCurrent()}catch(e){this.error=st(e),this.pollFailed=!0}}async loadContent(t){if(t.name)try{const e=await this.api("GET",`/api/notes/files/${encodeURIComponent(t.name)}`),i=Z.get(t.name);if(i?.unsaved&&e.version&&i.content!==e.content){if(t!==this.cur||!this.editor||this.dirty)return;this.error=null,t.mtime=e.modifiedAt??0,i.version===e.version?(t.version=e.version,t.loaded&&t.shown===i.content&&this.onEdit()):(await this.enqueue(()=>this.onSaveRefused(t,i.content,{content:e.content,version:e.version,modifiedAt:e.modifiedAt??0})),t===this.cur&&this.editor&&!this.dirty&&(t.shown!==e.content&&(Ni(this.editor,e.content),t.shown=e.content),t.loaded=!0,this.setEditable(!0)));return}if(Z.set(t.name,e.content,e.version),t!==this.cur||!this.editor||this.dirty)return;t.mtime=e.modifiedAt??0,t.version=e.version,this.error=null,t.loaded&&t.shown===e.content||(Ni(this.editor,e.content),t.shown=e.content),t.loaded=!0,this.setEditable(!0)}catch(e){this.error=st(e)}}open(t){if(this.trashOpen=!1,this.activeBlog=this.files.find(i=>i.name===t)?.blog??null,this.blogLocalDirty=!!this.activeBlog?.dirty,this.cur?.name===t){this.view="note";return}this.leave(),t.replace(/\.md$/,""),window.dispatchEvent(new CustomEvent("mana:note-opened",{detail:{name:t}})),Je?.showNoteAddress(t,this.files.find(i=>i.name===t)?.title);const e={name:t,mtime:0,touched:!1,loaded:!1};this.cur=e,this.syncActive(),this.view="note",this.dirty=!1,this.showCached(e),this.loadContent(e)}showCached(t){const e=this.editor;if(!e||!t.name)return;const i=Z.get(t.name);!i&&!Z.isReady&&Z.ready.then(()=>{t===this.cur&&!t.loaded&&Z.get(t.name)&&this.showCached(t)}),Ni(e,i?.content??""),t.shown=i?.content,t.version=i?.version,t.loaded=i!=null&&!!i.version,this.setEditable(t.loaded)}newNote(){this.activeBlog=null,this.blogLocalDirty=!1,this.noteFilter="all";const t=this.editor;t&&(this.trashOpen=!1,this.clearSearch(),this.cur&&!this.cur.name&&Gn(t)||(this.leave(),this.cur={name:null,mtime:0,touched:!1,loaded:!0},this.syncActive(),zm(t),this.setEditable(!0),this.dirty=!1),this.view="note",this.updateComplete.then(()=>this.editor?.commands.focus("start")))}setEditable(t){this.editor?.setEditable(t,!1)}closeCurrent(){this.saveTimer&&clearTimeout(this.saveTimer),this.dirty=!1,this.cur=null,this.syncActive(),this.editor&&Ni(this.editor,""),this.wide&&this.files[0]?this.open(this.files[0].name):(this.view="list",Je?.showNoteAddress(null))}back(){this.leave(),this.view="list",Je?.showNoteAddress(null)}syncActive(){this.activeName=this.cur?.name??null,this.isDraft=!!this.cur&&!this.cur.name,this.updateViewContext()}onEdit(){this.activeBlog?.url&&(this.blogLocalDirty=!0),this.cur||(this.cur={name:null,mtime:0,touched:!1,loaded:!0},this.syncActive()),this.cur.touched=!0,this.dirty=!0,this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.flush(),900)}flush(){this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=void 0);const t=this.cur,e=this.editor;if(!t||!e||!this.dirty)return;this.dirty=!1;const i=Wn(e).replace(/\n*$/,`
`),s=Gn(e);t.name&&Z.set(t.name,i,t.version,!0);const n=t.epoch??0;this.pending++,this.enqueue(async()=>{try{if((t.epoch??0)!==n)return;if(t.name){const o=await this.putNote(t.name,i,t.version);if(!o.ok){await this.onSaveRefused(t,i,o);return}t.mtime=o.modifiedAt,t.version=o.version,t.shown=i;const a=Z.get(t.name);a?.unsaved&&a.content!==i?Z.set(t.name,a.content,o.version,!0):Z.set(t.name,i,o.version)}else{if(s)return;const o=await this.api("POST","/api/notes/files",{content:i});t.name=o.name,t.mtime=o.modifiedAt,t.version=o.version,this.selfNames.add(o.name),Z.set(o.name,i,o.version),t===this.cur&&this.syncActive(),this.mutGen++,this.loadFiles()}this.error=null}catch(o){t===this.cur&&(this.dirty=!0),this.error=st(o)}finally{this.pending--}})}async putNote(t,e,i){const s=await fetch(`/api/notes/files/${encodeURIComponent(t)}`,{method:"PUT",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify(i?{content:e,baseVersion:i}:{content:e})}),n=await s.json().catch(()=>({}));if(s.status===409&&typeof n.content=="string"&&n.version)return{ok:!1,content:n.content,version:n.version,modifiedAt:n.modifiedAt??0};if(!s.ok)throw new Error(n.error||`Request failed (${s.status})`);return{ok:!0,version:n.version,modifiedAt:n.modifiedAt??0}}async onSaveRefused(t,e,i){const s=t.name,n=this.editor,o=!!n&&t===this.cur&&t.loaded;o&&n.setEditable(!1,!1);try{const a=o?Wn(n).replace(/\n*$/,`
`):e;if(a!==i.content){const l=Lr(a,"(conflict copy)"),c=await this.api("POST","/api/notes/files",{content:l});this.selfNames.add(c.name),Z.set(c.name,l,c.version),this.mutGen++,this.loadFiles(),this.showToast("This note changed elsewhere. Your version is saved as a conflict copy.")}t.epoch=(t.epoch??0)+1,t.version=i.version,t.mtime=i.modifiedAt,Z.set(s,i.content,i.version),o&&t===this.cur&&(this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=void 0),this.dirty=!1,Ni(n,i.content),t.shown=i.content)}finally{o&&t===this.cur&&this.setEditable(!0)}}leave(){const t=this.cur,e=this.editor;if(t&&e){this.flush();const i=t.loaded&&Gn(e),s=t.touched;t.touched=!1,i?this.enqueue(async()=>{if(t.name){try{await this.api("DELETE",`/api/notes/files/${encodeURIComponent(t.name)}?ifEmpty=1`),Z.delete(t.name)}catch(n){this.error=st(n)}this.mutGen++,this.loadFiles()}}):s&&this.queueRetitle(t)}this.cur=null,this.syncActive()}queueRetitle(t){this.enqueue(async()=>{if(!t.name)return;const e=t.name;try{const i=await this.api("POST","/api/notes/retitle",{name:e});if(i.name===e)return;t.name=i.name,this.selfNames.add(i.name),this.renamed.set(e,i.name),Z.move(e,i.name),t===this.cur&&this.syncActive(),this.mutGen++,this.loadFiles()}catch(i){this.error=st(i)}})}get pinnedNames(){return this.files.filter(t=>t.pinned).map(t=>t.name)}togglePin(t){const e=this.files.find(s=>s.name===t);if(!e)return;e.pinned||(this.pinnedCollapsed=!1);const i=this.pinnedNames.filter(s=>s!==t);this.setPins(e.pinned?i:[t,...i])}setPins(t){const e=new Map(this.files.map(n=>[n.name,n])),i=t.map(n=>e.get(n)).filter(n=>!!n).map(n=>({...n,pinned:!0})),s=this.files.filter(n=>!t.includes(n.name)).map(n=>({...n,pinned:!1})).sort((n,o)=>o.modifiedAt-n.modifiedAt);this.files=[...i,...s],this.mutGen++,this.enqueue(async()=>{try{await this.api("PUT","/api/notes/pins",{order:t.map(n=>this.renamed.get(n)??n)})}catch(n){this.error=st(n)}this.mutGen++,this.loadFiles()})}onRowPointerDown(t,e){if(t.button!==0)return;const i=t.clientX,s=t.clientY,n=t.pointerType==="touch";let o=!1;const a=()=>{o=!0,this.dragName=e,this.pinnedCollapsed=!1,this.suppressClick=!0,n&&navigator.vibrate?.(10)},l=n?setTimeout(a,350):void 0,c=b=>{o&&b.preventDefault()},u=b=>{if(!o){if(Math.hypot(b.clientX-i,b.clientY-s)<6)return;if(n){f();return}a()}this.trackDrop(b.clientY)},p=()=>{const b=o;f(),b&&this.drop()},g=()=>{f(),this.dragName=null,this.dropAt=null,this.suppressClick=!1},f=()=>{l&&clearTimeout(l),window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",g),window.removeEventListener("touchmove",c)};window.addEventListener("pointermove",u),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",g),window.addEventListener("touchmove",c,{passive:!1})}trackDrop(t){let e=null;for(const i of this.querySelectorAll("[data-drop-row]")){const s=i.getBoundingClientRect();if(!(t<s.top||t>s.bottom)){e={name:i.dataset.dropRow||null,pos:t<s.top+s.height/2?"before":"after"};break}}(e?.name!==this.dropAt?.name||e?.pos!==this.dropAt?.pos)&&(this.dropAt=e)}drop(){const t=this.dragName,e=this.dropAt;if(this.dragName=null,this.dropAt=null,setTimeout(()=>{this.suppressClick=!1},0),!t)return;const i=this.pinnedNames;if(e&&(e.name===null||i.includes(e.name))){if(e.name===t)return;const s=i.filter(o=>o!==t);let n=e.name===null?s.length:s.indexOf(e.name)+(e.pos==="after"?1:0);n<0&&(n=s.length),s.splice(n,0,t),this.setPins(s)}else i.includes(t)&&this.setPins(i.filter(s=>s!==t))}trashNote(t){if(Ye(t,this.files.find(e=>e.name===t)?.blog)){this.showToast("This note is your website's About page, so it can't be deleted.");return}if(this.cur?.name===t){this.trashCurrent();return}this.files=this.files.filter(e=>e.name!==t),this.mutGen++,this.enqueue(()=>this.doTrash(this.renamed.get(t)??t))}trashCurrent(){const t=this.cur;if(t){if(Ye(t.name,this.activeBlog)){this.showToast("This note is your website's About page, so it can't be deleted.");return}this.flush(),t.name&&(this.files=this.files.filter(e=>e.name!==t.name)),this.mutGen++,this.closeCurrent(),this.enqueue(async()=>{t.name&&await this.doTrash(t.name)})}}async doTrash(t){try{const e=await this.api("DELETE",`/api/notes/files/${encodeURIComponent(t)}`);Z.delete(t);const i=e.trashed;i&&this.showToast("Moved to Recently deleted",()=>void this.restore(i))}catch(e){this.error=st(e)}this.mutGen++,this.loadFiles()}async restore(t){this.toast=null;try{const e=await this.enqueue(()=>this.api("POST","/api/notes/restore",{name:t}));this.selfNames.add(e.name),this.mutGen++,await this.loadFiles(),this.open(e.name)}catch(e){this.error=st(e)}}async openTrash(){this.clearSearch(),this.trashOpen=!0;try{this.trashItems=(await this.api("GET","/api/notes/trash")).items}catch(t){this.error=st(t)}}showToast(t,e){this.toast={text:t,undo:e},this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null},6e3)}onSearchInput(t){if(this.searchQ=t,this.trashOpen=!1,t.trim()&&this.wide&&this.sidebarHidden&&(this.sidebarHidden=!1,this.saveSidebar()),this.searchTimer&&clearTimeout(this.searchTimer),!t.trim()){this.hits=null;return}this.searchTimer=setTimeout(()=>{this.runSearch(t)},180)}async runSearch(t){try{const e=await this.api("GET",`/api/notes/search?q=${encodeURIComponent(t)}`);t===this.searchQ&&(this.hits=e.results)}catch(e){this.error=st(e)}}clearSearch(){this.searchTimer&&clearTimeout(this.searchTimer),this.searchQ="",this.hits=null}updateViewContext(){const t=this.cur?.name,e=t?`Note "${t}" is open in the notes pane (vault path: Notes/${t}). It's a Markdown file. Edit it with Read/Edit/Write and the cockpit re-renders live.`:this.cur?"A new note is open in the notes pane. It gets a file under Notes/ once the user has typed something.":"The notes list is open in the notes pane; no note is selected.",i=this.selectionText?` The user has selected this text: "${this.selectionText.slice(0,600)}". When they say "this" or ask to rewrite/expand/fix something, they mean the selected passage. Edit that part of the file.`:"";m.getState().setViewContext({tool:"notes",summary:e+i,note:t??null})}updated(){if(this.paintToolbarPortal(),this.hostReady||this.editor)return;const t=this.querySelector("#note-host");t&&(this.hostReady=!0,this.mountEditor(t))}async mountEditor(t){if(li??=await It(()=>import("./notes-editor-D5B3tLfb.js"),[]),!this.isConnected||this.editor)return;this.editor=li.createNotesEditor({host:t,uploadImage:i=>this.uploadImage(i),onReplaceImage:i=>{this.openMedia("body",i)},onUpdate:()=>this.onEdit(),onTransaction:()=>{this.editorTick++;let i="";this.editor?.state.doc.forEach(s=>{i||(i=s.textContent.trim())}),this.liveTitle=i},onSelection:i=>{i!==this.selectionText&&(this.selectionText=i,this.updateViewContext())}});const e=this.cur;e?.name&&(this.showCached(e),this.loadContent(e))}async uploadImage(t){Vn??=await It(()=>import("./notes-media-BXtz-78q.js"),__vite__mapDeps([3,1,2,4,5,6,7,8])),this.uploading++,this.uploadPct=0;try{const e=await Vn.uploadMedia(t,i=>{this.uploadPct=i});return{url:e.url,alt:e.name}}catch(e){throw this.error=st(e),e}finally{this.uploading--}}async openMedia(t="body",e=null){this.mediaReplacement?.release(),this.mediaReplacement=e,this.editor?.commands.blur(),this.mediaPurpose=t,this.mediaNote=this.cur,this.tbMenu=null;try{Vn??=await It(()=>import("./notes-media-BXtz-78q.js"),__vite__mapDeps([3,1,2,4,5,6,7,8]))}catch(i){this.closeMedia(),this.error=st(i);return}this.mediaOpen=!0}closeMedia(){this.mediaOpen=!1,this.mediaReplacement?.release(),this.mediaReplacement=null}onMediaInsert(t){const e=this.mediaReplacement;if(this.mediaReplacement=null,this.mediaOpen=!1,this.mediaNote!==this.cur||!this.cur?.loaded){e?.release();return}if(this.mediaPurpose==="featured"){this.saveFeaturedImage(t.url);return}if(!this.editor){e?.release();return}const i=t.credit?{type:"paragraph",content:[{type:"text",text:"Photo: ",marks:[{type:"italic"}]},{type:"text",text:t.credit.name,marks:[{type:"italic"},{type:"link",attrs:{href:t.credit.url}}]},{type:"text",text:" on ",marks:[{type:"italic"}]},{type:"text",text:"Pexels",marks:[{type:"italic"},{type:"link",attrs:{href:t.credit.page}}]}]}:void 0;if(e){e.replace({src:t.url,alt:t.name},i)||(this.error="The original image is no longer available. Select an image and try again.");return}const s=this.editor.chain().focus().setImage({src:t.url,alt:t.name});i&&s.insertContent(i),s.run()}async saveFeaturedImage(t){if(!(this.blogBusy||this.tagSaving)){this.tagSaving=!0;try{const e=await this.savedNote(),i=await this.api("PATCH","/api/notes/blog/featured-image",{name:e.name,source:t});e===this.cur&&(this.activeBlog=i.blog),await this.loadFiles(),this.showToast(t?"Featured image selected. Publish or update the blog post to apply it.":"Featured image removed. The first image in the note will be used.")}catch(e){this.showToast(st(e))}finally{this.tagSaving=!1}}}toggleSidebar(){this.sidebarHidden=!this.sidebarHidden,this.saveSidebar()}bucket(t){const e=t*1e3,i=new Date,s=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime();if(e>=s)return"Today";if(e>=s-Yn)return"Yesterday";if(e>=s-7*Yn)return"Previous 7 days";if(e>=s-30*Yn)return"Previous 30 days";const n=new Date(e);return n.getFullYear()===i.getFullYear()?n.toLocaleDateString("en-GB",{month:"long"}):String(n.getFullYear())}dateLabel(t){const e=new Date(t*1e3),i=e.getFullYear()!==new Date().getFullYear();return e.toLocaleDateString("en-GB",{day:"numeric",month:"short",...i?{year:"numeric"}:{}})}mark(t){const e=this.searchQ.trim().split(/\s+/).filter(Boolean).map(Ym);return e.length?t.split(new RegExp(`(${e.join("|")})`,"gi")).map((i,s)=>s%2?r`<mark class="bg-accent-soft text-ink rounded-sm">${i}</mark>`:i):t}renderSearch(){const t=this.searchQ.trim();return r`
      <label class="flex items-center gap-1.5 ${this.wide?"w-44 min-w-[7.5rem] shrink":"flex-1 min-w-0"} h-8 px-3 rounded-full border border-line bg-hover text-muted transition-colors focus-within:bg-surface focus-within:border-accent">
        ${W("search","w-3.5 h-3.5 shrink-0")}
        <input data-notes-search type="text" placeholder=${this.noteFilter==="published"?"Search published":"Search"} aria-label="Search notes" title=${`Search notes (${Mt}Shift+F)`} .value=${this.searchQ}
          class="flex-1 min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          @input=${e=>this.onSearchInput(e.target.value)}
          @keydown=${e=>{e.key==="Escape"&&this.clearSearch(),e.key==="Enter"&&this.hits?.[0]&&this.open(this.hits[0].name)}} />
        ${t?r`<button type="button" title="Clear search" aria-label="Clear search" class="shrink-0 text-muted hover:text-ink"
          @click=${()=>this.clearSearch()}>${W("x","w-3.5 h-3.5")}</button>`:d}
      </label>`}renderSidebar(){const t=this.searchQ.trim(),e=this.files.filter(s=>this.matchesNoteFilter(s.name)).length,i=this.hits?.filter(s=>this.matchesNoteFilter(s.name)).length;return r`
      ${this.wide?d:r`<div class="flex items-center px-3 pt-3 shrink-0">${this.renderSearch()}</div>`}
      <div class="flex items-center gap-1.5 pl-4 pr-3 pt-3 pb-2 shrink-0">
        ${""}
        <div class="flex-1 min-w-0 flex items-center gap-1.5">
          <div class="text-sm font-semibold text-ink truncate">${t?"Search":this.noteFilter==="published"?"Published":"Notes"}</div>
          ${t&&i===void 0?r`<span class="shrink-0 text-xs text-muted" role="status">Searching…</span>`:r`<span class="shrink-0 text-[11px] text-muted px-1.5 py-0.5 rounded-full leading-none tabular-nums" style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
                role=${t?"status":d} aria-label=${t?`Found ${i} ${i===1?"note":"notes"}`:`${e} ${e===1?"note":"notes"}`}>${t?i:e}</span>`}
        </div>
        ${""}
        ${this.blogEnabled?r`<button type="button" aria-pressed=${this.noteFilter==="published"}
            title=${this.noteFilter==="published"?"Show all notes":"Show only published articles"} aria-label="Only published articles"
            class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg ${this.noteFilter==="published"?"bg-accent-soft text-accent":"text-muted hover:text-ink hover:bg-hover"}"
            @click=${()=>{this.noteFilter=this.noteFilter==="published"?"all":"published",this.clearSearch()}}>${W("globe")}</button>`:d}
        ${""}
        ${this.wide?d:Bi("square-pen",Qn,()=>this.newNote(),"text-accent")}
        ${""}
        ${this.wide?Bi("layout-sidebar","Hide notes list",()=>this.toggleSidebar()):d}
      </div>
      <div class="notes-list-scroll flex-1 min-h-0 overflow-y-auto px-2 pb-2" style="scrollbar-gutter:stable;">
        ${this.trashOpen?this.renderTrash():t?this.renderHits():this.renderList()}
      </div>
      ${!this.trashOpen&&this.trashCount?r`
        <button type="button" class="flex items-center gap-2 mx-2 mb-2 px-3 py-2 rounded-lg text-xs text-muted hover:text-ink hover:bg-hover shrink-0"
          @click=${()=>void this.openTrash()}>
          ${W("trash-2","w-3.5 h-3.5")} Recently deleted <span class="ml-auto">${this.trashCount}</span>
        </button>`:d}`}groupLabel(t,e=!1){return e?r`<button type="button" class="notes-group-heading flex items-center justify-between w-full text-left" aria-expanded=${!this.pinnedCollapsed}
          @click=${()=>{this.pinnedCollapsed=!this.pinnedCollapsed}}><span>${t}</span>${W(this.pinnedCollapsed?"chevron-right":"chevron-down","w-3.5 h-3.5 text-muted")}</button>`:r`<h3 class="notes-group-heading">${t}</h3>`}renderList(){if(!this.files.length&&!this.isDraft)return this.initialized?r`<div class="px-3 py-8 text-center text-sm text-muted">No notes yet</div>`:d;const t=[];for(const i of this.files.filter(s=>this.matchesNoteFilter(s.name))){const s=i.pinned?"Pinned":"",n=t[t.length-1];n?.label===s?n.items.push(i):t.push({label:s,items:[i]})}const e=this.files.find(i=>i.name===this.dragName);return r`
      ${e&&!e.pinned&&!t.some(i=>i.label==="Pinned")?r`
        <div data-drop-row=""
          class="mx-1 mt-2 px-3 py-3 rounded-lg border-2 border-dashed text-xs text-center ${this.dropAt?.name===null?"border-accent text-accent":"border-line text-muted"}">
          Drop here to pin</div>`:d}
      ${this.isDraft?r`
        <div class="px-3 py-2 mt-1 rounded-lg bg-accent-soft" @contextmenu=${i=>this.openDraftMenu(i)}>
          <div class="text-sm font-semibold text-ink leading-snug line-clamp-2 break-words">${this.liveTitle||"New note"}</div>
          <div class="mt-0.5 text-xs text-muted">Now</div>
        </div>`:d}
      ${t.map(i=>r`<section class="notes-list-group">${i.label?this.groupLabel(i.label,i.label==="Pinned"):d}${i.label==="Pinned"&&this.pinnedCollapsed?d:i.items.map(s=>this.renderRow(s))}</section>`)}`}onRowArrow(t){if(t.key!=="ArrowDown"&&t.key!=="ArrowUp"||t.altKey||t.metaKey||t.ctrlKey||t.shiftKey)return;const e=[...this.querySelectorAll("#notes-list .notes-list-row")],i=e[e.indexOf(t.currentTarget)+(t.key==="ArrowDown"?1:-1)];t.preventDefault(),i&&(i.focus(),i.scrollIntoView({block:"nearest"}),i.click())}renderRow(t){const e=t.name===this.activeName,i=(e?this.liveTitle:"")||t.title||"Untitled",s=this.dragName&&t.pinned&&this.dropAt?.name===t.name&&this.dragName!==t.name?`box-shadow: inset 0 ${this.dropAt.pos==="before"?"2px":"-2px"} 0 var(--accent);`:"";return r`
      <div class="group relative select-none rounded-lg ${this.dragName===t.name?"opacity-40":""}"
        style="-webkit-touch-callout:none;${s}"
        data-drop-row=${t.name}
        @contextmenu=${n=>this.openRowMenu(n,t.name)}
        @pointerdown=${n=>this.onRowPointerDown(n,t.name)}>
        <button type="button" class="notes-list-row w-full text-left rounded-lg ${e?"bg-accent-soft":"hover:bg-hover"}"
          aria-current=${e?"true":d}
          @keydown=${n=>{n.key==="ContextMenu"||n.shiftKey&&n.key==="F10"?this.openRowMenu(n,t.name):this.onRowArrow(n)}}
          @click=${n=>{this.suppressClick||(n.currentTarget.focus({preventScroll:!0}),this.open(t.name))}}>
          <div class="notes-list-title flex items-center gap-1.5 min-w-0"><span class="truncate">${i}</span>${Ye(t.name,t.blog)?r`<span class="shrink-0 text-accent" title=${Br}>${W("star","w-3 h-3")}</span>`:t.blog?.url?r`<span class="shrink-0 ${t.blog.published?"text-nsc-green":"text-muted"}" title=${t.blog.published?"Published on blog":"Blog draft"}>${W("globe","w-3 h-3")}</span>`:d}</div>
          <div class="notes-list-preview flex gap-2 min-w-0">
            <span class="shrink-0">${this.dateLabel(t.modifiedAt)}</span>
            <span class="truncate">${t.preview||"No additional text"}</span>
          </div>
        </button>
        <button type="button" aria-label=${`Actions for ${i}`} title="Note actions"
          class="notes-row-menu absolute right-1 top-2 flex items-center justify-center w-7 h-7 rounded-md bg-surface text-muted hover:text-ink hover:bg-hover opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
          @pointerdown=${n=>n.stopPropagation()}
          @click=${n=>this.openRowMenu(n,t.name)}>${W("ellipsis","w-4 h-4")}</button>
      </div>`}renderHits(){return this.hits===null?r`<div class="px-3 py-6 text-center text-xs text-muted">Searching…</div>`:this.hits.length?r`
      ${this.hits.filter(t=>this.matchesNoteFilter(t.name)).map(t=>r`
        <button type="button" class="w-full text-left px-3 py-2 rounded-lg ${t.name===this.activeName?"bg-accent-soft":"hover:bg-hover"}"
          @click=${()=>this.open(t.name)}>
          <div class="text-sm font-semibold text-ink leading-snug line-clamp-2 break-words">${this.mark(t.title||"Untitled")}</div>
          ${t.snippet?r`<div class="mt-0.5 text-xs text-muted line-clamp-2 break-words">${this.mark(t.snippet)}</div>`:d}
        </button>`)}`:r`<div class="px-3 py-6 text-center text-sm text-muted">No matches</div>`}renderTrash(){return r`
      <button type="button" class="flex items-center gap-0.5 mt-1 px-2 py-1 rounded-md text-xs text-muted hover:text-ink hover:bg-hover"
        @click=${()=>{this.trashOpen=!1}}>${W("chevron-left","w-3.5 h-3.5")} Notes</button>
      ${this.groupLabel("Recently deleted")}
      <div class="px-3 pb-2 text-xs text-muted">Deleted notes stay here for 30 days.</div>
      ${this.trashItems.length?d:r`<div class="px-3 py-6 text-center text-sm text-muted">Nothing here</div>`}
      ${this.trashItems.map(t=>r`
        <div class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-hover">
          <div class="flex-1 min-w-0">
            <div class="text-sm text-ink truncate">${t.title||"Untitled"}</div>
            <div class="text-xs text-muted">${this.dateLabel(t.deletedAt)}</div>
          </div>
          <button type="button" class="shrink-0 px-2 py-1 rounded-md text-xs font-semibold text-accent hover:bg-accent-soft"
            @click=${()=>void this.restore(t.name)}>Restore</button>
        </div>`)}`}renderNoteHeader(){return r`
      <div data-notes-header class="grid grid-cols-[minmax(0,1fr)_auto_minmax(max-content,1fr)] items-center px-2 sm:px-3 py-2 shrink-0 min-w-0">
        <div class="flex items-center justify-start min-w-0">${this.wide?this.sidebarHidden?Bi("layout-sidebar","Show notes list",()=>this.toggleSidebar()):d:r`<button type="button" aria-label="Back to notes" class="flex items-center justify-center w-8 h-8 rounded-lg text-accent hover:bg-hover shrink-0"
              @click=${()=>this.back()}>${W("chevron-left")}</button>`}
          ${Ye(this.activeName,this.activeBlog)?r`<a class="notes-blog-status text-accent" href=${this.activeBlog?.url||d} target="_blank" rel="noopener noreferrer"
            title=${Br} aria-label="Your website's About page. Open your website">
            ${W("star","w-4 h-4")}<span class="notes-blog-status-label">${this.activeBlog?.conflict?"About page changed":this.activeBlog?.published?this.blogLocalDirty||this.activeBlog.dirty?"About page: changes not live":"Live on About page":"About page, not live yet"}</span></a>`:this.activeBlog?.url?r`<a class="notes-blog-status ${this.activeBlog.published?"text-nsc-green":"text-muted"}" href=${this.activeBlog.published?this.activeBlog.url:d} target="_blank" rel="noopener noreferrer"
            aria-label=${this.activeBlog.published?"Published. Open blog article":"Blog draft"}
            title=${this.activeBlog.conflict?"Changed on both sides. Open blog article":this.blogLocalDirty||this.activeBlog.dirty?"Unpublished changes. Open blog article":this.activeBlog.published?"Published. Open blog article":"Unpublished. Open blog article"}>
            ${W("globe","w-4 h-4")}<span class="notes-blog-status-label">${this.activeBlog.missing?"Removed":this.activeBlog.conflict?"Blog changed":this.blogLocalDirty||this.activeBlog.dirty?"Unpublished changes":this.activeBlog.published?"Published":"Blog draft"}</span></a>`:d}
          ${""}
          ${d}
        </div>
        ${this.renderToolbar()}
        <div data-tb-root class="flex items-center justify-end gap-1 min-w-0">
          ${this.wide?d:Bi("square-pen",Qn,()=>this.newNote(),"text-accent")}
          ${this.editor&&(this.activeName||this.isDraft)?this.renderToolbarTrigger("more","Note actions",W("ellipsis")):d}
          ${this.wide?r`${Bi("square-pen",Qn,()=>this.newNote(),"text-accent")}${this.renderSearch()}`:d}
        </div>
      </div>`}renderToolbarTrigger(t,e,i){return r`
      <button type="button" title=${e} aria-label=${e} aria-haspopup="dialog"
        aria-expanded=${this.tbMenu===t} aria-controls=${this.tbMenu===t?"notes-toolbar-menu":d}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-ink hover:bg-hover ${this.tbMenu===t?"bg-hover":""}"
        @pointerdown=${s=>s.preventDefault()}
        @click=${s=>{if(this.tbMenu===t){this.closeToolbar();return}this.tbTrigger=s.currentTarget,this.rowMenuPoint=null,this.tbMenu=t,s.detail===0&&this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}}>${i}</button>`}renderToolbar(){if(this.editorTick,!this.editor||!this.activeName&&!this.isDraft)return r`<div></div>`;const t=this.editor,e=(i,s,n,o=!1)=>r`
      <button type="button" title=${i} aria-label=${i} aria-pressed=${o}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-ink hover:bg-hover ${o?"bg-accent-soft text-accent":""}"
        @pointerdown=${a=>a.preventDefault()}
        @click=${()=>{this.closeToolbar(),n()}}>${W(s)}</button>`;return r`<div data-tb-root role="toolbar" aria-label="Note tools" class="flex items-center justify-center gap-1">
      <div class="flex items-center gap-0.5 rounded-full bg-hover px-1">
        ${this.renderToolbarTrigger("format","Text formatting",r`<span class="text-lg leading-none">Aa</span>`)}
        <div class="flex items-center">
          ${e("Checklist","list-todo",()=>{t.chain().focus().toggleTaskList().run()},t.isActive("taskList"))}
          <button type="button" title="List styles" aria-label="List styles" aria-haspopup="dialog"
            aria-expanded=${this.tbMenu==="list"} aria-controls=${this.tbMenu==="list"?"notes-toolbar-menu":d}
            class="flex items-center justify-center w-4 h-8 shrink-0 rounded-md text-ink hover:bg-hover"
            @pointerdown=${i=>i.preventDefault()}
            @click=${i=>{if(this.tbMenu==="list"){this.closeToolbar();return}this.tbTrigger=i.currentTarget,this.tbMenu="list",i.detail===0&&this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}}>${W("chevron-down","w-3 h-3")}</button>
        </div>
        ${e("Insert table","table",()=>{t.chain().focus().insertTable({rows:3,cols:3,withHeaderRow:!0}).run()})}
        ${e("Images","image",()=>void this.openMedia())}
      </div>
    </div>`}renderToolbarMenu(){const t=this.editor,e=l=>{this.closeToolbar(),l()},i=(l,c,u,p,g=!1)=>r`
      <button type="button" title=${l} aria-label=${l} aria-pressed=${u} ?disabled=${g}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-md text-sm ${u?"bg-accent-soft text-accent":"text-ink hover:bg-hover"} ${g?"opacity-30":""}"
        @pointerdown=${f=>f.preventDefault()} @click=${()=>e(p)}>${c}</button>`,s=(l,c,u,p=!1)=>r`
      <button type="button" role=${this.tbMenu==="row"?"menuitem":d} ?disabled=${p} class="flex items-center gap-3 w-full px-2 py-2 text-sm rounded-lg text-left hover:bg-hover ${p?"opacity-30":""}"
        @pointerdown=${g=>g.preventDefault()} @click=${()=>e(u)}>${W(c)}<span>${l}</span></button>`,n=(l,c)=>r`<div class="mb-2 last:mb-0"><div class="px-1 mb-1 text-xs font-medium text-muted">${l}</div><div class="flex flex-wrap gap-1">${c}</div></div>`,o=l=>{l!=="justify"&&qm(t,l)||t.chain().focus().setTextAlign(l).run()};let a=d;if(this.tbMenu==="format"){const l=t.isActive("heading",{level:1})?1:t.isActive("heading",{level:2})?2:t.isActive("heading",{level:3})?3:0,c=t.isActive("image"),u=c?String(t.getAttributes("image").align||"center"):t.isActive({textAlign:"center"})?"center":t.isActive({textAlign:"right"})?"right":t.isActive({textAlign:"justify"})?"justify":"left",p=t.getAttributes("textStyle").color||null,g=t.getAttributes("highlight").color||null;a=r`
        ${n("Style",[0,1,2,3].map(f=>{const b=["Body","Title","Heading","Subheading"][f];return r`<button type="button" aria-label=${b} aria-pressed=${l===f}
            class="w-full text-left px-2 py-1 rounded-lg hover:bg-hover ${l===f?"bg-accent-soft text-accent":"text-ink"}"
            style=${`font-size:${[13,22,17,15][f]}px;font-weight:${f?600:400};`}
            @pointerdown=${y=>y.preventDefault()}
            @click=${()=>e(()=>{(f?t.chain().focus().setHeading({level:f}):t.chain().focus().setParagraph()).run()})}>${b}</button>`}))}
        ${n("Text",r`
          ${i("Bold (⌘B)",r`<b>B</b>`,t.isActive("bold"),()=>{t.chain().focus().toggleBold().run()})}
          ${i("Italic (⌘I)",r`<i>I</i>`,t.isActive("italic"),()=>{t.chain().focus().toggleItalic().run()})}
          ${i("Underline (⌘U)",r`<u>U</u>`,t.isActive("underline"),()=>{t.chain().focus().toggleUnderline().run()})}
          ${i("Strikethrough",r`<s>S</s>`,t.isActive("strike"),()=>{t.chain().focus().toggleStrike().run()})}`)}
        ${n("Blocks",r`
          ${i("Quote",W("quote"),t.isActive("blockquote"),()=>{t.chain().focus().toggleBlockquote().run()})}
          ${i("Code block",W("code"),t.isActive("codeBlock"),()=>{t.chain().focus().toggleCodeBlock().run()})}`)}
        ${n("Alignment",["left","center","right","justify"].map(f=>i(`Align ${f}`,W(`align-${f}`),u===f,()=>o(f),c&&f==="justify")))}
        ${n("Text color",Wm.map(f=>i(f.name,r`<span class="flex items-center justify-center w-5 h-5 rounded-full text-xs font-semibold ${f.v?"text-white":"text-ink"}" style=${f.v?`background:${f.v}`:""}>A</span>`,p===f.v,()=>{(f.v?t.chain().focus().setColor(f.v):t.chain().focus().unsetColor()).run()})))}
        ${n("Highlight",[null,...Gm].map(f=>i(f?`${f.name} highlight`:"No highlight",r`<span class="w-5 h-5 rounded-md ${f?"":"border border-line"}" style=${f?`background:${f.v}`:""}></span>`,g===(f?.v??null),()=>{(f?t.chain().focus().setHighlight({color:f.v}):t.chain().focus().unsetHighlight()).run()})))}`}else if(this.tbMenu==="list")a=r`
        ${s("Bullet list","list",()=>{t.chain().focus().toggleBulletList().run()})}
        ${s("Numbered list","list-ordered",()=>{t.chain().focus().toggleOrderedList().run()})}
        ${s("Checklist","list-todo",()=>{t.chain().focus().toggleTaskList().run()})}`;else if(this.tbMenu==="more"){const l=this.files.some(c=>c.name===this.activeName&&c.pinned);a=r`
        ${s("Undo","undo-2",()=>{t.chain().focus().undo().run()},!t.can().undo())}
        ${s("Redo","redo-2",()=>{t.chain().focus().redo().run()},!t.can().redo())}
        ${this.activeName?s(l?"Unpin":"Pin",l?"pin-off":"pin",()=>this.togglePin(this.activeName)):d}
        ${Ye(this.activeName,this.activeBlog)?r`
          ${s(this.blogBusy?"Updating…":"Update About page","star",()=>void this.blogAction("publish"),this.blogBusy||!!this.uploading||!this.blogConnected||!this.blogEnabled)}
          ${this.activeBlog?.url?s("Pull latest from website","redo-2",()=>void this.blogAction("pull"),this.blogBusy):d}`:this.blogEnabled?r`
          ${s(this.blogBusy?"Publishing…":this.activeBlog?.published?"Update blog post":"Publish to blog","globe",()=>{this.activeBlog?.published?this.blogAction("publish"):this.publishConfirm=this.liveTitle||this.files.find(c=>c.name===this.activeName)?.title||"this note"},this.blogBusy||this.tagSaving||!!this.uploading||!this.blogConnected)}
          ${this.activeBlog?.published?d:s("Save draft to blog","file-text",()=>void this.blogAction("save-draft"),this.blogBusy||this.tagSaving||!!this.uploading||!this.blogConnected)}
          ${s("Featured image","image",()=>{this.tbMenu="featured-image"},this.blogBusy||this.tagSaving)}
          ${this.activeBlog?.url?r`
            ${this.activeBlog.published?s("Unpublish from blog","eye-off",()=>void this.blogAction("unpublish"),this.blogBusy):d}
            ${s("Pull latest from blog","redo-2",()=>void this.blogAction("pull"),this.blogBusy)}
            ${s("Delete article from blog","trash-2",()=>{this.blogDeleteName=this.activeName})}`:d}`:d}
        ${!this.activeBlog?.url&&!Ye(this.activeName,this.activeBlog)?s("Delete note","trash-2",()=>this.trashCurrent()):d}
        ${s("Keyboard shortcuts","type",()=>{this.tbMenu="shortcuts"})}`}if(this.tbMenu==="row"&&this.rowMenuName){const l=this.renamed.get(this.rowMenuName)??this.rowMenuName,c=this.files.find(u=>u.name===l);a=r`
        ${s("Open note","file-text",()=>this.open(l))}
        ${s(c?.pinned?"Unpin note":"Pin note",c?.pinned?"pin-off":"pin",()=>this.togglePin(l))}
        ${s("Duplicate note","file-text",()=>void this.duplicateNote(l),this.duplicating)}
        ${s("Copy note","file-text",()=>void this.copyNote(l))}
        ${s("New note","square-pen",()=>this.newNote())}
        ${Ye(l,c?.blog)?d:c?.blog?.url?s("Delete article from blog","trash-2",()=>{this.blogDeleteName=l}):s("Delete note","trash-2",()=>this.trashNote(l))}`}if(this.tbMenu==="featured-image"){const l=this.activeBlog?.featuredImage;a=r`<div class="px-1 text-sm font-semibold mb-2">Featured image</div>
        ${l?r`<img src=${l} alt="Featured image" class="w-full rounded-lg mb-2" style="max-height:160px;object-fit:cover" />`:d}
        ${s(l?"Change image":"Choose image","image",()=>void this.openMedia("featured"),this.tagSaving||this.blogBusy)}
        ${l?s("Remove image","trash-2",()=>void this.saveFeaturedImage(""),this.tagSaving||this.blogBusy):d}
        <p class="px-1 mt-2 text-xs text-muted">Used for the blog preview and sharing. Without one, the first image in the note is used.</p>`}if(this.tbMenu==="tags"){const l=this.activeBlog?.categories??[],c=u=>{const p=u.trim();p&&!l.some(g=>g.toLocaleLowerCase()===p.toLocaleLowerCase())&&this.saveTags([...l,p])};a=r`<div class="text-sm font-semibold mb-2">Tags</div>
        <div class="flex flex-wrap gap-1 mb-2">${l.map(u=>r`<button type="button" class="px-2 py-1 rounded-full bg-accent-soft text-sm" aria-label=${`Remove tag ${u}`} ?disabled=${this.tagSaving} @click=${()=>void this.saveTags(l.filter(p=>p!==u))}>${u} ×</button>`)}</div>
        <input type="text" aria-label="Add tag" ?disabled=${this.tagSaving} placeholder="Add tag" class="w-full rounded-lg border border-line px-2 py-1.5 text-base"
          @blur=${u=>{const p=u.target;p.value.trim()&&(c(p.value),p.value="")}} @keydown=${u=>{u.key==="Enter"&&(u.preventDefault(),u.stopPropagation(),c(u.target.value),u.target.value="")}} />
        <div class="mt-2 flex flex-wrap gap-1">${this.allBlogTags.filter(u=>!l.includes(u.name)).map(u=>r`<button type="button" class="px-2 py-1 rounded-full text-sm hover:bg-hover" ?disabled=${this.tagSaving} @click=${()=>c(u.name)}>${u.name}</button>`)}</div>
        ${this.allBlogTags.length?r`<button type="button" class="mt-2 px-1 text-xs text-muted hover:text-ink" @click=${()=>{this.tbMenu="manage-tags"}}>Rename tags across articles</button>`:d}`}if(this.tbMenu==="manage-tags"&&(a=r`<div class="text-sm font-semibold mb-2">Blog tags</div>
        ${this.allBlogTags.length?this.allBlogTags.map(l=>r`<div class="flex items-center gap-2 mb-2"><input type="text" aria-label=${`Rename tag ${l.name}`} title="Rename this tag across all blog articles" class="w-full min-w-0 rounded-lg border border-line px-2 py-1 text-base" .value=${l.name} ?disabled=${this.blogBusy}
          @blur=${c=>void this.renameTag(l.name,c.target.value)} @keydown=${c=>{c.key==="Enter"&&c.target.blur(),c.key==="Escape"&&(c.target.value=l.name)}} /><span class="text-xs text-muted">${l.count}</span></div>`):r`<p class="text-sm text-muted">Add tags from an article’s actions menu.</p>`}`),this.tbMenu==="shortcuts"){const l=[["New note",`${Mt}N`],["Search notes",`${Mt}Shift+F`],["Show / hide list",`${Mt}\\`],["Save now",`${Mt}S`],["Bold / italic / underline",`${Mt}B / I / U`],["Undo",`${Mt}Z`],["Redo",`${Mt}Shift+Z`],["Checklist",`${Mt}Shift+9`],["Bullet list",`${Mt}Shift+8`],["Numbered list",`${Mt}Shift+7`],["Heading 1, 2, 3",`${Mt}Alt+1 / 2 / 3`]];a=r`<div class="px-1"><div class="text-sm font-semibold mb-2">Keyboard shortcuts</div>
        <dl class="space-y-2">${l.map(([c,u])=>r`<div class="flex items-center justify-between gap-3 text-xs"><dt>${c}</dt><dd class="shrink-0 font-mono text-muted">${u}</dd></div>`)}</dl>
      </div>`}return r`<div @keydown=${this.onToolbarMenuKey}>${a}</div>`}renderArticleMeta(){this.editorTick;const t=this.files.find(o=>o.name===this.cur?.name);if(!Nm(t))return d;const e=this.editor?.state.doc,i=Bm(e?e.textBetween(0,e.content.size," "," "):""),s=t?.modifiedAt||this.cur?.mtime||0,n=Fm(s);return r`<div class="notes-article-meta">
      ${n?r`<time datetime=${new Date(s*1e3).toISOString()}>${n}</time><span aria-hidden="true">·</span>`:d}
      <span>${i} min read</span>
    </div>`}renderEmpty(){return r`
      <div class="h-full flex flex-col items-center justify-center gap-3">
        <div class="text-sm text-muted">${this.files.length?"Pick a note, or start a new one.":"No notes yet."}</div>
        <button type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          @click=${()=>this.newNote()}>${W("square-pen")} New note</button>
      </div>`}render(){const t=this.activeName!==null||this.isDraft,e=this.wide?!this.sidebarHidden:this.view==="list",i=this.wide||this.view==="note";return r`
      <div class="relative flex flex-1 min-h-0 h-full ${this.dragName?"cursor-grabbing":""}">
        <aside id="notes-list" aria-label="Notes list"
          class="${e?"flex":"hidden"} flex-col min-h-0 ${this.wide?"shrink-0":"flex-1 min-w-0"}"
          style=${this.wide?`width: ${Math.min(this.sidebarWidth,this.sidebarMaxWidth)}px;`:""}>
          ${this.renderSidebar()}
        </aside>
        ${this.wide?r`<div class="notes-sidebar-divider group relative flex shrink-0 items-center justify-center w-2 cursor-col-resize select-none touch-none focus-visible:outline-2 focus-visible:outline-accent"
          role="separator" tabindex="0" aria-label="Resize notes list" aria-orientation="vertical"
          aria-controls="notes-list" aria-valuemin="0" aria-valuemax=${this.sidebarMaxWidth}
          aria-valuenow=${this.sidebarHidden?0:Math.min(this.sidebarWidth,this.sidebarMaxWidth)}
          aria-valuetext=${this.sidebarHidden?"Notes list hidden":`${Math.round(Math.min(this.sidebarWidth,this.sidebarMaxWidth))} pixels`}
          @pointerdown=${this.onSidebarDown} @pointermove=${this.onSidebarMove}
          @pointerup=${this.onSidebarUp} @pointercancel=${this.onSidebarCancel}
          @lostpointercapture=${this.onSidebarCancel} @dblclick=${this.resetSidebar} @keydown=${this.onSidebarKey}>
          <div class="absolute inset-y-0 left-1/2 w-px bg-line"></div>
          <div class="relative w-[3px] h-12 rounded-full bg-line group-hover:bg-muted group-focus-visible:bg-muted"></div>
        </div>`:d}
        <section class="notes-editor-pane ${i?"flex":"hidden"} flex-col flex-1 min-w-0 min-h-0">
          ${this.renderNoteHeader()}
          ${this.error?r`<div class="px-4 pt-1 text-xs font-mono" style="color:#c87a3a;">notes error: ${this.error}</div>`:d}
          <div class="notes-content-scroll flex-1 min-h-0 overflow-y-auto flex flex-col">
            ${t?this.renderArticleMeta():d}
            <div id="note-host" class="flex-1 ${t?"":"hidden"}"></div>
            ${!t&&this.initialized?this.renderEmpty():d}
          </div>
        </section>
        <sc-dialog label="Publish to the blog?" .open=${this.publishConfirm!==null} @sc-hide=${()=>{this.publishConfirm=null}}>
          <p class="text-sm">“${this.publishConfirm}” will go live on the blog, its home page and RSS feed, and your website within a minute.</p>
          <div slot="footer" class="flex items-center gap-2">
            <button type="button" autofocus class="px-3 py-2 rounded-lg hover:bg-hover text-sm" @click=${()=>{this.publishConfirm=null}}>Cancel</button>
            <button type="button" class="px-3 py-2 rounded-lg bg-accent text-white text-sm" ?disabled=${this.blogBusy} @click=${()=>{this.publishConfirm=null,this.blogAction("publish")}}>Publish</button>
          </div>
        </sc-dialog>
        <sc-dialog label="Delete blog article" .open=${!!this.blogDeleteName} @sc-hide=${()=>{this.blogDeleteName=null}}>
          <p class="text-sm">Permanently delete this article from the blog? Its local note will move to Recently deleted.</p>
          <div slot="footer" class="flex items-center gap-2">
            <button type="button" class="px-3 py-2 rounded-lg hover:bg-hover text-sm" @click=${()=>{this.blogDeleteName=null}}>Cancel</button>
            <button type="button" class="px-3 py-2 rounded-lg bg-nsc-red text-white text-sm" ?disabled=${this.blogBusy} @click=${()=>void this.confirmBlogDelete()}>Delete article</button>
          </div>
        </sc-dialog>
        ${this.mediaOpen?r`
          <notes-media-library .heading=${this.mediaPurpose==="featured"?"Featured image":this.mediaReplacement?"Replace image":"Images"} .pickLabel=${this.mediaPurpose==="featured"?"Select":this.mediaReplacement?"Replace":"Insert"}
            @close=${()=>this.closeMedia()}
            @insert=${s=>this.onMediaInsert(s.detail)}></notes-media-library>`:d}
        ${this.uploading?r`
          <div class="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-surface shadow-md text-xs text-ink">
            <span class="w-3 h-3 rounded-full border-2 border-accent border-t-transparent animate-spin"></span>
            Uploading ${this.uploading>1?`${this.uploading} images`:"image"}… ${this.uploadPct}%
          </div>`:d}
        ${this.toast?r`
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 px-4 py-2 rounded-xl bg-ink text-surface text-sm shadow-lg text-center" style="max-width:calc(100% - 2rem)">
            <span>${this.toast.text}</span>
            ${this.toast.undo?r`<button type="button" class="font-semibold hover:underline" @click=${this.toast.undo}>Undo</button>`:d}
          </div>`:d}
      </div>
    `}};L([h()],I.prototype,"files",2);L([h()],I.prototype,"trashCount",2);L([h()],I.prototype,"activeName",2);L([h()],I.prototype,"isDraft",2);L([h()],I.prototype,"error",2);L([h()],I.prototype,"initialized",2);L([h()],I.prototype,"wide",2);L([h()],I.prototype,"view",2);L([h()],I.prototype,"sidebarHidden",2);L([h()],I.prototype,"sidebarWidth",2);L([h()],I.prototype,"searchQ",2);L([h()],I.prototype,"hits",2);L([h()],I.prototype,"trashOpen",2);L([h()],I.prototype,"trashItems",2);L([h()],I.prototype,"toast",2);L([h()],I.prototype,"tbMenu",2);L([h()],I.prototype,"blogEnabled",2);L([h()],I.prototype,"blogConnected",2);L([h()],I.prototype,"blogBusy",2);L([h()],I.prototype,"tagSaving",2);L([h()],I.prototype,"syncingBlog",2);L([h()],I.prototype,"activeBlog",2);L([h()],I.prototype,"blogLocalDirty",2);L([h()],I.prototype,"noteFilter",2);L([h()],I.prototype,"allBlogTags",2);L([h()],I.prototype,"blogDeleteName",2);L([h()],I.prototype,"publishConfirm",2);L([h()],I.prototype,"pinnedCollapsed",2);L([h()],I.prototype,"editorTick",2);L([h()],I.prototype,"liveTitle",2);L([h()],I.prototype,"dragName",2);L([h()],I.prototype,"dropAt",2);L([h()],I.prototype,"mediaOpen",2);L([h()],I.prototype,"uploading",2);L([h()],I.prototype,"uploadPct",2);I=L([T("companion-notes")],I);var Qm=Object.getOwnPropertyDescriptor,Xm=(t,e,i,s)=>{for(var n=s>1?void 0:s?Qm(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=a(n)||n);return n};let Fr=class extends D{render(){return r`<companion-notes class="flex flex-col flex-1 min-h-0"></companion-notes>`}};Fr=Xm([T("companion-workspace")],Fr);const rd="mana.owl.hidden",Vo="mana-owl-visibility";function Jm(){try{const e=localStorage.getItem(rd);return e===null?!0:e==="1"}catch{return!0}}function jr(t){try{localStorage.setItem(rd,t?"1":"0")}catch{}window.dispatchEvent(new CustomEvent(Vo,{detail:{hidden:t}}))}var Zm=Object.defineProperty,tf=Object.getOwnPropertyDescriptor,fi=(t,e,i,s)=>{for(var n=s>1?void 0:s?tf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Zm(e,i,n),n};const Ur="inline-flex items-center px-3 py-1.5 rounded border border-line text-sm text-ink cursor-pointer hover:bg-hover disabled:opacity-50 disabled:cursor-default",ef=t=>t?` (${t[0].toUpperCase()}${t.slice(1)})`:"";let Re=class extends D{constructor(){super(...arguments),this.status=null,this.url="",this.code="",this.busy=!1,this.message="",this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.status=await ra("/api/claude-login")}catch{this.status=null,this.message="Couldn't check Claude's sign-in.",this.failed=!0}}async start(){this.busy=!0,this.message="",this.failed=!1,this.code="";try{this.url=(await Ft("/api/claude-login/start")).url,window.open(this.url,"_blank","noopener,noreferrer")}catch(t){this.message=t instanceof Error?t.message:"Couldn't start the sign-in.",this.failed=!0}finally{this.busy=!1}}async finish(){if(this.code.trim()){this.busy=!0,this.message="";try{const t=await Ft("/api/claude-login/code",{code:this.code});this.message=t.message,this.failed=!t.ok,t.ok&&(this.url="",this.code=""),await this.load()}catch(t){this.message=t instanceof Error?t.message:"Sign-in failed.",this.failed=!0}finally{this.busy=!1}}}describe(){const t=this.status;return t?t.dev?"Runs on production only: dev starts no Claude.":t.mode==="api-key"?"Runs on an API key from the owner file, so there's no sign-in.":t.mode==="off"?"Off: the owner file turns Claude off in this Mana.":t.loggedIn?`Signed in${t.email?` as ${t.email}`:""}${ef(t.plan)}. Sign in again when Mana's chat says its login expired.`:"Signed out: Mana's chat can't answer until you sign in.":"Checking…"}render(){const t=this.status;return r`
      <div class="set-row py-5 border-b border-line">
        <div class="flex items-start justify-between gap-6">
          <div class="flex-1">
            <div class="font-semibold text-ink">Claude sign-in</div>
            <div class="text-sm text-muted mt-0.5">${this.describe()}</div>
          </div>
          ${t?.mode==="api-key"||t?.mode==="off"?d:r`
          <div class="shrink-0 flex items-center">
            <button type="button" class=${Ur} ?disabled=${this.busy||!t||!!t.dev} @click=${()=>void this.start()}>
              ${t?.loggedIn?"Sign in again":"Sign in"}
            </button>
          </div>`}
        </div>
        ${this.url?r`
          <div class="mt-4 grid gap-3 text-sm">
            <div class="text-muted">
              1. Sign in on the page that opened. <a class="text-ink underline" href=${this.url} target="_blank" rel="noopener noreferrer">Open it again</a>
            </div>
            <form class="flex gap-2 items-center" @submit=${e=>{e.preventDefault(),this.finish()}}>
              <span class="text-muted shrink-0">2. Paste the code</span>
              <input class="flex-1 min-w-0 px-2.5 py-1.5 rounded border border-line bg-surface text-ink" autocomplete="off" spellcheck="false"
                aria-label="Code from the sign-in page" .value=${this.code} @input=${e=>{this.code=e.target.value}} />
              <button type="submit" class=${Ur} ?disabled=${this.busy||!this.code.trim()}>Finish</button>
            </form>
          </div>`:d}
        ${this.message?r`<div class="mt-3 text-sm ${this.failed?"text-nsc-red":"text-nsc-green"}" role="status">${this.message}</div>`:d}
      </div>
    `}};fi([h()],Re.prototype,"status",2);fi([h()],Re.prototype,"url",2);fi([h()],Re.prototype,"code",2);fi([h()],Re.prototype,"busy",2);fi([h()],Re.prototype,"message",2);fi([h()],Re.prototype,"failed",2);Re=fi([T("settings-claude-login")],Re);var sf=Object.defineProperty,nf=Object.getOwnPropertyDescriptor,Cn=(t,e,i,s)=>{for(var n=s>1?void 0:s?nf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&sf(e,i,n),n};const of={"claude-haiku-5-5":"Haiku 5.5 (fast, cheapest)","claude-sonnet-5-5":"Sonnet 5.5","claude-opus-5-5":"Opus 5.5 (most capable)"},Hr="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent";let Xi=class extends D{constructor(){super(...arguments),this.s=null,this.message="",this.busy=!1}connectedCallback(){super.connectedCallback(),ra("/api/visitor-chat/assistant").then(t=>{this.s=t}).catch(t=>{this.message=t instanceof Error?t.message:"Couldn't reach the website's chat."})}async save(t){if(!this.s)return;const e={autoReply:this.s.autoReply,model:this.s.model,dailyCap:this.s.dailyCap,...t};this.busy=!0,this.message="";try{this.s=await Ft("/api/visitor-chat/configure",e)}catch(i){this.message=i instanceof Error?i.message:"Couldn't save.",this.requestUpdate()}finally{this.busy=!1}}describe(){const t=this.s;return t?t.keySet?t.autoReply?"Answers visitors on your website right away, from public information only, labelled as your AI assistant. It goes quiet in a chat once you reply there.":"Off: visitors wait for your reply. Turn it on to have your AI assistant answer them right away from public information.":"Needs an Anthropic API key on the website's backend before it can answer.":this.message||"Checking…"}render(){const t=this.s;return r`
      <div class="set-row py-5 border-b border-line">
        <div class="flex items-start justify-between gap-6">
          <div class="flex-1">
            <div class="font-semibold text-ink">Website chat assistant</div>
            <div class="text-sm text-muted mt-0.5">${this.describe()}</div>
            ${t&&this.message?r`<div class="text-sm text-warn mt-1" role="alert">${this.message}</div>`:d}
          </div>
          <div class="shrink-0 flex items-center">
            <sc-toggle aria-label="Website chat assistant" .checked=${!!t?.autoReply} ?disabled=${!t||this.busy}
              @sc-change=${e=>void this.save({autoReply:e.detail.checked})}></sc-toggle>
          </div>
        </div>
        ${t?.autoReply?r`
          <div class="mt-3 flex flex-wrap items-center justify-end gap-2 text-sm text-muted">
            <select aria-label="Assistant model" class="${Hr} min-w-[200px]" ?disabled=${this.busy}
              @change=${e=>void this.save({model:e.target.value})}>
              ${t.models.map(e=>r`<option value=${e} ?selected=${e===t.model}>${of[e]??e}</option>`)}
            </select>
            <label class="inline-flex items-center gap-2">Up to
              <input type="number" min="0" max="1000" step="1" aria-label="Replies per day" class="${Hr} w-20" .value=${String(t.dailyCap)} ?disabled=${this.busy}
                @change=${e=>{const i=Math.round(Number(e.target.value));Number.isFinite(i)&&this.save({dailyCap:Math.min(1e3,Math.max(0,i))})}} />
              replies a day</label>
          </div>`:d}
      </div>
    `}};Cn([h()],Xi.prototype,"s",2);Cn([h()],Xi.prototype,"message",2);Cn([h()],Xi.prototype,"busy",2);Xi=Cn([T("settings-site-assistant")],Xi);const af={normal:"Normal (default)",low:"Low",medium:"Medium",high:"High"},qr="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent";function rf(t,e=la()){const i=e.map(s=>({id:s.id,label:s.note?`${s.label} (${s.note})`:s.label}));return i.some(s=>s.id===t)||i.push({id:t,label:t}),i}function ld(t){return r`
    <div class="flex flex-wrap items-center justify-end gap-2">
      <select
        aria-label=${t.modelLabel}
        class="${qr} min-w-[180px]"
        .value=${t.model}
        ?disabled=${!!t.disabled}
        @change=${e=>t.onModel(e.target.value)}
      >
        ${rf(t.model,t.models).map(e=>r`<option value=${e.id} ?selected=${e.id===t.model}>${e.label}</option>`)}
      </select>
      <select
        aria-label=${t.effortLabel}
        class="${qr} min-w-[140px]"
        .value=${t.effort}
        ?disabled=${!!t.disabled}
        @change=${e=>t.onEffort(e.target.value)}
      >
        ${t.effort?d:r`<option value="" selected></option>`}
        ${Hd.map(e=>r`<option value=${e} ?selected=${e===t.effort}>${af[e]}</option>`)}
      </select>
    </div>
  `}function cd(t,e,i){return r`
    <div class="set-row flex items-start justify-between gap-6 py-5 border-b border-line">
      <div class="flex-1">
        <div class="font-semibold text-ink">${t}</div>
        <div class="text-sm text-muted mt-0.5">${e}</div>
      </div>
      <div class="shrink-0 flex items-center">${i}</div>
    </div>
  `}var lf=Object.defineProperty,cf=Object.getOwnPropertyDescriptor,us=(t,e,i,s)=>{for(var n=s>1?void 0:s?cf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&lf(e,i,n),n};const df="Model and reasoning effort for everything Mana does in WhatsApp chats.",hf="The saved choice didn't read, so this shows what runs now. Pick again to save a new one.";let Di=class extends D{constructor(){super(...arguments),this.owner=!1,this.c=null,this.message="",this.busy=!1,this.asked=!1}updated(t){t.has("owner")&&this.owner&&!this.asked&&(this.asked=!0,ra("/api/whatsapp/claude").then(e=>{this.c={model:e.model,effort:e.effort},this.message=e.problem?hf:""}).catch(e=>{this.message=e instanceof Error?e.message:"Couldn't read the WhatsApp model."}))}async save(t){const e=this.c;if(e){this.c={...e,...t},this.busy=!0,this.message="";try{const i=await Ie("/api/whatsapp/claude",t);this.c={model:i.model,effort:i.effort}}catch(i){this.c=e,this.message=i instanceof Error?i.message:"Couldn't save."}finally{this.busy=!1}}}render(){const t=this.c;return cd("WhatsApp",df,r`
      <div class="flex flex-col items-end gap-1.5">
        ${ld({modelLabel:"WhatsApp model",effortLabel:"WhatsApp reasoning effort",model:t?.model??"",effort:t?.effort??"",models:qd,disabled:!t||this.busy,onModel:e=>void this.save({model:e}),onEffort:e=>void this.save({effort:e})})}
        ${this.message?r`<div class="text-xs text-warn max-w-[340px] text-right" role="alert">${this.message}</div>`:d}
      </div>
    `)}};us([v({type:Boolean,attribute:!1})],Di.prototype,"owner",2);us([h()],Di.prototype,"c",2);us([h()],Di.prototype,"message",2);us([h()],Di.prototype,"busy",2);Di=us([T("settings-whatsapp-claude")],Di);var uf=Object.defineProperty,pf=Object.getOwnPropertyDescriptor,Qt=(t,e,i,s)=>{for(var n=s>1?void 0:s?pf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&uf(e,i,n),n};const mf=[["auto","sunrise","Auto"],["light","sun","Light"],["dark","moon","Dark"]];function ff(t){return t.code.startsWith("Key")?t.code.slice(3):t.code.startsWith("Digit")?t.code.slice(5):/^F\d{1,2}$/.test(t.key)||t.key.length===1&&t.key!=="+"&&t.key.trim()?t.key:null}async function gf(t){const s=URL.createObjectURL(t);try{const n=await new Promise((g,f)=>{const b=new Image;b.onload=()=>g(b),b.onerror=()=>f(new Error("could not decode image")),b.src=s}),o=Math.min(1,256/Math.max(n.width,n.height)),a=Math.max(1,Math.round(n.width*o)),l=Math.max(1,Math.round(n.height*o)),c=document.createElement("canvas");c.width=a,c.height=l;const u=c.getContext("2d");if(!u)return await bf(t);u.drawImage(n,0,0,a,l);const p=c.toDataURL("image/webp",.85);return p.startsWith("data:image/webp")?p:c.toDataURL("image/jpeg",.85)}finally{URL.revokeObjectURL(s)}}function bf(t){return new Promise((e,i)=>{const s=new FileReader;s.onload=()=>e(String(s.result||"")),s.onerror=()=>i(s.error),s.readAsDataURL(t)})}let _t=class extends D{constructor(){super(...arguments),this.settingsCtl=new Ql(this,m,t=>t.settings),this.myLogin="",this.myRole="",this.myName="",this.recordingShortcut=null,this.shortcutPrompt="Press keys",this.mics=[],this.selectedMicId=_c(),this.micNote="",this.micLoading=!1,this.micLoad=0}connectedCallback(){super.connectedCallback(),Object.keys(m.getState().settings).length===0&&m.getState().loadSettings(),this.loadMics(),fetch("/api/me").then(t=>t.ok?t.json():null).then(t=>{t?.login&&(this.myLogin=t.login,this.myRole=t.role,this.myName=t.displayName||"")}).catch(()=>{})}updated(){this.micSelect&&(this.micSelect.value=this.mics.some(t=>t.deviceId===this.selectedMicId)?this.selectedMicId:"")}profilePicKey(){return this.myLogin?`user:${this.myLogin}:profile_pic_url`:"cockpit.profile_pic_url"}displayNameKey(){return this.myLogin?`user:${this.myLogin}:display_name`:"cockpit.display_name"}get currentDisplayName(){return this.settings[this.displayNameKey()]||""}async setDisplayName(t){await m.getState().setSetting(this.displayNameKey(),t.trim())}get settings(){return this.settingsCtl.state.settings}get currentMentorModel(){return qi(this.settings["cockpit.mentor_model"])}async setMentorModel(t){await m.getState().setSetting("cockpit.mentor_model",t)}get currentMentorEffort(){return zd(this.settings["cockpit.mentor_effort"])}async setMentorEffort(t){await m.getState().setSetting("cockpit.mentor_effort",t)}async loadMics(t=!1){const e=navigator.mediaDevices;if(!e?.enumerateDevices||!e.getUserMedia){this.micNote="Microphone access is unavailable in this browser window.";return}if(this.micLoading)return;const i=++this.micLoad;this.micLoading=t;let s;try{t&&(this.micNote="",this.mics.length||(s=await Oc(()=>e.getUserMedia({audio:!0}))));const n=await e.enumerateDevices();i===this.micLoad&&(this.mics=n.filter(o=>o.kind==="audioinput"&&o.deviceId),s&&!this.mics.length&&(this.micNote="This browser only exposes its default microphone."))}catch(n){if(!t)return;switch(console.warn("[settings] Couldn't list microphones",n),n.name){case"NotAllowedError":case"SecurityError":this.micNote="Allow microphone access for Mana in your browser settings.";break;case"NotFoundError":this.micNote="No microphone found. Connect one and try again.";break;case"InvalidStateError":this.micNote="Open Mana in an active browser tab and try again.";break;default:this.micNote="Couldn't open the microphone. Try again."}}finally{s?.close(),t&&(this.micLoading=!1)}}setMic(t){this.selectedMicId=t,mp(t)}shortcutValue(t,e){const i=this.settings[t];return i&&Oe(i)?i:e}onShortcutKey(t,e){if(t.key==="Tab")return;t.preventDefault(),t.stopPropagation();const i=t.currentTarget;if(t.key==="Escape")return i.blur();const s=ff(t);if(!s)return;if(!t.metaKey&&!t.ctrlKey&&!t.altKey){this.shortcutPrompt="Add ⌘, ⌃ or ⌥";return}const n=[t.ctrlKey&&"Ctrl",t.altKey&&"Alt",t.shiftKey&&"Shift",t.metaKey&&"Meta"].filter(Boolean);m.getState().setSetting(e,[...n,s].join("+")),i.blur()}renderShortcut(t,e,i){const s=this.shortcutValue(e,i),n=Gi(s)===Gi(i);return r`
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="text-sm text-muted hover:text-ink ${n?"invisible":""}"
          ?disabled=${n}
          @click=${()=>void m.getState().setSetting(e,i)}
        >Reset</button>
        <input
          type="text"
          readonly
          aria-label=${t}
          class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink caret-transparent cursor-pointer focus:outline-none focus:border-accent min-w-[200px]"
          .value=${this.recordingShortcut===e?"":Gi(s)}
          placeholder=${this.shortcutPrompt}
          @focus=${()=>{this.recordingShortcut=e,this.shortcutPrompt="Press keys"}}
          @blur=${()=>{this.recordingShortcut=null}}
          @keydown=${o=>this.onShortcutKey(o,e)}
        />
      </div>
    `}get chatHidden(){return this.settings["cockpit.chat_hidden"]==="1"}async setChatHidden(t){await m.getState().setSetting("cockpit.chat_hidden",t?"1":"0")}resetDemo(){if(window.confirm("Reset the demo? This clears your changes and restores the sample data.")){for(let t=localStorage.length-1;t>=0;t--){const e=localStorage.key(t);e&&e.startsWith("mana.demo.")&&localStorage.removeItem(e)}location.reload()}}get currentProfilePic(){const t=this.settings[this.profilePicKey()],e=this.myRole==="owner"?this.settings["cockpit.profile_pic_url"]:"";return t||e||""}async onProfilePicFile(t){const e=t.target,i=e.files?.[0];if(!i||!i.type.startsWith("image/"))return;const s=await gf(i),{url:n}=await Bt.uploads.upload(s,!1);await m.getState().setSetting(this.profilePicKey(),n),e.value=""}async clearProfilePic(){await m.getState().setSetting(this.profilePicKey(),""),this.settings["cockpit.profile_pic_url"]&&await m.getState().setSetting("cockpit.profile_pic_url","")}renderRow(t,e,i){return cd(t,e,i)}themeMode(){const t=this.settingsCtl.state.settings[ve]??localStorage.getItem(ve);return t==="light"||t==="dark"?t:"auto"}setThemeMode(t){try{localStorage.setItem(ve,t)}catch{}m.getState().setSetting(ve,t)}renderAppearance(){const t=this.themeMode();return r`<div class="mana-appearance is-inline" role="radiogroup" aria-label="Appearance">
      ${mf.map(([e,i,s])=>r`
        <button type="button" role="radio" aria-checked=${t===e} aria-label=${s} @click=${()=>this.setThemeMode(e)}>
          <sc-icon name="lucide-${i}"></sc-icon><span>${s}</span>
        </button>`)}
    </div>`}render(){return r`
      <div class="max-w-3xl">
        ${this.renderRow("Appearance","Auto switches between light and dark through the day.",this.renderAppearance())}
        ${this.renderRow("Name","What Mana calls you. Shows in the sidebar.",r`
            <input
              type="text"
              class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[200px]"
              .value=${this.currentDisplayName}
              placeholder=${this.myName||"Your name"}
              @change=${t=>void this.setDisplayName(t.target.value)}
            />
          `)}
        ${this.renderRow("Profile picture","Shows next to your name in the sidebar. Upload a photo to replace the default.",r`
            <div class="flex items-center gap-3">
              ${this.currentProfilePic?r`<img
                    src=${this.currentProfilePic}
                    alt="Profile"
                    class="w-10 h-10 rounded-full object-cover border border-line"
                  />`:r`<span class="w-10 h-10 rounded-full bg-hover grid place-items-center text-muted text-xs">none</span>`}
              <label
                class="inline-flex items-center px-3 py-1.5 rounded border border-line text-sm text-ink cursor-pointer hover:bg-hover"
              >
                Upload
                <input
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change=${t=>void this.onProfilePicFile(t)}
                />
              </label>
              ${this.currentProfilePic?r`<button
                    type="button"
                    class="text-sm text-muted hover:text-ink"
                    @click=${()=>void this.clearProfilePic()}
                  >Clear</button>`:d}
            </div>
          `)}
        ${this.renderRow("Chat","Model and reasoning effort for the bottom-right chat panel.",ld({modelLabel:"Chat model",effortLabel:"Reasoning effort",model:this.currentMentorModel,effort:this.currentMentorEffort,onModel:t=>void this.setMentorModel(t),onEffort:t=>void this.setMentorEffort(t)}))}
        ${d}
        ${this.renderRow("Microphone","Input device on this browser for dictation and Quran recite-to-find.",r`
            <div class="flex flex-col items-end gap-1.5">
              <div class="flex flex-wrap items-center justify-end gap-2">
                <select
                  aria-label="Microphone"
                  class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[200px] max-w-[260px]"
                  ?disabled=${!this.mics.length}
                  @change=${t=>this.setMic(t.target.value)}
                >
                  <option value="">Browser default</option>
                  ${this.mics.map((t,e)=>r`<option value=${t.deviceId}>${t.label||`Microphone ${e+1}`}</option>`)}
                </select>
                <button
                  type="button"
                  class="px-2.5 py-1.5 rounded border border-line text-xs text-muted hover:text-ink hover:bg-hover disabled:opacity-50"
                  ?disabled=${this.micLoading}
                  @click=${()=>void this.loadMics(!0)}
                >${this.mics.length?"Refresh":"Allow mic"}</button>
              </div>
              <div class="text-xs text-warn ${this.micNote?"":"sr-only"}" role="status">${this.micNote}</div>
            </div>
          `)}
        ${this.renderRow("Dictation shortcut","Talk to Mana instead of typing: press it once to start, again to stop.",this.renderShortcut("Dictation shortcut",Gs,Ws))}
        ${this.renderRow("Open Mana","Opens Mana from anywhere, ready to type. Press it again to close.",this.renderShortcut("Open Mana shortcut",Mo,Do))}
        ${this.myLogin?this.renderRow("Fix typos in new tasks","When you add a task, Mana fixes its spelling and capitals a moment later. Your words stay; Undo puts it back.",r`
            <sc-toggle
              .checked=${this.settings[`user:${this.myLogin}:tasks.auto_fix_wording`]==="1"}
              @sc-change=${t=>void m.getState().setSetting(`user:${this.myLogin}:tasks.auto_fix_wording`,t.detail.checked?"1":"0")}
            ></sc-toggle>
          `):d}
        ${d}
        ${d}
        ${r`
              ${this.renderRow("Chat panel","Turn this off to explore the tools on their own. This is a live demo with no model connected, so the chat is only a preview.",r`
                  <sc-toggle
                    .checked=${!this.chatHidden}
                    @sc-change=${t=>void this.setChatHidden(!t.detail.checked)}
                  ></sc-toggle>
                `)}
              ${this.renderRow("Reset demo","Wipe your changes and bring back the sample goals, letters, finances and lists.",r`
                  <button
                    type="button"
                    class="inline-flex items-center px-3 py-1.5 rounded border border-line text-sm text-ink cursor-pointer hover:bg-hover"
                    @click=${()=>this.resetDemo()}
                  >Reset</button>
                `)}
            `}
      </div>
    `}};Qt([h()],_t.prototype,"myLogin",2);Qt([h()],_t.prototype,"myRole",2);Qt([h()],_t.prototype,"myName",2);Qt([h()],_t.prototype,"recordingShortcut",2);Qt([h()],_t.prototype,"shortcutPrompt",2);Qt([h()],_t.prototype,"mics",2);Qt([h()],_t.prototype,"selectedMicId",2);Qt([h()],_t.prototype,"micNote",2);Qt([h()],_t.prototype,"micLoading",2);Qt([Q('select[aria-label="Microphone"]')],_t.prototype,"micSelect",2);_t=Qt([T("settings-general")],_t);var vf=Object.defineProperty,yf=Object.getOwnPropertyDescriptor,dd=(t,e,i,s)=>{for(var n=s>1?void 0:s?yf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&vf(e,i,n),n};let Yo=class extends D{constructor(){super(...arguments),this.groups=[]}connectedCallback(){super.connectedCallback(),Bt.notifications.kinds().then(t=>{this.groups=t.kinds}).catch(()=>{})}async toggle(t,e){this.groups=this.groups.map(i=>i.kind===t?{...i,enabled:e}:i),await Bt.notifications.mute(t,e).catch(()=>{})}render(){return r`
      <div class="max-w-3xl">
        ${this.groups.map(t=>r`
            <div class="set-row flex items-start justify-between gap-6 py-5 border-b border-line">
              <div class="flex-1">
                <div class="font-semibold text-ink">${t.label}</div>
                <div class="text-sm text-muted mt-0.5">${t.description}</div>
              </div>
              <div class="shrink-0 flex items-center">
                <sc-toggle
                  .checked=${t.enabled}
                  @sc-change=${e=>void this.toggle(t.kind,e.detail.checked)}
                ></sc-toggle>
              </div>
            </div>
          `)}
        <p class="text-sm text-muted pt-5">Alerts that something in Mana broke always show.</p>
      </div>
    `}};dd([h()],Yo.prototype,"groups",2);Yo=dd([T("settings-notifications")],Yo);var xf=Object.defineProperty,wf=Object.getOwnPropertyDescriptor,he=(t,e,i,s)=>{for(var n=s>1?void 0:s?wf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&xf(e,i,n),n};const Ts=5,kf=20,$f=63,Sf="The single facts Mana saved about you, newest first, from your agents and from the nightly reflection. Agents save without asking. Open the ⋯ on a row to correct a fact or to have Mana forget it. A corrected fact replaces the old one, and a forgotten one is no longer recalled; its history is kept.",Tf={"claude-code":"Claude Code",codex:"Codex","codex-mcp-client":"Codex",antigravity:"Antigravity",distill:"Nightly reflection",release:"Nightly reflection",cockpit:"Mana chat",settings:"You","mem0-migration":"Imported"},Xn=t=>t.charAt(0).toUpperCase()+t.slice(1);let zt=class extends D{constructor(){super(...arguments),this.facts=null,this.total=0,this.loadingMore=!1,this.menu=null,this.editing=null,this.busy=null,this.forgetting=null,this.failed="",this.aboutOpen=!1,this.closeMenu=()=>{this.menu&&(this.menu=null)},this.onOutside=t=>{this.menu&&!t.composedPath().some(e=>e instanceof HTMLElement&&e.classList.contains("mana-chat-menu"))&&(this.menu=null)},this.onKey=t=>{t.key==="Escape"&&this.menu&&(t.preventDefault(),this.menu=null)}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey,!0),window.addEventListener("scroll",this.closeMenu,!0),this.load(Ts)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("scroll",this.closeMenu,!0)}async load(t){try{const e=[];let i=0;for(;e.length<t;){const s=await fetch(`/api/memory/recent?limit=${Math.min(50,t-e.length)}&offset=${e.length}`);if(!s.ok)break;const n=await s.json();if(i=n.total,e.push(...n.facts),n.facts.length===0||e.length>=i)break}this.facts=e,this.total=i}catch{this.facts||(this.facts=[])}}async showMore(){if(!(this.loadingMore||!this.facts)){this.loadingMore=!0;try{await this.load(this.facts.length+kf)}finally{this.loadingMore=!1}}}openMenu(t,e){if(this.menu?.fact.id===e.id){this.menu=null;return}const i=t.currentTarget.getBoundingClientRect(),s=168,n=84,o=i.bottom+4+n>window.innerHeight?i.top-n-4:i.bottom+4;this.menu={fact:e,top:o,left:Math.max(8,i.right-s)}}async startEdit(t){this.menu=null,this.failed="";let e=t.text;if(t.clipped)try{const s=await fetch(`/api/memory/entries/${t.id}`);if(s.ok)e=(await s.json()).memory.memory;else return void(this.failed="Couldn't open that fact. Try again.")}catch{return void(this.failed="Couldn't open that fact. Try again.")}this.editing={id:t.id,draft:e,original:e},await this.updateComplete;const i=this.querySelector("textarea[data-fact-edit]");i&&(this.fit(i),i.focus(),i.setSelectionRange(i.value.length,i.value.length))}fit(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}async commitEdit(t){const e=this.editing;if(!e||e.id!==t.id)return;this.editing=null;const i=e.draft.trim();if(!(!i||i===e.original.trim())){this.busy=t.id;try{(await fetch(`/api/memory/entries/${t.id}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({text:i,source:"Settings, Memory",authorization:"The owner corrected it in Settings",writerAgent:"settings"})})).ok||(this.failed="Couldn't save that correction. Try again."),await this.load(this.facts?.length??Ts)}catch{this.failed="Couldn't save that correction. Try again."}finally{this.busy=null}}}async forget(){const t=this.forgetting;if(!(!t||this.busy)){this.busy=t.id;try{(await fetch(`/api/memory/entries/${t.id}`,{method:"DELETE",headers:{"content-type":"application/json"},body:JSON.stringify({authorization:"The owner chose Forget in Settings",writerAgent:"settings"})})).ok||(this.failed="Couldn't forget that. Try again."),this.forgetting=null,await this.load(this.facts?.length??Ts)}catch{this.failed="Couldn't forget that. Try again.",this.forgetting=null}finally{this.busy=null}}}meta(t){const e=Tf[t.by]??(t.by&&t.by!=="unknown"?Xn(t.by.replace(/[-_]/g," ")):""),i=t.project?t.projectName??Xn(t.project):t.domain&&t.domain!=="general"&&t.domain!=="work"?Xn(t.domain):"",s=new Date(t.at),n=Number.isNaN(s.getTime())?"":s.toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return[e,i,n].filter(Boolean).join(" · ")}render(){const t=this.facts;return t&&t.length===0?d:r`
      <section class="max-w-2xl space-y-2">
        <div class="flex items-center gap-2">
          <h3 class="text-sm font-semibold">Saved lately</h3>
          <button
            type="button"
            class="text-muted hover:text-ink text-sm leading-none"
            @click=${()=>this.aboutOpen=!0}
            aria-label="About saved lately"
            title="About saved lately"
          >ⓘ</button>
          ${this.failed?r`<span class="text-xs text-[#dc2626]" role="alert">${this.failed}</span>`:d}
        </div>
        ${t?r`
              <ul class="divide-y divide-line border border-line rounded">
                ${t.map(e=>this.renderRow(e))}
                ${t.length<this.total?r`<li>
                      <button
                        type="button"
                        class="w-full text-left px-3 py-2 text-xs text-muted hover:text-ink hover:bg-hover ${this.loadingMore?"opacity-50 pointer-events-none":""}"
                        @click=${()=>void this.showMore()}
                      >${this.loadingMore?"Loading…":"Show more"}</button>
                    </li>`:d}
              </ul>
            `:r`<div class="border border-line rounded" style="height:${Ts*$f+37}px" aria-busy="true"></div>`}
        ${this.menu?r`<div class="mana-chat-menu" role="menu" style="top:${this.menu.top}px;left:${this.menu.left}px">
              <button type="button" role="menuitem" @click=${()=>void this.startEdit(this.menu.fact)}>
                <sc-icon name="lucide-pencil"></sc-icon>Correct
              </button>
              <button type="button" role="menuitem" class="is-danger" @click=${()=>{this.forgetting=this.menu.fact,this.menu=null}}>
                <sc-icon name="lucide-trash-2"></sc-icon>Forget
              </button>
            </div>`:d}
        ${this.forgetting?r`<sc-dialog label="Forget this?" open @sc-hide=${()=>{this.busy||(this.forgetting=null)}}>
              <p class="text-ink leading-relaxed">“${this.forgetting.text}”</p>
              <p class="text-muted leading-relaxed mt-2">Mana stops recalling it. Its history is kept.</p>
              <div slot="footer" class="flex justify-end gap-2">
                <button type="button" class="px-3 py-1.5 rounded-md text-sm border border-line hover:bg-hover" @click=${()=>{this.busy||(this.forgetting=null)}}>Cancel</button>
                <button type="button" class="px-3 py-1.5 rounded-md text-sm text-white bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-60" ?disabled=${this.busy!=null} @click=${()=>void this.forget()}>
                  ${this.busy?"Forgetting…":"Forget"}
                </button>
              </div>
            </sc-dialog>`:d}
        <sc-dialog label="About saved lately" ?open=${this.aboutOpen} @sc-hide=${()=>this.aboutOpen=!1}>
          <p class="text-muted leading-relaxed">${Sf}</p>
        </sc-dialog>
      </section>
    `}renderRow(t){const e=this.editing?.id===t.id;return r`
      <li class="flex items-start gap-2 px-3 py-2 ${this.busy===t.id?"opacity-50":""}">
        <div class="flex-1 min-w-0">
          ${e?r`<textarea
                data-fact-edit
                rows="1"
                class="block w-full resize-none bg-transparent text-ink leading-snug rounded-sm outline outline-1 outline-offset-2 outline-[var(--accent)]"
                .value=${this.editing.draft}
                @input=${i=>{const s=i.target;this.editing={...this.editing,draft:s.value},this.fit(s)}}
                @keydown=${i=>{i.key==="Enter"&&!i.shiftKey?(i.preventDefault(),i.target.blur()):i.key==="Escape"&&(i.preventDefault(),i.stopPropagation(),this.editing=null)}}
                @blur=${()=>void this.commitEdit(t)}
              ></textarea>`:r`<div class="text-ink leading-snug line-clamp-2" title=${t.text}>${t.text}</div>`}
          <div class="text-xs text-muted truncate mt-1">${this.meta(t)}</div>
        </div>
        <button
          type="button"
          class="mana-chat-title-btn -mr-1"
          aria-label="Fact options"
          aria-haspopup="menu"
          aria-expanded=${this.menu?.fact.id===t.id}
          @click=${i=>this.openMenu(i,t)}
        ><sc-icon name="lucide-ellipsis"></sc-icon></button>
      </li>
    `}};he([h()],zt.prototype,"facts",2);he([h()],zt.prototype,"total",2);he([h()],zt.prototype,"loadingMore",2);he([h()],zt.prototype,"menu",2);he([h()],zt.prototype,"editing",2);he([h()],zt.prototype,"busy",2);he([h()],zt.prototype,"forgetting",2);he([h()],zt.prototype,"failed",2);he([h()],zt.prototype,"aboutOpen",2);zt=he([T("settings-memory-recent")],zt);var Cf=Object.defineProperty,Ef=Object.getOwnPropertyDescriptor,ue=(t,e,i,s)=>{for(var n=s>1?void 0:s?Ef(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Cf(e,i,n),n};const Df="This is everything Mana remembers about you. Each night it reads back through the day's conversations and adds what it learned, on its own, and your agents save what they learn while working with you. You don't have to approve anything: correct or forget a fact under Saved lately. Only you can see your own memory.",Mf="Tap any note to read it. The nightly reflection and your agents add to these notes. Nothing is ever deleted.",Pf=[{key:"Profile",label:"Who you are",blurb:"The picture Mana keeps of how you think, what you care about, and what wears on you."},{key:"Patterns",label:"Patterns",blurb:"Behaviors Mana has seen often enough to name, so it can work with you better."},{key:"Decisions",label:"Decisions",blurb:"Things you actually committed to, with the date and what you said."},{key:"Observations",label:"Notable moments",blurb:"Small things worth remembering, kept one file per month."}];let Kt=class extends D{constructor(){super(...arguments),this.status=null,this.files=[],this.running=!1,this.viewing=null,this.editing=!1,this.draft="",this.saving=!1,this.aboutOpen=!1,this.aboutNotesOpen=!1}connectedCallback(){super.connectedCallback(),this.refresh()}async refresh(){try{const[t,e]=await Promise.all([fetch("/api/memory/status").then(i=>i.ok?i.json():null),fetch("/api/memory/files").then(i=>i.ok?i.json():null)]);t&&(this.status=t),e&&(this.files=e.files)}catch{}}async toggle(t){const e=t.target.checked;try{await fetch("/api/memory/toggle",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({enabled:e})})}finally{this.refresh()}}async runNow(){if(!this.running){this.running=!0;try{await fetch("/api/memory/run-now",{method:"POST"});for(let t=0;t<12;t++)await new Promise(e=>setTimeout(e,5e3)),await this.refresh()}finally{this.running=!1}}}async openFile(t){try{const e=await fetch(`/api/memory/files/${encodeURIComponent(t.relPath)}`);if(e.ok){const i=await e.json();this.editing=!1,this.viewing={title:this.prettyName(t),relPath:t.relPath,content:i.content}}}catch{}}startEdit(){this.viewing&&(this.draft=this.viewing.content,this.editing=!0)}closeViewer(){this.viewing=null,this.editing=!1}async saveEdit(){if(!(!this.viewing||this.saving)){this.saving=!0;try{(await fetch(`/api/memory/files/${encodeURIComponent(this.viewing.relPath)}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({content:this.draft})})).ok&&(this.viewing={...this.viewing,content:this.draft},this.editing=!1,await this.refresh())}finally{this.saving=!1}}}formatTs(t){if(!t)return"never";const e=Number(t);return Number.isFinite(e)?new Date(e*1e3).toLocaleString():"never"}statusLine(t){if(!t)return null;if(t.startsWith("error"))return`Last run hit a problem: ${t.replace(/^error:\s*/,"")}`;if(/no work|no messages/.test(t))return"Last run found nothing new to add.";const e=/(\d+)B/.exec(t);return e&&e[1]?`Last run added ${(Number(e[1])/1024).toFixed(1)} KB to your memory.`:"Last run saved successfully."}render(){const t=this.status;if(!t)return r`<p class="text-muted text-xs">Loading…</p>`;const e=this.viewing!=null;return r`
      <div class="space-y-5 text-sm pb-24">
        <section class="max-w-2xl space-y-4">
          <div class="flex items-center gap-2">
            <h2 class="text-base font-semibold">Memory</h2>
            <button
              type="button"
              class="text-muted hover:text-ink text-sm leading-none"
              @click=${()=>this.aboutOpen=!0}
              aria-label="About memory"
              title="About memory"
            >ⓘ</button>
          </div>

          <div class="rounded border border-line p-4 space-y-3">
            <label class="flex items-center gap-3">
              <input
                type="checkbox"
                .checked=${t.enabled}
                @change=${this.toggle}
                class="w-4 h-4"
              />
              <span class="font-medium">Keep my memory up to date each night</span>
            </label>
            <div class="text-xs text-muted space-y-0.5 pl-7">
              <div>Last reflection: ${this.formatTs(t.lastRun)}</div>
              ${this.statusLine(t.lastStatus)?r`<div>${this.statusLine(t.lastStatus)}</div>`:d}
            </div>
            <div class="pl-7">
              <button
                type="button"
                class="px-3 py-1 rounded border border-line text-xs hover:bg-hover ${this.running?"opacity-50 pointer-events-none":""}"
                @click=${this.runNow}
              >
                ${this.running?"Reflecting…":"Reflect now"}
              </button>
              <span class="text-xs text-muted ml-2">Run it now instead of waiting for tonight.</span>
            </div>
          </div>
        </section>

        <settings-memory-recent class="block"></settings-memory-recent>

        <section class="space-y-2">
          <div class="flex items-center gap-2">
            <h3 class="text-sm font-semibold">What Mana remembers</h3>
            <button
              type="button"
              class="text-muted hover:text-ink text-sm leading-none"
              @click=${()=>this.aboutNotesOpen=!0}
              aria-label="About these notes"
              title="About these notes"
            >ⓘ</button>
          </div>
          ${this.files.length===0?r`<p class="text-muted text-xs">No memory yet. Hit "Reflect now" to get started.</p>`:r`
                <div class="lg:grid lg:grid-cols-[minmax(240px,340px)_1fr] lg:gap-4 lg:items-start">
                  <!-- File list (left). On mobile, hidden while a preview is open. -->
                  <div class="${e?"hidden lg:block":"block"} lg:pr-1">
                    ${this.renderGroups()}
                  </div>
                  <!-- Preview (right on desktop, full-height card on mobile). -->
                  <div class="${e?"block":"hidden lg:flex"} lg:flex flex-col border border-line rounded mt-4 lg:mt-0 lg:overflow-hidden h-[calc(100dvh-220px)] lg:sticky lg:top-4 lg:h-[calc(100dvh-160px)]">
                    ${this.renderPreview()}
                  </div>
                </div>
              `}
        </section>

        <sc-dialog
          label="About memory"
          ?open=${this.aboutOpen}
          @sc-hide=${()=>this.aboutOpen=!1}
        >
          <p class="text-muted leading-relaxed">${Df}</p>
        </sc-dialog>

        <sc-dialog
          label="About these notes"
          ?open=${this.aboutNotesOpen}
          @sc-hide=${()=>this.aboutNotesOpen=!1}
        >
          <p class="text-muted leading-relaxed">${Mf}</p>
        </sc-dialog>
      </div>
    `}renderGroups(){return this.files.length===0?r`<p class="text-muted text-xs">No memory yet. Hit "Reflect now" to get started.</p>`:r`
      <div class="space-y-4">
        ${Pf.map(t=>{const e=this.files.filter(i=>i.group===t.key).sort((i,s)=>s.modifiedAt-i.modifiedAt);return e.length===0?d:r`
            <div>
              <div class="text-ink font-medium">${t.label}</div>
              <div class="text-xs text-muted mb-1.5">${t.blurb}</div>
              <ul class="divide-y divide-line border border-line rounded">
                ${e.map(i=>r`
                    <li>
                      <button
                        type="button"
                        class="w-full text-left flex items-center justify-between px-3 py-2 hover:bg-hover ${this.viewing?.relPath===i.relPath?"bg-hover":""}"
                        @click=${()=>this.openFile(i)}
                      >
                        <span class="text-ink">${this.prettyName(i)}</span>
                        <span class="text-xs text-muted shrink-0 ml-3">${this.formatTs(String(i.modifiedAt))}</span>
                      </button>
                    </li>
                  `)}
              </ul>
            </div>
          `})}
      </div>
    `}prettyName(t){const e=/^observations-(\d{4})-(\d{2})\.md$/.exec(t.name);if(e&&e[1]&&e[2])return`${["January","February","March","April","May","June","July","August","September","October","November","December"][Number(e[2])-1]??e[2]} ${e[1]}`;const i=t.name.replace(/\.md$/,"").replace(/[-_]/g," ");return i.charAt(0).toUpperCase()+i.slice(1)}renderPreview(){if(!this.viewing)return r`
        <div class="flex-1 grid place-items-center text-muted text-sm p-6 text-center">
          Select a note to read it.
        </div>
      `;const t=this.editing;return r`
      <header class="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-line shrink-0">
        <span class="text-sm font-semibold text-ink truncate">${this.viewing.title}</span>
        <div class="flex items-center gap-2 shrink-0">
          ${t?d:r`<button
                type="button"
                class="text-xs text-muted hover:text-ink"
                @click=${this.startEdit}
              >Edit</button>`}
          ${t?d:r`<button
                type="button"
                class="lg:hidden text-muted hover:text-ink text-lg leading-none px-1"
                @click=${this.closeViewer}
                aria-label="Close preview"
              >×</button>`}
        </div>
      </header>
      ${t?r`
            <textarea
              class="flex-1 overflow-y-auto px-5 py-4 bg-surface text-ink text-xs font-mono leading-relaxed resize-none outline-none"
              .value=${this.draft}
              @input=${e=>this.draft=e.target.value}
            ></textarea>
            <div class="flex items-center justify-end gap-2 px-4 py-3 border-t border-line shrink-0">
              <button
                type="button"
                class="px-3 py-1 rounded border border-line text-xs hover:bg-hover"
                @click=${()=>this.editing=!1}
              >Cancel</button>
              <button
                type="button"
                class="btn-primary ${this.saving?"opacity-50 pointer-events-none":""}"
                @click=${this.saveEdit}
              >${this.saving?"Saving…":"Save"}</button>
            </div>
          `:r`
            <div class="flex-1 overflow-y-auto px-5 py-4 bg-surface text-ink prose prose-sm max-w-none">
              ${tt(q.parse(this.viewing.content,{async:!1}))}
            </div>
          `}
    `}};ue([h()],Kt.prototype,"status",2);ue([h()],Kt.prototype,"files",2);ue([h()],Kt.prototype,"running",2);ue([h()],Kt.prototype,"viewing",2);ue([h()],Kt.prototype,"editing",2);ue([h()],Kt.prototype,"draft",2);ue([h()],Kt.prototype,"saving",2);ue([h()],Kt.prototype,"aboutOpen",2);ue([h()],Kt.prototype,"aboutNotesOpen",2);Kt=ue([T("settings-memory")],Kt);var Af=Object.defineProperty,If=Object.getOwnPropertyDescriptor,hd=(t,e,i,s)=>{for(var n=s>1?void 0:s?If(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Af(e,i,n),n};const zr=[{id:"general",label:"General"},{id:"notifications",label:"Notifications"},{id:"memory",label:"Memory"}];let Kr="general",Qo=class extends D{constructor(){super(...arguments),this.active=Kr,this.handleKeydown=t=>{t.key!=="Escape"||t.defaultPrevented||document.querySelector("sc-dialog[open], dialog[open], .mana-account-menu, thread-search, [role=menu]")||t.composedPath().some(i=>i instanceof Element&&i.closest?.(".mana-chat-card, input, textarea, select, [contenteditable=true]"))||this.requestClose()}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.handleKeydown,!0),this.tellMana()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleKeydown,!0)}select(t){this.active=t,Kr=t,this.tellMana()}tellMana(){const t=zr.find(e=>e.id===this.active)?.label??"";m.getState().setViewContext({tool:"settings",summary:`Settings · ${t}`})}requestClose(){this.dispatchEvent(new CustomEvent("settings-close",{bubbles:!0,composed:!0}))}renderActive(){return this.active==="general"?r`<settings-general></settings-general>`:this.active==="notifications"?r`<settings-notifications></settings-notifications>`:this.active==="memory"?r`<settings-memory></settings-memory>`:d}render(){return r`
      <div class="set-shell">
        <header class="set-toolbar">
          <div class="set-toolbar-inner">
            <h1 class="set-title">Settings</h1>
            <nav class="set-tabs" aria-label="Settings sections">
              ${zr.map(t=>r`<button type="button" class="set-tab" aria-pressed=${this.active===t.id}
                @click=${()=>this.select(t.id)}>${t.label}</button>`)}
            </nav>
            <!-- A labelled button reads as the way out; a bare × in the corner was easy to miss. -->
            <button type="button" class="set-done" title="Back to where you were (Esc)" @click=${()=>this.requestClose()}>
              Done<kbd>Esc</kbd>
            </button>
          </div>
        </header>
        <div class="set-scroll">
          <div class="set-page">${this.renderActive()}</div>
        </div>
      </div>
    `}};hd([h()],Qo.prototype,"active",2);Qo=hd([T("settings-page")],Qo);var Of=Object.defineProperty,_f=Object.getOwnPropertyDescriptor,En=(t,e,i,s)=>{for(var n=s>1?void 0:s?_f(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Of(e,i,n),n};const Lf=.018,Rf=.01,Nf=600,Bf=250,Ff=300,Wr=16e3;let Ji=class extends D{constructor(){super(...arguments),this.status="idle",this.errorMessage=null,this.speaking=null,this.audioCtx=null,this.mic=null,this.source=null,this.processor=null,this.threadId=null,this.starting=!1,this.ttsSource=null,this.inSpeech=!1,this.speechMs=0,this.silenceMs=0,this.utterance=[],this.preroll=[],this.prerollMs=0,this.srcRate=48e3,this.muted=!1,this.processing=!1,this.onToggle=()=>{this.audioCtx?this.stopTalk():this.startTalk()},this.onBeforeUnload=()=>{this.audioCtx&&this.stopTalk()},this.speakQueue=[],this.pumpPromise=null}connectedCallback(){super.connectedCallback(),document.addEventListener("voice-toggle",this.onToggle),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("voice-toggle",this.onToggle),window.removeEventListener("beforeunload",this.onBeforeUnload),this.audioCtx&&this.stopTalk()}async startTalk(){{this.errorMessage="Voice is off on the website, since there's no model behind this copy. Type to Mana in the chat instead.",this.status="error",this.dispatchTranscript({role:"mentor",text:this.errorMessage});return}}async stopTalk(){const t=this.audioCtx!==null;try{window.speechSynthesis.cancel()}catch{}this.speakQueue=[];try{this.ttsSource?.stop(),this.ttsSource=null}catch{}try{this.processor?.disconnect()}catch{}try{this.source?.disconnect()}catch{}try{await this.audioCtx?.close()}catch{}this.mic?.close(),this.processor=null,this.source=null,this.audioCtx=null,this.mic=null,this.inSpeech=!1,this.speechMs=0,this.silenceMs=0,this.utterance=[],this.preroll=[],this.prerollMs=0,this.muted=!1,this.processing=!1,this.speaking=null,this.status!=="error"&&(this.status="idle"),t&&this.dispatchEvent(new CustomEvent("voice-end",{bubbles:!0,composed:!0}))}onAudio(t){if(this.muted||this.processing)return;const e=t.inputBuffer.getChannelData(0),i=new Float32Array(e),s=i.length/this.srcRate*1e3;let n=0;for(let a=0;a<i.length;a++)n+=i[a]*i[a];const o=Math.sqrt(n/i.length);if(!this.inSpeech){for(this.preroll.push(i),this.prerollMs+=s;this.prerollMs>Ff&&this.preroll.length>1;){const a=this.preroll.shift();this.prerollMs-=a.length/this.srcRate*1e3}o>=Lf&&(this.inSpeech=!0,this.speechMs=0,this.silenceMs=0,this.utterance=[...this.preroll],this.preroll=[],this.prerollMs=0,this.speaking="user");return}if(this.utterance.push(i),this.speechMs+=s,o<Rf?this.silenceMs+=s:this.silenceMs=0,this.silenceMs>=Nf){const a=this.utterance,l=this.speechMs-this.silenceMs;this.inSpeech=!1,this.utterance=[],this.speechMs=0,this.silenceMs=0,l>=Bf&&this.finishUtterance(a)}}async finishUtterance(t){this.processing=!0,this.muted=!0,this.speaking="thinking",this.ackBlip();try{const e=qf(Hf(Uf(t),this.srcRate,Wr),Wr),{text:i}=await Bt.voice.stt(e),s=(i||"").trim();if(!s||/^[\s.,!?-]*$/.test(s))return;this.dispatchTranscript({role:"user",text:s});let n="",o="";const a=m.getState(),l=this.threadId==null?aa(a):void 0;for await(const u of Ac({threadId:this.threadId,message:s,kind:"voice",voice:!0,persona:l,view:a.viewContext??void 0}))if(u.type==="thread")u.threadId!==this.threadId&&(this.threadId=u.threadId);else if(u.type==="text")n+=u.text,o=this.enqueueCompleteSentences(o+u.text);else if(u.type==="ops")this.refreshOps([u.action]);else if(u.type==="error")throw new Error(u.error);for(const u of jf(o))this.enqueueSpeech(u);const c=n.trim();c&&this.dispatchTranscript({role:"mentor",text:c}),await this.drainSpeech()}catch(e){const i=e instanceof Error?e.message:String(e);this.errorMessage=`voice: ${i}`,this.dispatchTranscript({role:"mentor",text:this.errorMessage})}finally{this.processing=!1,this.muted=!1,this.status==="active"&&(this.speaking="user")}}enqueueCompleteSentences(t){const e=t.match(/[^.!?…]+[.!?…]+["')\]]*\s*/g);if(!e)return t;const i=e.join("");let s="";for(const n of e)s+=n,s.trim().length>=20&&(this.enqueueSpeech(s.trim()),s="");return s+t.slice(i.length)}enqueueSpeech(t){t&&(this.speakQueue.push(t),this.pumpPromise||(this.pumpPromise=this.pumpSpeech().finally(()=>{this.pumpPromise=null;const e=this.speakQueue.shift();e&&this.audioCtx&&this.enqueueSpeech(e)})))}async pumpSpeech(){let t=null;for(;this.audioCtx;){if(!t){const n=this.speakQueue.shift();if(n===void 0)break;t={text:n,blob:this.fetchTts(n)}}const e=t,i=await e.blob,s=this.speakQueue.shift();if(t=s!==void 0?{text:s,blob:this.fetchTts(s)}:null,!this.audioCtx)return;i?await this.playWav(i):await this.speakFallback(e.text)}}async drainSpeech(){for(;this.pumpPromise;)await this.pumpPromise}ackBlip(){const t=this.audioCtx;if(t)try{const e=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.setValueAtTime(660,e),i.frequency.setValueAtTime(880,e+.09),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.08,e+.02),s.gain.exponentialRampToValueAtTime(1e-4,e+.18),i.connect(s),s.connect(t.destination),i.start(e),i.stop(e+.2)}catch{}}async fetchTts(t){try{return await Bt.voice.tts(t)}catch{return null}}async playWav(t){const e=this.audioCtx;if(!e)return;const i=await e.decodeAudioData(await t.arrayBuffer());await new Promise(s=>{const n=e.createBufferSource();n.buffer=i,n.connect(e.destination),this.ttsSource=n;let o=!1,a;const l=()=>{o||(o=!0,a&&clearTimeout(a),this.ttsSource===n&&(this.ttsSource=null),s())};n.onended=l,a=setTimeout(l,i.duration*1e3+1500),this.speaking="mentor",n.start()})}speakFallback(t){return new Promise(e=>{let i=!1;const s=()=>{i||(i=!0,e())};try{const n=new SpeechSynthesisUtterance(t);n.lang="en-US",n.onstart=()=>{this.speaking="mentor"},n.onend=s,n.onerror=s,window.speechSynthesis.cancel(),window.speechSynthesis.speak(n),setTimeout(s,Math.min(6e4,1500+t.length*80))}catch{s()}})}refreshOps(t){document.dispatchEvent(new CustomEvent("mana:ops",{detail:t}));const e=t.find(i=>i.week)?.week;document.dispatchEvent(new CustomEvent("ops-event",{detail:{action:"refresh",week:e},bubbles:!0,composed:!0}))}dispatchTranscript(t){this.dispatchEvent(new CustomEvent("voice-transcript",{detail:t,bubbles:!0,composed:!0}))}render(){if(this.status==="idle")return d;const t=this.status==="connecting"?"starting…":this.status==="error"?this.errorMessage??"voice error":this.speaking==="user"?"listening…":this.speaking==="thinking"?"thinking…":this.speaking==="mentor"?"speaking…":"listening…",e=this.status==="error"?"bg-red-500":this.status==="connecting"?"bg-amber-400 animate-pulse":this.speaking==="user"?"bg-emerald-500 animate-pulse":this.speaking==="mentor"?"bg-sky-500 animate-pulse":"bg-accent animate-pulse";return r`
      <div
        class="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-surface/95 px-3 py-1.5 text-xs text-ink shadow-lg ring-1 ring-black/10 backdrop-blur"
        role="status"
        aria-live="polite"
      >
        <span class="inline-block h-2 w-2 rounded-full ${e}"></span>
        <span>${t}</span>
      </div>
    `}};En([h()],Ji.prototype,"status",2);En([h()],Ji.prototype,"errorMessage",2);En([h()],Ji.prototype,"speaking",2);Ji=En([T("voice-controller")],Ji);function jf(t){const e=t.replace(/\s+/g," ").trim();if(!e)return[];const i=e.match(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g)??[e],s=[];let n="";for(const o of i)n+=o,n.trim().length>=20&&(s.push(n.trim()),n="");return n.trim()&&s.push(n.trim()),s}function Uf(t){let e=0;for(const n of t)e+=n.length;const i=new Float32Array(e);let s=0;for(const n of t)i.set(n,s),s+=n.length;return i}function Hf(t,e,i){if(i>=e)return t;const s=e/i,n=Math.floor(t.length/s),o=new Float32Array(n);for(let a=0;a<n;a++){const l=a*s,c=Math.floor(l),u=Math.min(c+1,t.length-1),p=l-c;o[a]=t[c]*(1-p)+t[u]*p}return o}function qf(t,e){const i=new ArrayBuffer(44+t.length*2),s=new DataView(i),n=(a,l)=>{for(let c=0;c<l.length;c++)s.setUint8(a+c,l.charCodeAt(c))};n(0,"RIFF"),s.setUint32(4,36+t.length*2,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),n(36,"data"),s.setUint32(40,t.length*2,!0);let o=44;for(let a=0;a<t.length;a++,o+=2){const l=Math.max(-1,Math.min(1,t[a]));s.setInt16(o,l<0?l*32768:l*32767,!0)}return new Blob([i],{type:"audio/wav"})}class ud{constructor(e,i){this.armedId=null,this.draggingId=null,this.overId=null,this.overPos=null,this.arm=s=>{this.armedId=s,this.host.requestUpdate()},this.disarm=()=>{this.armedId=null,this.host.requestUpdate()},this.isDragging=s=>this.armedId===s||this.draggingId===s,this.onPointerDown=(s,n,o=s.currentTarget)=>{if(!this.hitTest||s.button!==0)return;s.preventDefault(),this.stopPointer?.(),o.focus(),o.setPointerCapture(s.pointerId);const a=s.clientX,l=s.clientY;let c=null;const u=b=>{if(b.pointerId!==s.pointerId||this.draggingId===null&&Math.hypot(b.clientX-a,b.clientY-l)<6)return;this.draggingId=n,this.onMove?.(n,{dx:b.clientX-a,dy:b.clientY-l});const y=this.hitTest(b.clientX,b.clientY),x=y&&(this.axis==="x"?b.clientX<y.rect.left+y.rect.width/2:b.clientY<y.rect.top+y.rect.height/2)?"before":"after";c=y?{index:y.index,pos:x}:null,(this.overId!==(y?.id??null)||this.overPos!==x)&&(this.overId=y?.id??null,this.overPos=x,this.host.requestUpdate())},p=()=>{window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",f),o.hasPointerCapture(s.pointerId)&&o.releasePointerCapture(s.pointerId),this.stopPointer=void 0,this.onMove?.(n,null),this.onDragEnd()},g=b=>{if(b.pointerId!==s.pointerId)return;const y=c,x=this.draggingId!==null;p(),x&&y&&this.onReorder(n,y.index+(y.pos==="after"?1:0))},f=()=>p();this.stopPointer=p,window.addEventListener("pointermove",u),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",f)},this.onDragStart=(s,n)=>{if(this.armedId!==n){s.preventDefault();return}this.draggingId=n,s.dataTransfer&&(s.dataTransfer.setData(this.type,String(n)),s.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.armedId=this.draggingId=this.overId=null,this.overPos=null,this.host.requestUpdate()},this.onDragOver=(s,n,o)=>{if(!s.dataTransfer?.types.includes(this.type))return;s.preventDefault(),s.dataTransfer.dropEffect="move";const a=s.currentTarget.getBoundingClientRect(),l=(this.axis==="x"?s.clientX<a.left+a.width/2:s.clientY<a.top+a.height/2)?"before":"after";(this.overId!==n||this.overPos!==l)&&(this.overId=n,this.overPos=l,this.host.requestUpdate())},this.onDragLeave=()=>{this.overId!==null&&(this.overId=null,this.overPos=null,this.host.requestUpdate())},this.onDrop=(s,n,o)=>{const a=s.dataTransfer?.getData(this.type),l=a?Number(a):NaN,c=this.overPos;if(this.overId=null,this.overPos=null,this.draggingId=null,this.armedId=null,!Number.isFinite(l))return;s.preventDefault();const u=c==="after"?o+1:o;this.onReorder(l,u)},this.dropClass=s=>this.axis==="x"?this.overId!==s?"border-l-2 border-r-2 border-transparent":this.overPos==="before"?"border-l-2 border-l-accent border-r-2 border-r-transparent":"border-r-2 border-r-accent border-l-2 border-l-transparent":this.overId!==s?"border-t-2 border-b-2 border-transparent":this.overPos==="before"?"border-t-2 border-t-accent border-b-2 border-b-transparent":"border-b-2 border-b-accent border-t-2 border-t-transparent",this.host=e,this.type=i.type,this.axis=i.axis??"y",this.onReorder=i.onReorder,this.hitTest=i.hitTest,this.onMove=i.onMove,e.addController(this)}hostDisconnected(){this.stopPointer?.(),this.armedId=this.draggingId=this.overId=null,this.overPos=null}get active(){return this.draggingId!==null}}var zf=Object.defineProperty,Kf=Object.getOwnPropertyDescriptor,pt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Kf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&zf(e,i,n),n};const Wf=["🍎","🍌","🍓","🍇","🍊","🍅","🥕","🥦","🥬","🧅","🥔","🌽","🥑","🍞","🥐","🍚","🍝","🥚","🥛","🧀","🧈","🍗","🥩","🥓","🐟","🦐","🥜","🍯","🧂","🫒","🥫","🍪","🍫","🍬","🍿","🍕","☕","🍵","🧃","🥤","🍺","🍷","🧻","🧼","🧴","💊","🍼","🛒"],Cs="rounded-xl border border-line bg-surface p-2 sm:p-3",Gr=10;let V=class extends D{constructor(){super(...arguments),this.items=[],this.loading=!0,this.adding=!1,this.error="",this.boughtExpanded=!1,this.pantryExpanded=!1,this.editingId=null,this.editingExpiryId=null,this.emojiPickerFor=null,this.draftActive=!1,this.draftValue="",this.sortMode=localStorage.getItem("cockpit.grocery_sort")==="type"?"type":localStorage.getItem("cockpit.grocery_sort")==="manual"?"manual":"az",this.pantrySort=this.loadPantrySort(),this.settingsOpen=!1,this.expiryEnabled=localStorage.getItem("cockpit.grocery_expiry")==="1",this.list=localStorage.getItem("cockpit.shopping_tab")==="buy"?"buy":"grocery",this.poll=null,this.phoneLayout=typeof matchMedia=="function"?matchMedia("(max-width: 1023px)"):null,this.onPhoneLayoutChange=()=>this.requestUpdate(),this.drag=new ud(this,{type:"text/x-grocery-id",onReorder:(t,e)=>this.reorder(t,e)}),this._closeMenus=()=>{this.emojiPickerFor!==null&&(this.emojiPickerFor=null),this.settingsOpen&&(this.settingsOpen=!1)},this.onShoppingChanged=t=>{const e=t.detail;if(!e||e.list!=="grocery"&&e.list!=="buy"||this.adding&&this.list!==e.list)return;e.ack?.();const i=this.list!==e.list;if(i&&this.setList(e.list),e.sort==="az"||e.sort==="type"||e.sort==="manual"){this.sortMode=e.sort;try{localStorage.setItem("cockpit.grocery_sort",e.sort)}catch{}}if(typeof e.expiry=="boolean"){this.expiryEnabled=e.expiry;try{localStorage.setItem("cockpit.grocery_expiry",e.expiry?"1":"0")}catch{}}typeof e.bought=="boolean"&&(this.boughtExpanded=e.bought),!i&&this.editingId===null&&this.editingExpiryId===null&&!this.adding&&this.refresh()}}setList(t){if(!(this.list===t||this.adding)){this.list=t,this.draftActive=!1,this.draftValue="",this.error="",this.boughtExpanded=!1,this.pantryExpanded=!1,this.items=[],this.loading=!0;try{localStorage.setItem("cockpit.shopping_tab",t)}catch{}this.refresh()}}toggleSort(){this.sortMode=this.sortMode==="az"?"type":"az";try{localStorage.setItem("cockpit.grocery_sort",this.sortMode)}catch{}}loadPantrySort(){const t=localStorage.getItem("cockpit.pantry_sort");return t==="az"||t==="type"||t==="manual"?t:null}setPantrySort(t){this.pantrySort=t;try{localStorage.setItem("cockpit.pantry_sort",t)}catch{}}toggleExpiry(){this.expiryEnabled=!this.expiryEnabled;try{localStorage.setItem("cockpit.grocery_expiry",this.expiryEnabled?"1":"0")}catch{}}inferCategory(t){const e=t.toLowerCase(),i=(...s)=>s.some(n=>e.includes(n));return i("beef","chicken","lamb","mutton","pork","fish","prawn","shrimp","meat","turkey","duck","salmon","tuna","crab","squid","sardine")?"Meat & Fish":i("milk","yogurt","yoghurt","cheese","butter","cream","egg")?"Dairy & Eggs":i("rice","pasta","flour","bread","oat","cereal","noodle","coconut milk","gula","basmati","soy sauce","fish sauce","stock","broth","lentil","bean","chickpea","tamarind paste","tomato paste","tomato sauce")?"Pantry":i("cardamom","cinnamon","cumin","turmeric","clove","nutmeg","bay leaf","bay leave","star anise","paprika","masala","saffron","garam","chili","chilli","coriander powder","fennel","mustard seed")?"Spices":i("oil","sugar","salt","sauce","paste","vinegar")?"Pantry":i("cucumber","lime","lemon","cabbage","eggplant","aubergine","okra","ocra","mango","pandan","lemongrass","tom yam","coriander","garlic","onion","ginger","tomato","domates","patates","potato","carrot","spinach","lettuce","kale","broccoli","celery","mushroom","pear","apple","banana","orange","grape","berry","avocado","capsicum","chive","biber","pepper","herb","leaf","leaves","tamarind")?"Produce":"Other"}gearIcon(){return r`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>`}renderSettings(){return r`<div
      class="absolute right-0 top-full mt-1 z-30 w-56 p-2 rounded-lg border border-line bg-surface shadow-lg"
      @click=${t=>t.stopPropagation()}
    >
      <div class="flex items-center justify-between gap-3 px-1.5 py-1 text-xs text-ink">
        <span>Expiry dates</span>
        <button
          type="button"
          role="switch"
          aria-label="Expiry dates"
          aria-checked=${this.expiryEnabled}
          class="relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${this.expiryEnabled?"bg-accent":"bg-line"}"
          @click=${this.toggleExpiry}
        >
          <span class="inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${this.expiryEnabled?"translate-x-3.5":"translate-x-0.5"}"></span>
        </button>
      </div>
      <p class="px-1.5 pt-0.5 text-[10px] text-muted/70 leading-snug">Show freshness pills on pantry items.</p>
    </div>`}connectedCallback(){super.connectedCallback(),this.refresh(),document.addEventListener("click",this._closeMenus),window.addEventListener("mana:shopping-changed",this.onShoppingChanged),this.phoneLayout?.addEventListener("change",this.onPhoneLayoutChange),this.poll=setInterval(()=>{this.editingId===null&&this.editingExpiryId===null&&this.emojiPickerFor===null&&!this.draftActive&&!this.drag.active&&this.refresh()},4e3)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._closeMenus),window.removeEventListener("mana:shopping-changed",this.onShoppingChanged),this.phoneLayout?.removeEventListener("change",this.onPhoneLayoutChange),this.poll&&clearInterval(this.poll)}async refresh(){const t=this.list;try{const e=await fetch(`/api/grocery?list=${t}`);if(!e.ok)throw new Error;const i=await e.json();if(this.list!==t)return;this.items=i.items}catch{this.list===t&&this.loading&&(this.error="Couldn't load your items. Please reopen this tab to try again.")}this.list===t&&(this.loading=!1)}itemText(t){return[t.quantity?.trim(),t.name].filter(Boolean).join(" ")}openDraft(){this.draftActive=!0,this.error="",this.updateComplete.then(()=>this.focusDraft())}cancelDraft(){this.adding||(this.draftActive=!1,this.draftValue="",this.error="")}async setStatus(t,e){await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({status:e})}),await this.refresh()}async rename(t,e){if(this.editingId!==t.id)return!1;this.editingId=null;const i=e.trim();if(!i||i===this.itemText(t))return!0;try{if(!(await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({name:i,quantity:null})})).ok)throw new Error;return this.error="",await this.refresh(),!0}catch{return this.error="Couldn't update this item. Please try again.",!1}}async commitName(t,e,i){await this.rename(t,e)&&i&&this.openDraft()}focusDraft(){this.renderRoot?.querySelector(".grocery-draft")?.focus()}async commitDraft(t){if(!this.draftActive||this.adding)return;const e=this.draftValue.trim();if(!e){this.cancelDraft();return}this.adding=!0,this.error="";try{if(!(await fetch("/api/grocery",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:e,list:this.list})})).ok)throw new Error;this.draftValue="",await this.refresh(),this.draftActive=t,t&&this.updateComplete.then(()=>this.focusDraft())}catch{this.error="Couldn't add this item. Your text is still here. Try again."}finally{this.adding=!1}}async reorder(t,e){const i=this.list==="grocery"&&this.items.find(n=>n.id===t)?.status==="pantry";if(!(await fetch(`/api/grocery/${t}/reorder`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({targetIndex:e})})).ok){this.error="Could not save the item order. Please try again.";return}if(i)this.setPantrySort("manual");else{this.sortMode="manual";try{localStorage.setItem("cockpit.grocery_sort","manual")}catch{}}await this.refresh()}iconUrl(t){if(!/\p{Extended_Pictographic}/u.test(t))return null;const i=[.../‍/.test(t)?t:t.replace(/️/g,"")].map(s=>s.codePointAt(0).toString(16)).join("-");return i?`/twemoji/${i}.svg`:null}renderIcon(t){const e=t.emoji,i=e?this.iconUrl(e):null,s=i?r`<img src=${i} alt="" class="w-[18px] h-[18px] select-none" draggable="false" />`:e?r`<span class="text-[15px] leading-none">${e}</span>`:r`<span class="text-muted/40 text-[13px] leading-none">🛒</span>`;return r`<button
      type="button"
      class="shrink-0 inline-flex items-center justify-center w-[18px] h-[18px]"
      title="Change icon"
      @dblclick=${n=>{n.stopPropagation(),this.emojiPickerFor=this.emojiPickerFor===t.id?null:t.id}}
    >${s}</button>`}async pickEmoji(t,e){this.emojiPickerFor=null,await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({emoji:e||null})}),await this.refresh()}renderEmojiPalette(t){return r`<div
      class="absolute left-0 top-full mt-1 z-30 w-56 p-1.5 rounded-lg border border-line bg-surface shadow-lg flex flex-wrap gap-0.5"
      @click=${e=>e.stopPropagation()}
    >
      ${Wf.map(e=>r`<button type="button" class="w-7 h-7 rounded hover:bg-hover flex items-center justify-center text-base leading-none"
          @click=${()=>void this.pickEmoji(t,e)}>${e}</button>`)}
      <button type="button" class="px-2 text-[11px] text-muted hover:text-ink self-center" @click=${()=>void this.pickEmoji(t,"")}>none</button>
    </div>`}async removeItem(t){await fetch(`/api/grocery/${t.id}`,{method:"DELETE"}),await this.refresh()}async setExpiryDays(t,e){this.editingExpiryId=null;const i=Math.round(Number(e));if(!Number.isFinite(i))return;const s=t.bought_at?Math.floor(Date.now()/1e3-t.bought_at)/86400:0,n=Math.max(0,Math.round(s)+i);await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({shelf_life_days:n})}),await this.refresh()}fmtDuration(t){const e=Math.abs(t);return e<30?`${t}d`:e<365?`${Math.round(t/30)}m`:`${Math.round(t/365)}y`}hourglass(){return r`<svg class="hidden" width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 2h12a1 1 0 0 1 0 2h-1v2.5a5 5 0 0 1-1.9 3.92L13 12l2.1 1.58A5 5 0 0 1 17 17.5V20h1a1 1 0 1 1 0 2H6a1 1 0 1 1 0-2h1v-2.5a5 5 0 0 1 1.9-3.92L11 12 8.9 10.42A5 5 0 0 1 7 6.5V4H6a1 1 0 0 1 0-2z" />
    </svg>`}expiryInput(t,e){return r`<span class="shrink-0 inline-flex items-center gap-1 text-[10px] text-ink">
      ${this.hourglass()}
      <input
        type="number"
        class="w-10 bg-transparent border-b border-line text-[11px] outline-none text-right"
        .value=${e!=null?String(e):""}
        autofocus
        @keydown=${i=>{i.key==="Enter"?(i.preventDefault(),this.setExpiryDays(t,i.target.value)):i.key==="Escape"&&(this.editingExpiryId=null)}}
        @blur=${i=>void this.setExpiryDays(t,i.target.value)}
      />d
    </span>`}renderExpiry(t){if(this.list==="buy"||!this.expiryEnabled||t.status!=="pantry"||!t.bought_at)return d;if(this.editingExpiryId===t.id){const s=t.shelf_life_days!=null?Math.floor((t.bought_at+t.shelf_life_days*86400-Date.now()/1e3)/86400):null;return this.expiryInput(t,s)}if(t.shelf_life_days==null)return d;const e=Math.floor((t.bought_at+t.shelf_life_days*86400-Date.now()/1e3)/86400);if(e>3)return d;const i=e<0?"text-red-600 bg-red-500/10":"text-amber-600 bg-amber-500/10";return r`<button
      type="button"
      class="ml-auto shrink-0 inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full leading-none ${i}"
      title="Expiry — click to edit"
      @click=${()=>{this.editingExpiryId=t.id}}
    >${this.hourglass()}${this.fmtDuration(e)}</button>`}renderCheck(t){const e=t.status==="pantry",i=e?"shopping":"pantry";return r`
      <button
        type="button"
        class="shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${e?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
        style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
        aria-label=${e?"Move back to shopping":"Mark bought"}
        title=${e?"Bought — click to move back":"Mark bought"}
        @click=${()=>void this.setStatus(t,i)}
      >
        ${e?r`<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 8.5 L6.5 12 L13 4.5" />
            </svg>`:d}
      </button>
    `}renderItem(t,e,i=!1,s=!0){const n=this.editingId===t.id;return r`
      <li
        data-row-key=${`grocery:${t.id}`}
        draggable=${this.drag.isDragging(t.id)?"true":"false"}
        @dragstart=${o=>this.drag.onDragStart(o,t.id)}
        @dragend=${this.drag.onDragEnd}
        @dragover=${s?o=>this.drag.onDragOver(o,t.id,e):d}
        @dragleave=${this.drag.onDragLeave}
        @drop=${s?o=>this.drag.onDrop(o,t.id,e):d}
        class="group relative flex min-h-11 items-center gap-2 px-3 rounded-md hover:bg-hover focus-within:bg-hover ${this.drag.dropClass(t.id)}"
      >
        ${s?r`<span
          class="hidden lg:inline-flex shrink-0 cursor-grab text-muted opacity-0 group-hover:opacity-60 group-focus-within:opacity-60 hover:!opacity-100 select-none leading-none"
          style="font-size:14px;letter-spacing:-1px;"
          title="Drag to reorder"
          @mousedown=${()=>this.drag.arm(t.id)}
          @mouseup=${this.drag.disarm}
        >⠿</span>`:d}
        ${this.renderCheck(t)}
        <span class="relative shrink-0">
          ${this.renderIcon(t)}
          ${this.emojiPickerFor===t.id?this.renderEmojiPalette(t):d}
        </span>
        <!-- Content carries the divider, so the line is inset (starts after the
             checkbox) — iOS-list style. Subtle on both mobile and desktop. -->
        <div class="flex-1 min-w-0 flex items-center gap-2 py-2.5 border-b border-line/30">
          ${n?r`<input
                class="flex-1 min-w-0 bg-transparent text-base text-ink outline-none border-b border-accent"
                aria-label="Item"
                .value=${this.itemText(t)}
                autofocus
                @keydown=${o=>{o.key==="Enter"?(o.preventDefault(),this.commitName(t,o.target.value,i)):o.key==="Escape"&&(this.editingId=null)}}
                @blur=${o=>void this.rename(t,o.target.value)}
              />`:r`<span class="flex-1 min-w-0 text-[17px] text-ink cursor-text break-words" role="button" tabindex="0" aria-label=${`Edit ${this.itemText(t)}`}
                @click=${()=>this.editItem(t)}
                @keydown=${o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),this.editItem(t))}}>${this.itemText(t)}</span>`}
          ${this.renderExpiry(t)}
        </div>
        <button
          type="button"
          class="shrink-0 grid place-items-center w-7 h-8 rounded text-muted opacity-50 lg:opacity-0 lg:group-hover:opacity-70 group-focus-within:opacity-70 focus-visible:opacity-100 hover:bg-hover hover:!opacity-100 text-base"
          aria-label=${`Remove ${this.itemText(t)}`}
          title="Consumed — remove"
          @click=${()=>void this.removeItem(t)}
        >×</button>
      </li>
    `}editItem(t){this.editingId=t.id,this.updateComplete.then(()=>this.querySelector(`[data-row-key="grocery:${t.id}"] input`)?.focus())}renderDraftRow(){return r`
      <li class="flex min-h-11 items-center gap-2 px-3 rounded-md bg-accent/5">
        <span class="hidden lg:inline-flex shrink-0 w-[14px]"></span>
        <span class="shrink-0 rounded-full border border-accent/40 w-4 h-4" aria-hidden="true"></span>
        <span class="shrink-0 w-[18px] h-[18px]" aria-hidden="true"></span>
          <input
            class="grocery-draft flex-1 min-w-0 py-2.5 bg-transparent text-base text-ink outline-none placeholder:text-muted"
            aria-label="New item"
            placeholder=${this.list==="grocery"?"e.g. 4 apples":"New item"}
            .value=${this.draftValue}
            ?readonly=${this.adding}
            @input=${t=>{this.draftValue=t.target.value}}
            @keydown=${t=>{t.isComposing||(t.key==="Enter"?(t.preventDefault(),this.commitDraft(!0)):t.key==="Escape"&&(t.preventDefault(),this.cancelDraft()))}}
            @blur=${()=>void this.commitDraft(!1)}
          />
        <button type="button" aria-label="Add item to list" class="grid place-items-center w-8 h-8 shrink-0 rounded-md text-accent hover:bg-accent/10 disabled:opacity-40"
          ?disabled=${this.adding||!this.draftValue.trim()}
          @mousedown=${t=>t.preventDefault()}
          @click=${()=>void this.commitDraft(!1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
        </button>
        <button type="button" aria-label="Cancel new item" class="w-8 h-8 shrink-0 rounded-md text-muted hover:text-ink hover:bg-hover"
          ?disabled=${this.adding}
          @mousedown=${t=>t.preventDefault()}
          @click=${this.cancelDraft}>×</button>
      </li>
    `}renderSection(t,e,i,s=!1){const n=s&&!this.phoneLayout?.matches,o=n&&this.draftActive;return r`
      <section class=${Cs}>
        ${this.renderSectionHeader(t,e.length,n,d)}
        ${e.length===0&&!o?r`<p class="px-3 py-4 text-sm text-muted">${i}</p>`:r`<ul class="pb-2">
              ${o?this.renderDraftRow():d}
              ${e.map((a,l)=>this.renderItem(a,l,s&&l===e.length-1))}
            </ul>`}
      </section>
    `}groupByType(t){const e=new Map;for(const s of t){const n=s.category||this.inferCategory(s.name);e.has(n)||e.set(n,[]),e.get(n).push(s)}for(const s of e.values())s.sort((n,o)=>n.name.localeCompare(o.name));return V.CATEGORY_ORDER.filter(s=>e.has(s)).concat([...e.keys()].filter(s=>!V.CATEGORY_ORDER.includes(s))).map(s=>({category:s,items:e.get(s)}))}renderSectionGrouped(t,e,i,s=!1){const n=this.groupByType(e),o=s&&!this.phoneLayout?.matches,a=o&&this.draftActive;return r`
      <section class=${Cs}>
        ${this.renderSectionHeader(t,e.length,o,d)}
        ${e.length===0&&!a?r`<p class="px-3 py-4 text-sm text-muted">${i}</p>`:r`<div class="pb-2">
              ${n.length===0&&a?r`<ul>${this.renderDraftRow()}</ul>`:d}
              ${n.map(({category:l,items:c},u)=>r`<div>
                <div class="px-3 pt-4 pb-1 text-sm font-medium text-muted select-none">${l}</div>
                <ul>
                  ${u===0&&a?this.renderDraftRow():d}
                  ${c.map((p,g)=>this.renderItem(p,g,!1,s))}
                </ul>
              </div>`)}
            </div>`}
      </section>
    `}renderPantry(t,e,i){if(!t.length)return d;const s=this.pantryExpanded?t.length:Gr;let n=s;const o=e?this.groupByType(t).map(({category:a,items:l})=>{const c=l.slice(0,n);return n-=c.length,c.length?r`<div>
        <div class="px-3 pt-4 pb-1 text-sm font-medium text-muted select-none">${a}</div>
        <ul>${c.map((u,p)=>this.renderItem(u,p,!1,!1))}</ul>
      </div>`:d}):r`<ul>${t.slice(0,s).map((a,l)=>this.renderItem(a,l))}</ul>`;return r`<section class=${Cs}>
      ${this.renderSectionHeader("Pantry",t.length,!1,i)}
      <div id="shopping-pantry-items" class="pb-2">${o}</div>
      ${t.length>Gr?r`<button type="button"
        class="min-h-11 px-3 rounded-md text-sm font-medium text-accent hover:bg-accent/10"
        aria-expanded=${this.pantryExpanded} aria-controls="shopping-pantry-items"
        @click=${()=>{this.pantryExpanded=!this.pantryExpanded}}>${this.pantryExpanded?"Show less":"Show more"}</button>`:d}
    </section>`}renderAddRow(){return r`<button type="button" class="flex w-full min-h-11 items-center gap-2 px-3 rounded-md text-sm font-medium text-accent hover:bg-accent/10 disabled:opacity-50"
      ?disabled=${this.adding} @click=${this.openDraft}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      Add item
    </button>`}renderSectionHeader(t,e,i,s){return r`<div class="flex items-center justify-between gap-3 px-3 pt-1 pb-2">
      <h3 class="text-base font-medium text-ink">${t} ${e?r`<span class="ml-1.5 text-xs font-normal text-muted tabular-nums">${e}</span>`:d}</h3>
      ${i?r`<button type="button" class="inline-flex items-center gap-1.5 h-8 px-2 rounded-md text-xs font-medium text-accent hover:bg-accent/10 disabled:opacity-50"
        ?disabled=${this.adding} @mousedown=${n=>{this.draftActive&&n.preventDefault()}} @click=${this.openDraft}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        Add item
      </button>`:s}
    </div>`}renderBought(t){return t.length?r`<section class=${Cs}>
      <button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-sm text-ink rounded-md hover:bg-hover"
        aria-expanded=${this.boughtExpanded} aria-controls="shopping-bought-items"
        @click=${()=>{this.boughtExpanded=!this.boughtExpanded}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d=${this.boughtExpanded?"m6 9 6 6 6-6":"m9 6 6 6-6 6"} /></svg>
        <span>Bought</span><span class="text-xs text-muted tabular-nums">${t.length}</span>
      </button>
      <ul id="shopping-bought-items" ?hidden=${!this.boughtExpanded} class="pt-1 pb-2">${this.boughtExpanded?t.map((e,i)=>this.renderItem(e,i)):d}</ul>
    </section>`:d}render(){const t=(p,g=this.sortMode)=>g==="az"?[...p].sort((f,b)=>f.name.localeCompare(b.name)):p,e=t(this.items.filter(p=>p.status==="shopping")),i=this.list==="grocery"?this.pantrySort??this.sortMode:this.sortMode,s=t(this.items.filter(p=>p.status==="pantry"),i),n=this.sortMode==="type"&&this.list==="grocery",o=this.list==="buy"?"To buy":"Shopping",a=this.phoneLayout?.matches&&!this.loading,l=this.error?r`<p role="alert" class="px-3 py-2 text-sm text-red-600">${this.error}</p>`:d,c=this.list==="buy"?"Add something you want to get.":"Your shopping list is clear.",u=r`<button type="button"
      class="h-8 px-2 rounded-md text-xs font-medium text-muted hover:bg-hover hover:text-ink aria-pressed:bg-active aria-pressed:text-ink"
      aria-label="Sort Pantry by type" aria-pressed=${i==="type"}
      @click=${()=>this.setPantrySort(i==="type"?"az":"type")}
    >By type</button>`;return r`
      <div class="flex flex-col h-full min-h-0">
        <header class="w-full max-w-[35rem] lg:max-w-none mx-auto px-4 lg:px-7 pt-2 shrink-0 flex flex-wrap items-center justify-between gap-x-3">
          <div class="flex items-center gap-5" role="tablist" aria-label="Shopping lists">
            ${["grocery","buy"].map(p=>r`<button
              type="button"
              role="tab"
              aria-selected=${this.list===p}
              class="px-0.5 py-3 border-b-2 text-sm transition-colors ${this.list===p?"text-ink font-semibold border-ink":"text-muted border-transparent hover:text-ink"}"
              @click=${()=>this.setList(p)}
            ><span class="tab-label" data-label=${p==="grocery"?"Grocery":"To buy"}>${p==="grocery"?"Grocery":"To buy"}</span></button>`)}
          </div>
          <div class="flex items-center gap-1">
            <button type="button"
              class="grid place-items-center min-w-8 h-8 px-2 rounded-md text-ink bg-hover transition-colors text-xs font-medium leading-none"
              aria-label="Toggle sort between A to Z and by type" @click=${this.toggleSort}
            >${this.sortMode==="type"?"Type":this.sortMode==="manual"?"Custom":"A–Z"}</button>
            ${this.list==="grocery"?r`<div class="relative">
                  <button type="button"
                    class="grid place-items-center w-8 h-8 rounded-md ${this.settingsOpen?"text-ink bg-hover":"text-muted hover:text-ink hover:bg-hover"} transition-colors"
                    aria-label="Grocery settings"
                    @click=${p=>{p.stopPropagation(),this.settingsOpen=!this.settingsOpen}}
                  >${this.gearIcon()}</button>
                  ${this.settingsOpen?this.renderSettings():d}
                </div>`:d}
          </div>
        </header>

        <div class="flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 lg:px-7 lg:pb-24" style="scrollbar-gutter:stable" aria-busy=${this.loading}>
          <div class="w-full max-w-[35rem] lg:max-w-none mx-auto space-y-4">
          ${a&&this.draftActive?d:l}
          ${this.loading?r`<div class="h-24 rounded-lg bg-surface animate-pulse motion-reduce:animate-none" aria-label="Loading items"></div>`:r`
            ${this.list==="grocery"?this.renderPantry(s,i==="type",u):d}
            ${n?this.renderSectionGrouped(o,e,c,!0):this.renderSection(o,e,c,!0)}
            ${this.list==="buy"?this.renderBought(s):d}
          `}
          </div>
        </div>
        ${a?r`<footer class="w-full max-w-[35rem] mx-auto shrink-0 bg-surface px-3 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4">
          ${this.draftActive?r`${l}<ul>${this.renderDraftRow()}</ul>`:this.renderAddRow()}
        </footer>`:d}
      </div>
    `}};V.CATEGORY_ORDER=["Produce","Meat & Fish","Dairy & Eggs","Spices","Pantry","Other"];pt([h()],V.prototype,"items",2);pt([h()],V.prototype,"loading",2);pt([h()],V.prototype,"adding",2);pt([h()],V.prototype,"error",2);pt([h()],V.prototype,"boughtExpanded",2);pt([h()],V.prototype,"pantryExpanded",2);pt([h()],V.prototype,"editingId",2);pt([h()],V.prototype,"editingExpiryId",2);pt([h()],V.prototype,"emojiPickerFor",2);pt([h()],V.prototype,"draftActive",2);pt([h()],V.prototype,"draftValue",2);pt([h()],V.prototype,"sortMode",2);pt([h()],V.prototype,"pantrySort",2);pt([h()],V.prototype,"settingsOpen",2);pt([h()],V.prototype,"expiryEnabled",2);pt([h()],V.prototype,"list",2);V=pt([T("grocery-section")],V);const Vr=t=>String(t).padStart(2,"0"),Gf=()=>{const t=new Date;return`${t.getFullYear()}-${Vr(t.getMonth()+1)}-${Vr(t.getDate())}`};function pd(t){if(!t)return null;const e=Math.round((Date.parse(Gf())-Date.parse(t))/864e5);return Number.isFinite(e)?Math.max(0,e):null}function Xo(t,e){const i=pd(t);return i===null||i>e}function md(t){const e=pd(t);return e===null?"on an unknown date":e===0?"today":e===1?"yesterday":`${e} days ago`}var Vf=Object.defineProperty,Yf=Object.getOwnPropertyDescriptor,qe=(t,e,i,s)=>{for(var n=s>1?void 0:s?Yf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Vf(e,i,n),n};const Yr=["idea","paused","shipped","archived"],Qf={idea:"Idea",paused:"Paused",shipped:"Shipped",archived:"Archived"},Qr=r`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>`;let $e=class extends D{constructor(){super(...arguments),this.data=null,this.failed=!1,this.otherOpen=!1,this.noBlockOpen=!1,this.search="",this.searchOpen=!1,this.sort="updated",this.loadVersion=0}connectedCallback(){super.connectedCallback(),this.reload()}get staleDays(){return this.data?.staleDays??14}async reload(t=!1){const e=++this.loadVersion;try{const i=await fetch("/api/projects",t?{cache:"no-cache"}:void 0);if(!i.ok)throw new Error(String(i.status));const s=await i.json();if(e!==this.loadVersion)return;this.data=s,this.failed=!1}catch{e===this.loadVersion&&(this.failed=!this.data)}}open(t){this.dispatchEvent(new CustomEvent("open-project",{detail:t,bubbles:!0,composed:!0}))}fits(t){const e=this.search.trim().toLowerCase();return e?[t.name,t.purpose,t.state?.goal].some(i=>(i??"").toLowerCase().includes(e)):!0}groups(){const t=this.data?.staleDays??14,e=(this.data?.projects??[]).filter(c=>this.fits(c)),i=c=>c.state?.blockers.length??0,s=e.filter(c=>c.state&&c.status!=="archived").sort((c,u)=>{const p=this.sort==="blockers"?i(u)-i(c):0,g=(u.state?.updated??"").localeCompare(c.state?.updated??"");return p||g||u.unread-c.unread||c.name.localeCompare(u.name)}),n=e.filter(c=>!c.state&&c.status==="active").sort((c,u)=>u.unread-c.unread||c.name.localeCompare(u.name,void 0,{sensitivity:"base"})),o=e.filter(c=>!s.includes(c)&&!n.includes(c)).sort((c,u)=>Yr.indexOf(c.status??"")-Yr.indexOf(u.status??"")||c.name.localeCompare(u.name,void 0,{sensitivity:"base"})),a=s.filter(c=>i(c)>0).length,l=s.filter(c=>!i(c)&&Xo(c.state?.updated??null,t)).length;return{withBlock:s,noBlock:n,other:o,staleDays:t,blocked:a,stale:l}}logo(t,e){return t.icon?r`<img src=${t.icon} alt="" loading="lazy" class="${e} rounded-md object-contain bg-surface border border-line shrink-0" />`:r`<span class="${e} rounded-md grid place-items-center bg-ink/10 text-ink text-sm font-semibold shrink-0">${t.name.charAt(0).toUpperCase()}</span>`}unreadPill(t){return t.unread?r`<span class="shrink-0 px-1.5 py-0.5 rounded-full bg-accent/10 text-accent text-[11px] font-medium tabular-nums"
      title="${t.unread} unread handoff${t.unread===1?"":"s"}: its next agent session picks ${t.unread===1?"it":"them"} up">${t.unread} unread</span>`:d}statusTag(t){const e=t.status?Qf[t.status]:null;return e?r`<span class="shrink-0 px-1.5 rounded border border-line text-[10px] text-muted">${e}</span>`:d}renderCard(t,e){const i=t.state,s=Xo(i.updated,e),n=i.blockers.length;return r`
      <li data-row-key=${t.id!=null?`office:${t.id}`:t.key}>
        <button type="button" class="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-hover transition-colors" @click=${()=>this.open(t)}>
          ${this.logo(t,"w-7 h-7")}
          <span class="flex-1 min-w-0">
            <span class="flex items-center gap-1.5">
              <span class="text-sm font-medium text-ink truncate">${t.name}</span>
              ${this.statusTag(t)}
            </span>
            ${i.goal?r`<span class="block text-xs text-muted truncate">${i.goal}</span>`:d}
          </span>
          ${this.unreadPill(t)}
          ${n?r`<span class="shrink-0 text-xs font-medium text-red-500 tabular-nums" title=${i.blockers.map(o=>o.text).join(`
`)}>${n} blocked</span>`:d}
          <span class="shrink-0 w-24 text-right text-[11px] ${s?"text-warn":"text-muted"}"
            title=${s?"Out of date: check before relying on it":i.by?`Updated by ${i.by}`:""}>${md(i.updated)}</span>
        </button>
      </li>`}renderRow(t,e=!1){return r`
      <li data-row-key=${t.id!=null?`office:${t.id}`:t.key}>
        <button type="button" class="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-left hover:bg-hover" @click=${()=>this.open(t)}>
          ${this.logo(t,"w-7 h-7")}
          <span class="flex-1 min-w-0">
            <span class="flex items-center gap-1.5">
              <span class="text-sm text-ink truncate">${t.name}</span>
              ${e?this.statusTag(t):d}
            </span>
            ${t.purpose?r`<span class="block text-[11px] text-muted truncate">${t.purpose}</span>`:d}
          </span>
          ${this.unreadPill(t)}
        </button>
      </li>`}renderDispatcher(){const t=this.data?.dispatcher;if(!t)return d;const e=t.since?new Date(t.since).toLocaleDateString(void 0,{day:"numeric",month:"short"}):null,i=t.since!=null&&Date.now()-t.since<12*6e4,s=t.paused?`Handoff dispatcher paused${e?` since ${e}`:""}.`:i?"Handoff dispatcher is on: it starts agents for unread handoffs every 5 minutes.":`Handoff dispatcher hasn't run${e?` since ${e}`:""}.`;return r`
      <p class="px-4 pt-2 pb-5 text-[11px] text-muted">
        ${s}
        ${t.paused?r`<button type="button" class="ml-1 underline underline-offset-2 hover:text-ink" @click=${()=>void this.setPaused(!1)}>Resume</button>`:i?r`<button type="button" class="ml-1 underline underline-offset-2 hover:text-ink" @click=${()=>void this.setPaused(!0)}>Pause</button>`:d}
      </p>`}async setPaused(t){if(!(!t&&!confirm("Resume the handoff dispatcher? Every 5 minutes it starts agents on the Air to answer unread handoffs."))){try{await fetch("/api/bus/pause",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({paused:t})})}catch{}await this.reload()}}openSearch(){this.searchOpen=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("#projects-search")?.focus())}renderHeader(t){const e=[];return t.blocked&&e.push(`${t.blocked} ${t.blocked===1?"project":"projects"} with blockers`),t.stale&&e.push(`${t.stale} status ${t.stale===1?"update needs":"updates need"} review`),r`
      <header class="px-4 pt-3 pb-2 border-b border-line shrink-0">
        <div class="max-w-3xl">
        <div class="flex flex-wrap items-center gap-2 min-h-7">
          <h2 class="text-base font-semibold text-ink">Projects</h2>
          <span class="flex-1"></span>
          <select aria-label="Sort projects" class="rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-ink hover:bg-hover"
            .value=${this.sort} @change=${i=>this.sort=i.currentTarget.value}>
            <option value="updated">Last updated</option>
            <option value="blockers">Most blockers</option>
          </select>
          ${this.searchOpen?r`<span class="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 text-muted">
                ${Qr}
                <input id="projects-search" type="text" placeholder="Search projects" .value=${this.search}
                  class="w-36 bg-transparent text-xs text-ink outline-none placeholder:text-muted"
                  @input=${i=>{this.search=i.target.value}}
                  @keydown=${i=>{i.key==="Escape"&&(this.search="",this.searchOpen=!1)}} />
                <button type="button" title="Clear" class="hover:text-ink" @click=${()=>{this.search="",this.searchOpen=!1}}>✕</button>
              </span>`:r`<button type="button" title="Search" class="p-1.5 rounded-md text-muted hover:text-ink hover:bg-hover" @click=${()=>this.openSearch()}>${Qr}</button>`}
        </div>
        ${!this.search&&e.length?r`<p class="text-xs text-muted">${e.join(" · ")}</p>`:d}
        </div>
      </header>`}render(){if(!this.data)return r`<div class="flex-1 grid place-items-center text-xs text-muted">
        ${this.failed?r`<span>Couldn't load projects. <button type="button" class="underline hover:text-ink" @click=${()=>void this.reload()}>Try again</button></span>`:"Loading…"}
      </div>`;const t=this.groups(),e=this.otherOpen||!!this.search.trim(),i=this.noBlockOpen||!!this.search.trim(),s=this.search.trim()&&!t.withBlock.length&&!t.noBlock.length&&!t.other.length;return r`
      ${this.renderHeader(t)}
      <div class="flex-1 min-h-0 overflow-y-auto">
        <div class="max-w-3xl @container">
        ${s?r`<p class="px-4 py-8 text-xs text-muted">No project matches "${this.search.trim()}".</p>`:d}
        ${t.withBlock.length?r`<ul class="mt-3 mx-3 rounded-xl border border-line bg-surface divide-y divide-line overflow-hidden">${t.withBlock.map(n=>this.renderCard(n,t.staleDays))}</ul>`:d}
        ${t.noBlock.length?r`<section class="px-2 pt-4">
              <button type="button" class="w-full flex items-center gap-1.5 px-2 py-1 text-xs text-muted hover:text-ink"
                aria-expanded=${i} @click=${()=>this.noBlockOpen=!this.noBlockOpen}>
                <span class="transition-transform ${i?"rotate-90":""}">›</span>
                More active projects
              </button>
              ${i?r`<ul class="grid grid-cols-1 @xl:grid-cols-2 gap-x-2">${t.noBlock.map(n=>this.renderRow(n))}</ul>`:d}
            </section>`:d}
        ${t.other.length?r`<section class="px-2 pt-4">
              <button type="button" class="w-full flex items-center gap-1.5 px-2 py-1 text-xs text-muted hover:text-ink"
                @click=${()=>this.otherOpen=!this.otherOpen}>
                <span class="transition-transform ${e?"rotate-90":""}">›</span>
                Ideas, paused, shipped and archived · ${t.other.length}
              </button>
              ${e?r`<ul class="grid grid-cols-1 @xl:grid-cols-2 gap-x-2">${t.other.map(n=>this.renderRow(n,!0))}</ul>`:d}
            </section>`:d}
        ${this.renderDispatcher()}
        </div>
      </div>`}};qe([h()],$e.prototype,"data",2);qe([h()],$e.prototype,"failed",2);qe([h()],$e.prototype,"otherOpen",2);qe([h()],$e.prototype,"noBlockOpen",2);qe([h()],$e.prototype,"search",2);qe([h()],$e.prototype,"searchOpen",2);qe([h()],$e.prototype,"sort",2);$e=qe([T("projects-list")],$e);const Jo=new Map,Jn=new Map;function cn(t){return Jo.get(t)}function fd(t){const e=Jo.get(t);if(e!=null)return Promise.resolve(e);let i=Jn.get(t);return i||(i=fetch(`/api/inbox/${t}`).then(s=>s.ok?s.json():null).then(s=>{const n=s?.message.body??null;return n!=null&&Jo.set(t,n),n}).catch(()=>null).finally(()=>Jn.delete(t)),Jn.set(t,i)),i}var Xf=Object.defineProperty,Jf=Object.getOwnPropertyDescriptor,xt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Jf(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Xf(e,i,n),n};const Zf=["active","idea","paused","shipped","archived"],tg={active:"Active",idea:"Idea",paused:"Paused",shipped:"Shipped",archived:"Archived"},eg={active:"bg-emerald-500",idea:"bg-sky-400",paused:"bg-amber-500",shipped:"bg-violet-400",archived:"bg-zinc-500"},Xr=512*1024,ig=8,sg=new Intl.DateTimeFormat(void 0,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),ng=new Intl.DateTimeFormat(void 0,{dateStyle:"medium"}),og=1216,Jr=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),ag=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});function gd(t){const e=new Date(t),i=n=>new Date(n.getFullYear(),n.getMonth(),n.getDate()).valueOf(),s=Math.round((i(new Date)-i(e))/864e5);return s===0?`Today ${Jr.format(e)}`:s===1?`Yesterday ${Jr.format(e)}`:ag.format(e)}function rg(t){const e=t.lastSuccessAt?gd(t.lastSuccessAt):null;return t.status==="ok"?`Last copy ${e}`:t.status==="failing"?e?`Failing, last good copy ${e}`:"Failing":t.status==="late"?`Late, last copy ${e}`:t.status==="skipped"?"Not backed up":"No copy found"}function lg(t){return{text:t.status==="failing"?`Backup failing: ${t.what}`:t.status==="late"?`Backup late: ${t.what}`:`Backup missing: ${t.what}`,details:[t.lastSuccessAt?`Last good copy: ${gd(t.lastSuccessAt)}. It should run: ${t.schedule}.`:`No copy found. It should run: ${t.schedule}.`,t.problem,t.runsOn?`Made by ${t.runsOn}.`:null].filter(Boolean).join(" "),status:null}}function Zn(t){if(!t)return null;const e=new Date(t);return Number.isFinite(e.valueOf())?ng.format(e):null}let ht=class extends D{constructor(){super(...arguments),this.staleDays=14,this.detail=null,this.failed=!1,this.app=null,this.docsOpen=!1,this.docsLoaded=!1,this.docsFailed=!1,this.openDoc=null,this.wideReader=!1,this.openHandoff=null,this.allHandoffs=!1,this.editingField=null,this.loadVersion=0,this.loadingDocs=!1}connectedCallback(){super.connectedCallback(),this.load(),this.updateComplete.then(()=>{this.isConnected&&(this.resizeObserver=new ResizeObserver(([t])=>{t&&(this.wideReader=t.contentRect.width>=og)}),this.resizeObserver.observe(this))})}disconnectedCallback(){this.resizeObserver?.disconnect(),super.disconnectedCallback()}updated(){if(!this.editingField)return;const t=this.renderRoot.querySelector("[data-editing]");t&&document.activeElement!==t&&(t.focus(),t.select())}async load(t=!1){await Promise.all([this.reloadState(t),this.loadApp()])}async reloadState(t=!1){const e=this.project.key,i=++this.loadVersion;try{const s=await fetch(`/api/projects/detail?key=${encodeURIComponent(e)}`,t?{cache:"no-cache"}:void 0);if(!s.ok)throw new Error(String(s.status));const n=await s.json();if(i!==this.loadVersion||this.project.key!==e)return;this.detail=n,this.failed=!1}catch{i===this.loadVersion&&this.project.key===e&&!this.detail&&(this.failed=!0)}}async loadApp(){const t=this.project.id;if(t!=null)try{const e=await fetch("/api/office?lean=1");if(!e.ok)return;const i=(await e.json()).apps.find(s=>s.id===t)??null;if(this.project.id!==t)return;this.app=i&&this.docsLoaded&&this.app?{...i,docs:this.app.docs}:i}catch{}}async loadDocs(){const t=this.project.id;if(!(t==null||this.docsLoaded||this.loadingDocs)){this.loadingDocs=!0,this.docsFailed=!1;try{const e=await fetch(`/api/office/${t}`);if(!e.ok)throw new Error(String(e.status));const{app:i}=await e.json();this.project.id===t&&this.app&&(this.app={...this.app,docs:i.docs},this.docsLoaded=!0)}catch{this.project.id===t&&(this.docsFailed=!0)}finally{this.loadingDocs=!1}}}close(){this.dispatchEvent(new CustomEvent("close-project",{bubbles:!0,composed:!0}))}async patch(t){this.app&&(await fetch(`/api/office/${this.app.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),await this.loadApp())}async onLogoFile(t){const e=t.target,i=e.files?.[0];if(e.value="",!i)return;if(!i.type.startsWith("image/")){alert("Please choose an image file.");return}if(i.size>Xr){alert(`Image is too large (max ${Math.round(Xr/1024)}KB).`);return}const s=await new Promise((n,o)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>o(a.error),a.readAsDataURL(i)});await this.patch({icon:s})}renderEvidence(t,e){const i=t.proof&&/^https?:\/\/\S+$/.test(t.proof)?t.proof:null;return r`
      <details>
        <summary aria-label="Details for ${t.text}" title="Details"
          class="absolute right-4 top-2.5 grid size-7 cursor-pointer list-none place-items-center rounded-full text-sm text-muted hover:bg-hover hover:text-ink [&::-webkit-details-marker]:hidden">ⓘ</summary>
        <div class="mt-2 space-y-1 rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">
          ${t.why?r`<p>${t.why}</p>`:d}
          ${t.details?r`<p class="wrap-break-word">${t.details}</p>`:d}
          ${t.status==="verified"?r`<p class="break-words">Verified${t.proof?r` · ${i?r`<a class="text-link underline underline-offset-2" href=${i} target="_blank" rel="noopener">Open evidence</a>`:t.proof}`:d}</p>`:e&&t.status==="intended"?r`<p>Unverified</p>`:d}
        </div>
      </details>`}renderItem(t,e){const i=e==="blocker"||e==="decision",s=!!(t.proof||t.why||t.details||t.status&&i),n=e==="blocker"?r`<span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-nsc-red/10 text-xs font-semibold text-nsc-red" aria-hidden="true">!</span>`:e==="in-progress"?r`<span class="mt-[9px] mx-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>`:r`<span class="mt-[9px] ml-1.5 mr-1.5 size-1.5 shrink-0 rounded-full bg-ink/35" aria-hidden="true"></span>`;return r`
      <li class="relative px-4 py-3.5">
        <div class="flex items-start gap-2.5 ${s?"pr-8":""}">
          ${n}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p class="min-w-0 text-sm leading-relaxed font-medium wrap-break-word text-ink">${t.text}</p>
              ${t.date?r`<time datetime=${t.date} class="shrink-0 text-xs text-muted">${sg.format(new Date(t.date))}</time>`:d}
            </div>
            ${t.impact?r`<p class="mt-0.5 text-xs leading-relaxed text-ink-2"><span class="text-muted">Affects</span> ${t.impact}</p>`:d}
          </div>
        </div>
        ${s?this.renderEvidence(t,i):d}
      </li>`}renderSection(t,e,i,s){return r`
      <section class="min-w-0 overflow-hidden rounded-xl bg-surface ring-1 ring-inset ring-line">
        <h2 class="px-4 py-3 text-sm font-semibold text-ink ${i==="blocker"?"bg-nsc-red/8":"bg-hover/60"}">${t}</h2>
        ${e.length?r`<ul class="divide-y divide-line/70">${e.map(n=>this.renderItem(n,i))}</ul>`:r`<p class="px-4 py-3.5 text-sm text-muted">${s}</p>`}
      </section>`}renderDisclosure(t,e,i=!0){return r`
      <details ?open=${i} class="group/disclosure rounded-xl bg-surface ring-1 ring-inset ring-line">
        <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 text-sm font-semibold text-ink hover:bg-hover [&::-webkit-details-marker]:hidden">
          ${t}
          <span class="text-base font-normal text-muted group-open/disclosure:rotate-90" aria-hidden="true">›</span>
        </summary>
        ${e}
      </details>`}renderDecisions(){const t=this.detail?.state;return!t||!t.decided.length&&!t.ruled_out.length?d:this.renderDisclosure("Decision history",r`
      <div class="space-y-4 border-t border-line px-4 py-4">
        ${t.decided.length?r`<section>
          <h3 class="px-4 text-xs font-semibold text-ink">Decided</h3>
          <ul class="divide-y divide-line/70">${t.decided.map(e=>this.renderItem(e,"decision"))}</ul>
        </section>`:d}
        ${t.ruled_out.length?r`<section>
          <h3 class="px-4 text-xs font-semibold text-ink">Ruled out</h3>
          <ul class="divide-y divide-line/70">${t.ruled_out.map(e=>this.renderItem(e,"decision"))}</ul>
        </section>`:d}
      </div>`)}renderState(){if(!this.detail)return r`<p class="px-4 py-4 text-sm text-muted">${this.failed?r`Couldn't load this project. <button type="button" class="underline hover:text-ink" @click=${()=>void this.load(!0)}>Try again</button>`:"Loading…"}</p>`;const t=this.detail.state,e=this.detail.backups??[],i=[...e.filter(s=>s.status!=="ok"&&s.status!=="skipped").map(lg),...t?.blockers??[]];return r`
      <div class="space-y-4">
        ${i.length?this.renderSection("Needs attention",i,"blocker"):d}
        ${t?r`
          ${t.in_progress?.length?this.renderSection("In progress",t.in_progress,"in-progress"):d}
          ${this.renderSection("Planned next",t.next,"next","Nothing planned yet.")}`:r`<p class="rounded-xl bg-surface px-4 py-4 text-sm text-muted ring-1 ring-inset ring-line">No project update yet.</p>`}
        ${this.renderBackups(e)}
      </div>`}renderBackup(t){const e=t.status!=="ok"&&t.status!=="skipped",i=t.status==="skipped"?r`<span class="mt-[9px] mx-1.5 size-1.5 shrink-0 rounded-full bg-ink/35" aria-hidden="true"></span>`:e?r`<span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-nsc-red/10 text-xs font-semibold text-nsc-red" aria-hidden="true">!</span>`:r`<span class="mt-[9px] mx-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true"></span>`,s=t.check,n=s.kind==="none"?null:s.kind==="job"?`its job reports each run to Mana (${s.job})`:s.kind==="folder"?`the newest copy in ${s.path}`:`the last success in ${s.path}`;return r`
      <li class="relative px-4 py-3.5">
        <div class="flex items-start gap-2.5 ${n?"pr-8":""}">
          ${i}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p class="min-w-0 text-sm leading-relaxed font-medium wrap-break-word text-ink">${t.what}</p>
              <span class="shrink-0 text-xs ${e?"font-medium text-nsc-red":"text-muted"}" title=${t.lastSuccessAt??""}>${rg(t)}</span>
            </div>
            ${s.kind==="none"?r`<p class="mt-0.5 text-xs leading-relaxed text-ink-2">${s.reason}</p>`:r`
                <p class="mt-0.5 text-xs leading-relaxed text-ink-2">${t.schedule}${t.keep?r`<span class="text-muted"> · </span>${t.keep}`:d}</p>
                <p class="mt-0.5 text-xs leading-relaxed text-ink-2"><span class="text-muted">Copies on</span> ${t.where.join(", ")}</p>`}
          </div>
        </div>
        ${n?r`<details>
          <summary aria-label="Details for ${t.what}" title="Details"
            class="absolute right-4 top-2.5 grid size-7 cursor-pointer list-none place-items-center rounded-full text-sm text-muted hover:bg-hover hover:text-ink [&::-webkit-details-marker]:hidden">ⓘ</summary>
          <div class="mt-2 space-y-1 rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">
            ${t.problem?r`<p class="wrap-break-word text-ink-2">${t.problem}</p>`:d}
            ${t.runsOn?r`<p class="wrap-break-word">Made by ${t.runsOn}.</p>`:d}
            <p class="wrap-break-word">Checked by ${n}.</p>
          </div>
        </details>`:d}
      </li>`}renderBackups(t){return r`
      <section class="min-w-0 overflow-hidden rounded-xl bg-surface ring-1 ring-inset ring-line">
        <h2 class="bg-hover/60 px-4 py-3 text-sm font-semibold text-ink">Backups</h2>
        ${t.length?r`<ul class="divide-y divide-line/70">${t.map(e=>this.renderBackup(e))}</ul>`:r`<p class="px-4 py-3.5 text-sm text-muted">Nothing of this project is backed up.</p>`}
      </section>`}fmtTime(t){return new Date(t*1e3).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}toggleHandoff(t){if(this.openHandoff===t){this.openHandoff=null;return}this.openHandoff=t,cn(t)==null&&fd(t).then(()=>this.requestUpdate())}renderHandoff(t){const e=this.openHandoff===t.id,i=t.inbound&&t.read_at==null,s=t.inbound?t.from_agent:t.to_agent;return r`
      <div data-row-key=${`message:${t.id}`}>
        <button type="button" class="w-full space-y-1 px-3 py-2.5 text-left hover:bg-hover" aria-expanded=${e} @click=${()=>this.toggleHandoff(t.id)}>
          <span class="block text-sm wrap-break-word text-ink ${i?"font-semibold":""}">${t.subject||"No subject"}</span>
          <span class="flex flex-wrap gap-x-2 text-xs text-muted">
            <span>${t.inbound?"From":"To"} ${s}</span>
            <span>${this.fmtTime(t.created_at)}</span>
            ${i?r`<span class="font-medium text-link">Unread</span>`:d}
          </span>
        </button>
        ${e?r`<pre class="px-3 py-2 text-[11px] leading-relaxed text-ink whitespace-pre-wrap break-words bg-bg border-t border-line max-h-72 overflow-y-auto">${cn(t.id)??"Loading…"}</pre>`:d}
      </div>`}renderHandoffs(){const t=this.detail;if(!t?.messages.length)return d;const e=this.allHandoffs?t.messages:t.messages.slice(0,ig),i=this.project.unread;return this.renderDisclosure(i?`Handoffs · ${i} unread`:"Handoffs",r`
      <div class="border-t border-line">
        <div class="divide-y divide-line/60">${e.map(s=>this.renderHandoff(s))}</div>
        ${t.messages.length>e.length?r`<button type="button" class="px-3 py-2 text-xs text-link underline underline-offset-2" @click=${()=>this.allHandoffs=!0}>Show ${t.messages.length-e.length} more</button>`:t.more?r`<p class="px-3 py-2 text-xs text-muted">${t.more} older not shown.</p>`:d}
      </div>`)}renderLogo(t){const e=this.app?.icon??this.project.icon;return e?r`<img src=${e} alt="" class="${t} rounded-md object-contain bg-surface border border-line shrink-0" loading="lazy" />`:r`<span class="${t} rounded-md grid place-items-center bg-ink/10 text-ink text-sm font-semibold shrink-0">${this.project.name.charAt(0).toUpperCase()}</span>`}commitEdit(t,e,i){this.editingField=null;const s=i.trim();s!==(e??"")&&(t==="name"&&!s||this.patch({[t]:s||null}))}editableText(t,e,i){return this.editingField===t?r`<input data-editing type="text"
        class="w-full px-1.5 py-0.5 text-sm bg-surface border border-ink/50 rounded focus:outline-none"
        .value=${e??""}
        @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(this.editingField=null)}}
        @blur=${s=>this.commitEdit(t,e,s.target.value)} />`:r`
      <span class="flex min-w-0 items-start gap-1">
        <button type="button" class="group/e flex min-w-0 flex-1 items-start gap-1.5 rounded px-1 py-0.5 text-left hover:bg-hover ${i.display}"
          @click=${()=>this.editingField=t}>
          <span class="min-w-0 ${i.truncate===!1?"wrap-break-word":"truncate"} ${e?"":"text-muted font-normal"}">${e||i.placeholder||"Add"}</span>
          <span class="shrink-0 text-[11px] text-muted opacity-0 group-hover/e:opacity-100 group-focus-visible/e:opacity-100" aria-hidden="true">✎</span>
        </button>
        ${i.link?r`<a href=${i.link} target="_blank" rel="noopener" class="shrink-0 px-1 text-sm text-link" aria-label="Open repository">↗</a>`:d}
      </span>`}metaRow(t,e){return r`<dt class="text-xs text-muted">${t}</dt><dd class="min-w-0">${e}</dd>`}statusControl(t){return r`
      <div class="relative inline-block">
        <span class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${eg[t.status]}"></span>
        <select class="appearance-none bg-surface border border-line rounded-full pl-6 pr-7 py-1 text-xs text-ink hover:bg-hover focus:outline-none focus:border-ink cursor-pointer"
          title="Status"
          @change=${e=>void this.patch({status:e.target.value})}>
          ${Zf.map(e=>r`<option value=${e} ?selected=${t.status===e}>${tg[e]}</option>`)}
        </select>
        <span class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted">▾</span>
      </div>`}toggleDocuments(){this.docsOpen=!this.docsOpen,this.docsOpen||(this.openDoc=null)}openDocument(t){this.openDoc=t,this.loadDocs(),this.updateComplete.then(()=>this.querySelector("#project-doc-heading")?.focus({preventScroll:this.wideReader}))}closeDocument(){this.openDoc=null,this.updateComplete.then(()=>this.docsButton?.focus({preventScroll:!0}))}renderDocuments(t){return!t.length||!this.docsOpen?d:r`
      <div id="project-documents" class="mt-5 border-t border-line pt-2">
        <ul aria-label="Project documents" class="max-h-64 divide-y divide-line/60 overflow-auto [scrollbar-gutter:stable]">
          ${t.map(e=>r`
            <li>
              <button type="button" aria-current=${this.openDoc===e.file?"true":"false"}
                class="flex w-full flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-lg px-2 py-2.5 text-left hover:bg-hover aria-[current=true]:bg-hover"
                @click=${()=>this.openDocument(e.file)}>
                <span class="min-w-0 wrap-anywhere text-sm font-medium">${e.file}</span>
                <span class="shrink-0 text-xs text-muted">${Zn(e.updatedAt)??"Date unavailable"}</span>
              </button>
            </li>`)}
        </ul>
        ${this.wideReader?d:this.renderDocumentReader()}
      </div>`}renderDocumentReader(){const t=this.openDoc;if(!t)return d;const e=this.app?.docs?.find(o=>o.file===t),i=Zn(e?.updatedAt),s=Zn(e?.capturedAt),n=r`
      <header class="flex shrink-0 items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div class="min-w-0">
          <h2 id="project-doc-heading" tabindex="-1" class="wrap-anywhere text-base font-semibold">${t}</h2>
          <p class="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
            <span>${i?r`Last updated <time datetime=${e?.updatedAt}>${i}</time>`:"Update date unavailable"}</span>
            ${s?r`<span>Synced <time datetime=${e?.capturedAt}>${s}</time></span>`:d}
          </p>
        </div>
        <button type="button" aria-label="Close document" class="rounded-md px-2 text-lg leading-none text-muted hover:bg-hover hover:text-ink"
          @click=${()=>this.closeDocument()}>×</button>
      </header>
      ${ca(t,r`
        <div class="min-h-0 flex-1 overflow-auto px-5 py-4 [scrollbar-gutter:stable]">
          ${e?.content?r`<article class="chat-md min-w-0 wrap-anywhere text-sm leading-relaxed">${tt(Ta(e.content))}</article>`:this.docsFailed?r`<p class="text-sm text-muted">Couldn’t load this document.
                <button type="button" class="text-link underline" @click=${()=>void this.loadDocs()}>Try again</button></p>`:r`<p class="text-sm text-muted">${this.docsLoaded?"No content available.":"Loading…"}</p>`}
        </div>`)}`;return this.wideReader?r`<aside aria-labelledby="project-doc-heading"
          class="sticky top-4 mt-[4.25rem] mr-7 flex max-h-[calc(100dvh-8rem)] min-w-0 max-w-[50rem] flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-inset ring-line">${n}</aside>`:r`<section aria-labelledby="project-doc-heading"
          class="mt-3 flex max-h-[70dvh] min-w-0 flex-col overflow-hidden rounded-xl ring-1 ring-inset ring-line">${n}</section>`}renderCatalog(t,e){return r`
      ${t?r`<dl class="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
          ${this.metaRow("Purpose",this.editableText("purpose",t.purpose,{display:"text-sm text-ink",placeholder:"What it's for",truncate:!1}))}
          ${this.metaRow("Serves goal",this.editableText("goal",t.goal,{display:"text-sm text-ink",placeholder:"The goal it serves",truncate:!1}))}
        </dl>`:d}
      ${this.renderDisclosure("Technical details",r`
        <div class="space-y-4 border-t border-line px-4 py-3">
          ${t?r`
            <dl class="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
              ${this.metaRow("Stack",this.editableText("stack",t.stack,{display:"text-sm text-ink",placeholder:"Tech stack",truncate:!1}))}
              ${this.metaRow("Repo",this.editableText("repo",t.repo,{display:"text-xs font-mono text-ink break-all",placeholder:"Repo URL",link:t.repo,truncate:!1}))}
              ${this.metaRow("Local path",this.editableText("path",t.path,{display:"text-xs font-mono text-ink",placeholder:"Add path",truncate:!1}))}
            </dl>`:d}
          ${e?r`<p class="text-xs text-muted">Source <span class="font-mono wrap-break-word">${e}</span></p>`:d}
        </div>`,!1)}`}render(){const t=this.app,e=this.detail?.state,i=this.detail?.note??null,s=e&&Xo(e.updated,this.staleDays);return r`
      <div class="h-full min-h-0 overflow-y-auto bg-bg @container [scrollbar-gutter:stable]">
        <div class="grid items-start ${this.wideReader?"grid-cols-[50rem_minmax(0,1fr)]":"grid-cols-1"}">
          <div class="max-w-[50rem] space-y-5 px-4 pt-3 pb-10 @lg:px-7">
            <nav aria-label="Project navigation">
              <button type="button" class="inline-flex min-h-9 items-center gap-2 rounded-md px-2 text-sm font-medium text-ink hover:bg-hover"
                @click=${()=>this.close()}><span aria-hidden="true">←</span> Projects</button>
            </nav>
            <header class="rounded-2xl bg-surface px-5 py-5 ring-1 ring-inset ring-line @lg:px-6">
              <div class="flex flex-wrap items-center gap-3">
                <div class="flex min-w-0 flex-[1_0_12rem] items-center gap-3">
                  ${t?r`<div class="relative group/logo shrink-0 size-10">
                        <button type="button" class="block w-full h-full" title="Replace logo" @click=${()=>this.logoInput?.click()}>
                          ${this.renderLogo("size-10")}
                          <span aria-hidden="true" class="absolute inset-0 grid place-items-center rounded-md bg-black/55 text-white text-sm opacity-0 group-hover/logo:opacity-100 group-focus-within/logo:opacity-100 transition-opacity">↻</span>
                        </button>
                        ${t.icon?r`<button type="button" title="Remove logo" @click=${()=>void this.patch({icon:null})}
                              class="absolute -top-1.5 -right-1.5 size-4 grid place-items-center rounded-full bg-bg ring-1 ring-line text-[10px] leading-none text-muted hover:text-nsc-red opacity-0 group-hover/logo:opacity-100 focus-visible:opacity-100">×</button>`:d}
                        <input id="logo-file" type="file" accept="image/*" class="hidden" @change=${n=>void this.onLogoFile(n)} />
                      </div>`:this.renderLogo("size-10")}
                  <h1 class="min-w-0 flex-1 truncate text-xl font-semibold text-ink">
                    ${t?this.editableText("name",t.name,{display:"text-xl font-semibold text-ink"}):this.project.name}
                  </h1>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  ${t?this.statusControl(t):d}
                  ${e?r`
                    <span class="rounded-full border border-line px-2.5 py-1 text-xs ${s?"text-warn":"text-muted"}"
                      title=${e.updated??""}>Updated ${md(e.updated)}${s?" · needs review":""}</span>`:d}
                  ${t?.docs?.length?r`
                    <button id="project-docs-button" type="button" aria-controls="project-documents" aria-expanded=${this.docsOpen}
                      class="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-hover aria-expanded:bg-hover"
                      @click=${()=>this.toggleDocuments()}>Documents</button>`:d}
                </div>
              </div>
              ${e?.goal?r`<p class="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-2">${e.goal}</p>`:d}
              ${this.renderDocuments(t?.docs??[])}
            </header>
            <div class="space-y-5">
              ${this.renderState()}
              <div class="space-y-2">
                ${this.renderDecisions()}
                ${this.renderHandoffs()}
                ${t||i?this.renderDisclosure("Project details",r`
                  <div class="space-y-4 border-t border-line px-4 py-4">
                    ${this.renderCatalog(t,i)}
                    ${e?.by?r`<p class="text-xs text-muted">Updated by ${e.by}${e.where&&e.where!==this.project.name?` in ${e.where}`:""}</p>`:d}
                  </div>`):d}
              </div>
            </div>
          </div>
          ${this.wideReader?this.renderDocumentReader():d}
        </div>
      </div>`}};xt([v({attribute:!1})],ht.prototype,"project",2);xt([v({type:Number})],ht.prototype,"staleDays",2);xt([h()],ht.prototype,"detail",2);xt([h()],ht.prototype,"failed",2);xt([h()],ht.prototype,"app",2);xt([h()],ht.prototype,"docsOpen",2);xt([h()],ht.prototype,"docsLoaded",2);xt([h()],ht.prototype,"docsFailed",2);xt([h()],ht.prototype,"openDoc",2);xt([h()],ht.prototype,"wideReader",2);xt([h()],ht.prototype,"openHandoff",2);xt([h()],ht.prototype,"allHandoffs",2);xt([h()],ht.prototype,"editingField",2);xt([Q("#logo-file")],ht.prototype,"logoInput",2);xt([Q("#project-docs-button")],ht.prototype,"docsButton",2);ht=xt([T("project-detail")],ht);var cg=Object.defineProperty,dg=Object.getOwnPropertyDescriptor,Dn=(t,e,i,s)=>{for(var n=s>1?void 0:s?dg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&cg(e,i,n),n};let Zi=class extends D{constructor(){super(...arguments),this.open=null,this.onProjectsLive=()=>{this.detail?this.detail.reloadState(!0):this.list?.reload(!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener("projects-live",this.onProjectsLive)}disconnectedCallback(){document.removeEventListener("projects-live",this.onProjectsLive),super.disconnectedCallback()}onClose(){this.open=null,this.list?.reload(!0)}render(){return r`
      <projects-list class="${this.open?"hidden":"flex"} flex-col h-full"
        @open-project=${t=>this.open=t.detail}></projects-list>
      ${this.open?r`<project-detail class="flex flex-col h-full" .project=${this.open} .staleDays=${this.list?.staleDays??14}
            @close-project=${()=>this.onClose()}></project-detail>`:d}
    `}};Dn([h()],Zi.prototype,"open",2);Dn([Q("projects-list")],Zi.prototype,"list",2);Dn([Q("project-detail")],Zi.prototype,"detail",2);Zi=Dn([T("office-section")],Zi);var hg=Object.defineProperty,ug=Object.getOwnPropertyDescriptor,Ii=(t,e,i,s)=>{for(var n=s>1?void 0:s?ug(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&hg(e,i,n),n};let ci=class extends D{constructor(){super(...arguments),this.embedded=!1,this.messages=[],this.activity=null,this.loading=!0,this.openId=null}connectedCallback(){super.connectedCallback(),this.refresh(),this.timer=setInterval(()=>void this.refresh(),15e3)}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearInterval(this.timer)}async refresh(){try{const[t,e]=await Promise.all([fetch("/api/inbox?lean=1"),fetch("/api/bus/activity")]);t.ok&&(this.messages=(await t.json()).messages),e.ok&&(this.activity=await e.json())}catch{}this.loading=!1}async markRead(t){await fetch(`/api/inbox/${t}/read`,{method:"POST"}),await this.refresh()}toggle(t){if(this.openId===t){this.openId=null;return}this.openId=t,cn(t)==null&&fd(t).then(()=>this.requestUpdate())}stateOf(t){const e=this.activity;return e?.quarantined.some(i=>i.id===String(t.id))?"quarantined":t.read_at!=null?"done":e?.live.includes(t.to_agent)?"working":"pending"}fmtTime(t){return new Date(t*1e3).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}ago(t){if(t==null)return"—";const e=Math.max(0,Math.floor((Date.now()-t)/1e3));return e<60?`${e}s`:e<3600?`${Math.floor(e/60)}m`:e<86400?`${Math.floor(e/3600)}h`:`${Math.floor(e/86400)}d`}renderStrip(){const t=this.activity;if(!t)return d;const e=t.live.length,i=e>0?{cls:"bg-emerald-500 animate-pulse",label:`${e} agent${e>1?"s":""} working now`}:t.stale?{cls:"bg-amber-500",label:"Dispatcher idle (no tick in 12m+)"}:{cls:"bg-ink/30",label:"Idle — waiting for the next tick"},s=this.messages.filter(n=>n.read_at==null).length;return r`
      <div class="flex items-center gap-2 px-4 py-2 border-b border-line shrink-0 bg-bg">
        <span class="w-2 h-2 rounded-full shrink-0 ${i.cls}"></span>
        <span class="text-xs text-ink font-medium">${i.label}</span>
        ${e>0?r`<span class="text-[11px] text-muted font-mono">${t.live.join(", ")}</span>`:d}
        <span class="ml-auto text-[11px] text-muted">
          ${s} pending · last tick ${this.ago(t.lastTickAt)} ago
          ${t.quarantined.length>0?r`· <span class="text-amber-600">${t.quarantined.length} quarantined</span>`:d}
        </span>
      </div>
    `}renderBadge(t){const i={pending:{label:"pending",cls:"bg-bg text-muted border border-line"},working:{label:"working",cls:"bg-amber-100 text-amber-700",pulse:!0},done:{label:"done",cls:"bg-emerald-50 text-emerald-700"},quarantined:{label:"quarantined",cls:"bg-red-100 text-red-700"}}[t];return r`<span class="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded ${i.cls}">
      ${i.pulse?r`<span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>`:d}${i.label}
    </span>`}renderRun(t){const e=this.activity?.handled[String(t.id)];if(!e)return d;const i=e.durationMs!=null?`${Math.round(e.durationMs/1e3)}s`:null,s=e.batchedWith.length?` · with ${e.batchedWith.map(n=>`#${n}`).join(", ")}`:"";return r`
      <div class="mt-2 flex items-start gap-2 px-2.5 py-1.5 bg-surface border-l-2 border-emerald-400 text-[11px] text-muted">
        <span class="mt-px text-emerald-600">⊙</span>
        <span class="flex-1 min-w-0">
          Answered by a read-only agent · ${this.ago(e.at)} ago${i?` · ${i}`:""}${e.exit!=null&&e.exit!==0?` · exit ${e.exit}`:""}${s}
          ${e.summary?r`<span class="block mt-1 text-ink/70 line-clamp-3 break-words">${e.summary}</span>`:d}
        </span>
      </div>
    `}renderMessage(t){const e=this.openId===t.id,i=this.stateOf(t),s=t.read_at==null;return r`
      <li data-row-key=${`message:${t.id}`} class="last:[&_.row-divider]:border-b-0">
        <button
          type="button"
          class="group w-full flex items-start gap-3 pl-3 text-left hover:bg-hover"
          @click=${()=>this.toggle(t.id)}
        >
          <span class="mt-2.5 shrink-0">${this.renderBadge(i)}</span>
          <span class="row-divider flex-1 min-w-0 flex items-start gap-3 py-2.5 mr-4 border-b border-line">
            <span class="flex-1 min-w-0">
              <span class="flex items-center gap-1.5 text-xs text-muted">
                <span class="font-mono text-ink">${t.from_agent}</span>
                <span>→</span>
                <span class="font-mono text-ink">${t.to_agent}</span>
                <span class="ml-auto shrink-0">${this.fmtTime(t.created_at)}</span>
              </span>
              <span class="block text-sm mt-0.5 truncate ${s?"text-ink font-medium":"text-muted"}">${t.subject||"(no subject)"}</span>
            </span>
            <span class="shrink-0 mt-0.5 text-muted transition-transform ${e?"rotate-90":"opacity-0 group-hover:opacity-100"}">›</span>
          </span>
        </button>
        ${e?r`
              <div class="px-4 pb-3">
                <pre class="text-[12px] leading-relaxed text-ink whitespace-pre-wrap break-words bg-surface border border-line rounded p-3 max-h-96 overflow-y-auto">${cn(t.id)??"Loading…"}</pre>
                ${this.renderRun(t)}
                ${s?r`<button
                      type="button"
                      class="mt-2 text-xs px-3 py-1 border border-line rounded hover:bg-hover"
                      @click=${()=>void this.markRead(t.id)}
                    >Mark read</button>`:r`<span class="mt-2 inline-block text-[10px] text-muted">Read ${t.read_at?this.fmtTime(t.read_at):""}</span>`}
              </div>
            `:d}
      </li>
    `}renderGroup(t,e){return e.length===0?d:r`
      <section>
        <h3 class="px-4 py-2 text-xs font-semibold tracking-wide text-muted bg-surface sticky top-0 z-10">
          ${t} (${e.length})
        </h3>
        <ul>${e.map(i=>this.renderMessage(i))}</ul>
      </section>
    `}render(){const t=this.messages.filter(i=>i.read_at==null),e=this.messages.filter(i=>i.read_at!=null);return r`
      <div class="flex flex-col h-full">
        ${this.embedded?r`<p class="px-4 py-2 text-[11px] text-muted border-b border-line shrink-0">Handoffs between your agents, and the runs that answer them. They send, read, and reply on their own.</p>`:r`<header class="px-4 py-3 border-b border-line shrink-0">
              <div class="flex items-baseline justify-between">
                <h2 class="text-lg font-semibold text-ink">Inbox</h2>
                <span class="text-xs text-muted">${t.length} unread · ${this.messages.length} total</span>
              </div>
              <p class="text-[11px] text-muted mt-0.5">Handoffs between your agents, and the runs that answer them.</p>
            </header>`}

        ${this.renderStrip()}

        <div class="flex-1 min-h-0 overflow-y-auto">
          ${this.loading?r`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`:this.messages.length===0?r`<p class="px-4 py-3 text-xs text-muted">No messages yet. When one agent finishes something another needs, it leaves a note here.</p>`:r`${this.renderGroup("Unread",t)}${this.renderGroup("Read",e)}`}
        </div>
      </div>
    `}};Ii([v({type:Boolean})],ci.prototype,"embedded",2);Ii([h()],ci.prototype,"messages",2);Ii([h()],ci.prototype,"activity",2);Ii([h()],ci.prototype,"loading",2);Ii([h()],ci.prototype,"openId",2);ci=Ii([T("inbox-section")],ci);var pg=Object.defineProperty,mg=Object.getOwnPropertyDescriptor,Mn=(t,e,i,s)=>{for(var n=s>1?void 0:s?mg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&pg(e,i,n),n};const fg=86400,gg=5e3;function Zr(t){if(!t)return{type:"none"};try{return JSON.parse(t)}catch{return{type:"none"}}}function bg(t){return t.label?t.label:t.type==="agent"?"Hand to an agent":t.type==="note"?"Open the note":t.type==="none"?"Got it":"Open"}function vg(t){if(t.from)return t.from;const e=t.source.replace(/[-_]+/g," ").trim();return e?e.charAt(0).toUpperCase()+e.slice(1):"Mana"}function yg(t){const i=Math.floor(Date.now()/1e3)-t;if(i<60)return"Just now";if(i<3600)return`${Math.floor(i/60)}m ago`;const s=new Date;s.setHours(0,0,0,0);const n=Math.floor(s.getTime()/1e3);return t>=n?`${Math.floor(i/3600)}h ago`:t>=n-fg?"Yesterday":new Date(t*1e3).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}function xg(t,e){t.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:"canvas"},bubbles:!0,composed:!0}));const i=()=>{let o=!1;return window.dispatchEvent(new CustomEvent("mana:open-note",{detail:{file:e,ack:()=>{o=!0}}})),o};if(i())return;const s=performance.now(),n=()=>{!i()&&performance.now()-s<4e3&&setTimeout(n,100)};setTimeout(n,50)}let ts=class extends D{constructor(){super(...arguments),this.store=new Ql(this,m,t=>({items:t.notifications,unread:t.notificationsUnread})),this.loaded=!1,this.aboutOpen=!1,this.handed=[],this.fresh=new Set,this.onVisible=()=>this.markSeenSoon()}connectedCallback(){super.connectedCallback(),this.loaded=m.getState().notifications.length>0,m.getState().loadNotifications().finally(()=>{this.loaded=!0}),document.addEventListener("visibilitychange",this.onVisible)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisible),this.seenTimer&&clearTimeout(this.seenTimer)}willUpdate(){for(const t of m.getState().notifications)t.read_at==null&&this.fresh.add(t.id)}updated(){this.markSeenSoon()}markSeenSoon(){this.seenTimer||document.visibilityState!=="visible"||m.getState().notificationsUnread!==0&&(this.seenTimer=setTimeout(()=>{this.seenTimer=void 0,this.isConnected&&document.visibilityState==="visible"&&m.getState().markAllNotificationsRead()},800))}act(t){const e=Zr(t.action);if(e.type==="agent")this.handed=[...this.handed,{row:t,to:e.to}],setTimeout(()=>{this.handed=this.handed.filter(i=>i.row.id!==t.id)},gg);else if(e.type==="url")window.open(e.href,"_blank","noopener");else if(e.type==="note")xg(this,e.file);else if(e.type==="mode"&&e.hash?.startsWith(`#/app/${e.mode}?`))location.hash===e.hash?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=e.hash;else if(e.type==="persona"||e.type==="mode"){if(t.kind==="circle-suggest"){try{localStorage.setItem("circle.intent","review")}catch{}document.dispatchEvent(new CustomEvent("circle-open-review"))}const i=e.type==="persona"?{persona:e.persona}:{mode:e.mode};this.dispatchEvent(new CustomEvent("notif-navigate",{detail:i,bubbles:!0,composed:!0}))}m.getState().actOnNotification(t.id)}dismiss(t){m.getState().dismissNotification(t)}render(){const t=this.store.state.notifications,e=new Set(this.handed.map(s=>s.row.id)),i=[...t.filter(s=>!e.has(s.id)),...this.handed.map(s=>s.row)].sort((s,n)=>n.created_at-s.created_at||n.id-s.id);return r`
      <div class="flex flex-col flex-1 min-h-0 overflow-y-auto [scrollbar-gutter:stable]">
        <div class="flex items-center justify-between gap-3 px-4 pt-3 pb-2">
          <div class="flex items-center gap-2">
            <h2 class="text-base font-semibold text-ink">Notifications</h2>
            <button
              type="button"
              class="text-muted hover:text-ink text-sm leading-none"
              @click=${()=>this.aboutOpen=!0}
              aria-label="About notifications"
            >ⓘ</button>
          </div>
          ${t.length>0?r`<button
                type="button"
                class="text-xs text-muted hover:text-ink px-2 py-1 rounded-md hover:bg-hover"
                @click=${()=>void m.getState().clearAllNotifications()}
              >Clear all</button>`:d}
        </div>
        ${i.length===0?this.loaded?r`<div class="px-4 py-12 text-center text-sm text-muted">You're all caught up.</div>`:d:r`<ul class="px-2 pb-4 space-y-0.5">${i.map(s=>this.renderCard(s))}</ul>`}
        <sc-dialog label="About notifications" ?open=${this.aboutOpen} @sc-hide=${()=>this.aboutOpen=!1}>
          <p class="text-muted leading-relaxed">
            Each card says what happened and has one button: it does the thing, or takes you where it gets done.
            Hand to an agent sends the details to that app's inbox, and the next agent session there picks them up.
            Cards clear themselves after 30 days, or sooner once they no longer apply.
          </p>
        </sc-dialog>
      </div>
    `}renderCard(t){const e=this.handed.find(n=>n.row.id===t.id);if(e){const n=e.to==="mana"?"Mana's":`${e.to.charAt(0).toUpperCase()}${e.to.slice(1)}'s`;return r`
        <li class="flex items-start gap-2.5 px-3 py-3 rounded-lg" role="status">
          <span class="mt-0.5 shrink-0 text-accent" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <p class="flex-1 min-w-0 text-sm text-muted leading-snug">
            Handed to an agent. ${n} inbox has it, and the next agent session there picks it up.
          </p>
        </li>
      `}const i=Zr(t.action),s=this.fresh.has(t.id);return r`
      <li class="group relative flex items-start gap-2.5 px-3 py-3 rounded-lg hover:bg-hover">
        <span
          class="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0 ${s?"bg-blue-500":"bg-transparent"}"
          aria-label=${s?"New":d}
        ></span>
        <div class="flex-1 min-w-0">
          <p class="text-sm text-ink leading-snug pr-6">${t.title}</p>
          ${t.body?r`<p class="text-xs text-muted mt-1 leading-snug whitespace-pre-line line-clamp-4">${t.body}</p>`:d}
          <div class="flex items-center justify-between gap-3 mt-1.5">
            <span class="text-[11px] text-muted truncate">${vg(t)} · ${yg(t.created_at)}</span>
            <button
              type="button"
              class="shrink-0 px-2 py-1 rounded-md text-xs font-semibold text-accent hover:bg-accent-soft"
              @click=${()=>this.act(t)}
            >${bg(i)}</button>
          </div>
        </div>
        <button
          type="button"
          class="absolute top-2.5 right-2.5 p-1 rounded-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 text-muted hover:text-ink"
          aria-label="Dismiss"
          @click=${()=>this.dismiss(t.id)}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </li>
    `}};Mn([h()],ts.prototype,"loaded",2);Mn([h()],ts.prototype,"aboutOpen",2);Mn([h()],ts.prototype,"handed",2);ts=Mn([T("notifications-section")],ts);var wg=Object.defineProperty,kg=Object.getOwnPropertyDescriptor,pe=(t,e,i,s)=>{for(var n=s>1?void 0:s?kg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&wg(e,i,n),n};const Es="/api/learn/practice",$g=[{value:"understand",label:"Understand",icon:"lightbulb"},{value:"apply",label:"Apply",icon:"wrench"},{value:"rehearse",label:"Rehearse",icon:"mic"}],De=t=>r`<sc-icon name=${"lucide-"+t} aria-hidden="true"></sc-icon>`;async function Ds(t,e){const i=await fetch(t,e&&{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),s=await i.json().catch(()=>null);if(!i.ok||!s)throw new Error(typeof s?.error=="string"?s.error:"Learn couldn't connect. Try again.");return s}let Wt=class extends D{constructor(){super(...arguments),this.recent=[],this.loading=!0,this.listFailed=!1,this.topic="",this.mode="understand",this.session=null,this.answer="",this.busy="",this.error=""}connectedCallback(){super.connectedCallback(),this.loadRecent()}async loadRecent(){this.loading=!0,this.listFailed=!1;try{const{sessions:t}=await Ds(Es);this.recent=[...this.recent,...t.filter(e=>!this.recent.some(i=>i.id===e.id))].slice(0,30)}catch{this.listFailed=!0}finally{this.loading=!1}}async perform(t,e){if(!this.busy){this.error="",this.busy=t;try{await e()}catch(i){this.error=i instanceof Error?i.message:"Something went wrong. Try again."}finally{this.busy=""}}}focusTarget(t){this.updateComplete.then(()=>this.renderRoot.querySelector(t)?.focus())}showSession(t,e=!0){const i=this.session?.id!==t.id;this.session=t,i&&(this.answer=t.answer??t.exercise.starterJson??"",this.focusTarget(".lp-session-title")),e&&(this.recent=[t,...this.recent.filter(s=>s.id!==t.id)].slice(0,30))}create(t){!t&&!this.topic.trim()||this.perform("Preparing your exercise…",async()=>{const e=t?{previousId:t}:{topic:this.topic.trim(),mode:this.mode};this.showSession(await Ds(Es,e))})}open(t){this.perform("Opening practice…",async()=>{this.showSession(await Ds(`${Es}/${t}`),!1)})}checkAnswer(){const t=this.session;!t||!this.answer.trim()||this.perform(t.exercise.starterJson?"Running your payload…":"Reading your response…",async()=>{this.showSession(await Ds(`${Es}/${t.id}`,{answer:this.answer.trim(),attempts:t.attempts}))})}home(){this.session=null,this.error="",this.focusTarget("#lp-home-title")}renderStatus(){return r`
      ${this.busy?r`<p class="lp-status" role="status">${this.busy}</p>`:d}
      ${this.error?r`<p class="lp-error" role="alert">${this.error}</p>`:d}
    `}renderHome(){const t=this.recent[0];return r`
      <section class="lp-home" aria-label="Practice">
        ${t?r`
          <button class="lp-resume" ?disabled=${!!this.busy} @click=${()=>this.open(t.id)}>
            ${De("play")}
            <span><strong>Continue practicing</strong><small>${t.title}</small></span>
            ${De("arrow-right")}
          </button>
        `:d}
        <form class="lp-new" @submit=${e=>{e.preventDefault(),this.create()}}>
          <h2 id="lp-home-title" tabindex="-1"><label for="lp-topic">What do you want to learn?</label></h2>
          <textarea id="lp-topic" .value=${this.topic} rows="5" maxlength=${Rd}
            placeholder="Describe what you want to learn, what you already know, or what you’d like to be able to do."
            @input=${e=>{this.topic=e.target.value}} ?disabled=${!!this.busy}></textarea>
          <div class="lp-entry-actions">
            <fieldset class="lp-modes" ?disabled=${!!this.busy}>
              <legend class="sr-only">How do you want to practice?</legend>
              ${$g.map(({value:e,label:i,icon:s})=>r`
                <label>${De(s)}<input type="radio" name="practice-mode" .value=${e} .checked=${this.mode===e}
                  @change=${()=>{this.mode=e}}><span>${i}</span></label>
              `)}
            </fieldset>
            <button class="lp-primary" ?disabled=${!!this.busy||!this.topic.trim()}>Start practice ${De("arrow-right")}</button>
          </div>
        </form>
        ${this.renderStatus()}
        ${this.loading?r`<p class="lp-status" role="status">Loading practice history…</p>`:d}
        ${this.listFailed?r`<button class="lp-quiet" @click=${this.loadRecent}>Retry loading your practice history</button>`:d}
        ${this.recent.length>1?r`
          <section class="lp-history" aria-label="Recent practice">
            <h3>Recent practice</h3>
            ${this.recent.slice(1).map(e=>r`
              <button class="lp-history-row" ?disabled=${!!this.busy} @click=${()=>this.open(e.id)}>
                <span><strong>${e.title}</strong><small>${e.topic}</small></span>${De("chevron-right")}
              </button>
            `)}
          </section>
        `:d}
      </section>
    `}renderSession(t){const{exercise:e,feedback:i,topic:s}=t,n=s.length>100||s.includes(`
`),o=!!this.busy;return r`
      <div><button class="lp-quiet" ?disabled=${o} @click=${this.home}>${De("arrow-left")} Practice</button></div>
      <section class="lp-work" aria-labelledby="lp-session-title">
        <header>
          ${n?d:r`<p class="lp-topic">${s}</p>`}
          <h2 id="lp-session-title" class="lp-session-title" tabindex="-1">${e.title}</h2>
          ${n?r`<details class="lp-detail lp-learning-goal"><summary>Learning goal</summary><p>${s}</p></details>`:d}
        </header>
        <form class="lp-prompt" @submit=${a=>{a.preventDefault(),this.checkAnswer()}}>
          <p>${e.prompt}</p>
          ${e.selfGuided?d:r`
            <details class="lp-detail">
              <summary>See an example</summary>
              <div class="chat-md">${tt(Ta(e.example))}</div>
            </details>
          `}
          <textarea id="lp-answer" class=${e.starterJson?"lp-json":""} aria-label="Answer" placeholder="Answer"
            rows=${e.starterJson?8:4} maxlength="6000" .value=${this.answer} ?readonly=${o}
            spellcheck=${e.starterJson?"false":"true"}
            @input=${a=>{this.answer=a.target.value}}></textarea>
          <div class="lp-answer-actions">
            <details class="lp-detail lp-hint">
              <summary>Hint</summary>
              <p>${e.hint}</p>
            </details>
            <button class="lp-primary" ?disabled=${!this.answer.trim()} aria-disabled=${o?"true":d}>
              ${e.starterJson?"Run payload":e.selfGuided?"Review":"Get feedback"} ${De("arrow-right")}
            </button>
          </div>
        </form>
        <div class="lp-outcome">
          <div class="lp-feedback" role="status" aria-label=${e.starterJson?"Payload result":"Review"}>
            ${i?r`
              ${e.selfGuided?d:r`<p>${i.observation}</p>`}
              <p>${i.nextMove}</p>
            `:d}
          </div>
          ${i?r`
            <div class="lp-actions">
              <button class=${i.ready?"lp-primary":"lp-quiet"} ?disabled=${o}
                @click=${()=>this.create(t.id)}>Next exercise ${De("arrow-right")}</button>
            </div>
          `:d}
          ${this.renderStatus()}
        </div>
      </section>
    `}render(){return r`
      <div class="lp-scroll">
        <div class="lp-card">
          ${this.session?this.renderSession(this.session):this.renderHome()}
        </div>
      </div>
    `}};pe([h()],Wt.prototype,"recent",2);pe([h()],Wt.prototype,"loading",2);pe([h()],Wt.prototype,"listFailed",2);pe([h()],Wt.prototype,"topic",2);pe([h()],Wt.prototype,"mode",2);pe([h()],Wt.prototype,"session",2);pe([h()],Wt.prototype,"answer",2);pe([h()],Wt.prototype,"busy",2);pe([h()],Wt.prototype,"error",2);Wt=pe([T("learn-section")],Wt);var Sg=Object.defineProperty,Tg=Object.getOwnPropertyDescriptor,Na=(t,e,i,s)=>{for(var n=s>1?void 0:s?Tg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Sg(e,i,n),n};let dn=class extends D{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await It(()=>import("./been-to-section-Bvxdn93E.js"),__vite__mapDeps([9,1,2,4,7,10,11,0,12,13,14,6,5,8,15,16,17])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<been-to-section class="flex flex-col flex-1 min-h-0"></been-to-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load Been to. Retry</button>`:r`<span>Loading your map…</span>`}</div>${d}`}};Na([h()],dn.prototype,"ready",2);Na([h()],dn.prototype,"failed",2);dn=Na([T("been-to-loader")],dn);var Cg=Object.defineProperty,Eg=Object.getOwnPropertyDescriptor,Ba=(t,e,i,s)=>{for(var n=s>1?void 0:s?Eg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Cg(e,i,n),n};let hn=class extends D{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await It(()=>import("./quran-section-BNLkZkAi.js"),__vite__mapDeps([18,1,2,4,7,19,20,11,0,12,13,14,6,5,8,15,16,21])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<quran-section class="flex flex-col flex-1 min-h-0"></quran-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load the Quran. Retry</button>`:r`<span>Opening the Quran…</span>`}</div>`}};Ba([h()],hn.prototype,"ready",2);Ba([h()],hn.prototype,"failed",2);hn=Ba([T("quran-loader")],hn);var Dg=Object.defineProperty,Mg=Object.getOwnPropertyDescriptor,Fa=(t,e,i,s)=>{for(var n=s>1?void 0:s?Mg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Dg(e,i,n),n};let un=class extends D{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await It(()=>import("./books-section-Dmoa2VKq.js").then(t=>t.b),__vite__mapDeps([22,1,2,4,6,20,23])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<books-section class="flex flex-col flex-1 min-h-0"></books-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Couldn't open Books. Retry</button>`:r`<span>Opening Books…</span>`}</div>`}};Fa([h()],un.prototype,"ready",2);Fa([h()],un.prototype,"failed",2);un=Fa([T("books-loader")],un);var Pg=Object.defineProperty,Ag=Object.getOwnPropertyDescriptor,ja=(t,e,i,s)=>{for(var n=s>1?void 0:s?Ag(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Pg(e,i,n),n};let pn=class extends D{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await It(()=>import("./lapbook-section-20HGmgqI.js"),__vite__mapDeps([24,1,2,4,6,11,7,0,12,13,14,5,8,15,16,25])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<lapbook-section class="flex flex-col flex-1 min-h-0"></lapbook-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Couldn't open Lap Book. Retry</button>`:r`<span>Opening Lap Book…</span>`}</div>`}};ja([h()],pn.prototype,"ready",2);ja([h()],pn.prototype,"failed",2);pn=ja([T("lapbook-loader")],pn);var Ig=Object.defineProperty,Og=Object.getOwnPropertyDescriptor,Pn=(t,e,i,s)=>{for(var n=s>1?void 0:s?Og(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Ig(e,i,n),n};let es=class extends D{constructor(){super(...arguments),this.assistant=!1,this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await It(()=>import("./whatsapp-section-BxLAL8CM.js"),__vite__mapDeps([26,1,2,4,0,27,28,6,29,11,30,5,7,8,14,12,13,15,16,31])),this.ready=!0}catch{this.failed=!0}}async openAssistant(){this.ready||await this.load(),await this.updateComplete,await this.querySelector("whatsapp-section")?.openAssistant()}render(){return this.ready?r`<whatsapp-section class="flex flex-col flex-1 min-h-0" .assistant=${this.assistant}></whatsapp-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Couldn't load ManaMeet. Retry</button>`:r`<span>Loading…</span>`}</div>`}};Pn([v({type:Boolean})],es.prototype,"assistant",2);Pn([h()],es.prototype,"ready",2);Pn([h()],es.prototype,"failed",2);es=Pn([T("whatsapp-loader")],es);var _g=Object.defineProperty,Lg=Object.getOwnPropertyDescriptor,Ua=(t,e,i,s)=>{for(var n=s>1?void 0:s?Lg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&_g(e,i,n),n};let tl=null,to=null;const eo=new Set,Ms={get:()=>tl,set(t,e){tl=t,e&&(to=e);for(const i of eo)i()},toggle:()=>to?.toggle(),stop:()=>to?.stop(),subscribe(t){return eo.add(t),()=>eo.delete(t)}};let mn=class extends D{constructor(){super(...arguments),this.compact=!1,this.tick=0,this.rerender=()=>{this.tick++}}connectedCallback(){super.connectedCallback(),this.off=Ms.subscribe(this.rerender)}disconnectedCallback(){this.off?.(),super.disconnectedCallback()}render(){const t=Ms.get();if(!t)return d;const e=t.paused?"Resume recitation":"Pause recitation",i=r`<button type="button" class="qnp-button" aria-label=${e} title=${e} @click=${()=>Ms.toggle()}>
      <sc-icon name=${t.paused?"lucide-play":"lucide-pause"}></sc-icon></button>`;return this.compact?r`<div class="qnp is-compact">${i}</div>`:r`<div class="qnp" role="group" aria-label="Quran recitation">
      <a class="qnp-label" href="#/tools/quran" title="Open the Quran">${ee("quran")?r`<img src=${ee("quran")} alt="" />`:d}<span>${t.label}</span></a>
      ${i}
      <button type="button" class="qnp-button" aria-label="Stop recitation" title="Stop recitation" @click=${()=>Ms.stop()}><sc-icon name="lucide-x"></sc-icon></button>
    </div>`}};Ua([v({type:Boolean})],mn.prototype,"compact",2);Ua([h()],mn.prototype,"tick",2);mn=Ua([T("quran-now-playing")],mn);var Rg=Object.defineProperty,Ng=Object.getOwnPropertyDescriptor,et=(t,e,i,s)=>{for(var n=s>1?void 0:s?Ng(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Rg(e,i,n),n};const An="h-8 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-colors duration-[120ms] disabled:opacity-50 disabled:pointer-events-none",is=`${An} bg-ink text-surface hover:opacity-85`,Zo=`${An} bg-surface text-ink ring-1 ring-line shadow-card hover:bg-hover`,Bg=`${An} text-ink-2 hover:text-[#dc2626] hover:bg-[#dc2626]/10`,Fg=`${An} bg-[#dc2626] text-white hover:bg-[#b91c1c]`,el="h-9 w-full px-3 rounded-lg bg-surface text-sm text-ink ring-1 ring-line placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink/40",io="inline-flex items-center gap-1.5 h-5 px-2 rounded-full text-xs font-medium shrink-0",fn=t=>t.name||t.login;function Ha(t){return new Date(t*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric"})}function bd(t){if(!t)return"";const e=Math.floor((Date.now()/1e3-t)/60);return e<2?"Now":e<60?`${e}m ago`:e<1440?`${Math.floor(e/60)}h ago`:e<1440*7?`${Math.floor(e/1440)}d ago`:Ha(t)}async function vd(t,e,i){const s=await fetch(e,{method:t,headers:{"content-type":"application/json"},body:i===void 0?void 0:JSON.stringify(i)}),n=await s.json().catch(()=>({}));if(!s.ok||!n.member)throw new Error(n.error||"Something went wrong. Try again.");return{member:n.member}}const jg=(t,e)=>vd("PATCH",`/api/members/${encodeURIComponent(t)}`,e).then(i=>i.member);function il(t){return r`<span class="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-hover text-xs font-semibold text-ink">${(t||"?").slice(0,1).toUpperCase()}</span>`}let ss=class extends D{constructor(){super(...arguments),this.data=null,this.failed=!1,this.showRemoved=!1}connectedCallback(){super.connectedCallback(),this.refresh()}async refresh(){try{const t=await fetch("/api/members");if(!t.ok)throw new Error(String(t.status));this.data=await t.json(),this.failed=!1}catch{this.failed=!this.data}}openAdd(){const t=document.createElement("member-add-dialog");t.signInUrl=this.data?.signInUrl||location.origin,t.addEventListener("member-changed",()=>void this.refresh()),document.body.append(t)}openMember(t){const e=document.createElement("member-dialog");e.member=t,e.signInUrl=this.data?.signInUrl||location.origin,e.addEventListener("member-changed",()=>void this.refresh()),document.body.append(e)}renderRow(t){const e=fn(t),i=t.status==="removed",s=!i&&!t.lastSeen,n=()=>this.openMember(t);return r`
      <tr
        class="group cursor-pointer hover:bg-hover focus-visible:bg-hover outline-none"
        tabindex="0"
        @click=${n}
        @keydown=${o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),n())}}
      >
        <td class="py-2.5 pr-3">
          <div class="flex items-center gap-3 min-w-0">
            ${il(e)}
            <div class="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span class="text-sm text-ink truncate group-hover:underline underline-offset-2">${e}</span>
              ${t.name?r`<span class="text-sm text-ink truncate">${t.login}</span>`:d}
            </div>
            ${s?r`<span class="${io} bg-warn/12 text-warn"><span class="w-1.5 h-1.5 rounded-full bg-warn"></span>Not signed in yet</span>`:d}
            ${!i&&t.ai==="off"?r`<span class="${io} bg-ink/6 text-ink-2">AI off</span>`:d}
          </div>
        </td>
        <td class="py-2.5 text-sm text-muted text-right whitespace-nowrap">
          ${i?t.removedAt?Ha(t.removedAt):"":bd(t.lastSeen)}
        </td>
      </tr>
    `}renderTable(t,e){const i=this.data?.owner;return r`
      <div class="mana-card px-4">
        <table class="w-full sm:table-fixed">
          <colgroup><col class="sm:w-[75%]" /><col class="sm:w-[25%]" /></colgroup>
          <thead>
            <tr>
              <th class="pt-3.5 pb-2 text-left text-sm font-semibold text-ink-2">Name</th>
              <th class="pt-3.5 pb-2 text-right text-sm font-semibold text-ink-2">${e?"Last seen":"Removed"}</th>
            </tr>
          </thead>
          <tbody class="[&>tr>td]:border-t-[0.5px] [&>tr>td]:border-line">
            ${e&&i?r`<tr>
                  <td class="py-2.5 pr-3">
                    <div class="flex items-center gap-3 min-w-0">
                      ${il(i.name||i.login)}
                      <div class="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                        <span class="text-sm text-ink truncate">${i.name||i.login}</span>
                        <span class="text-sm text-ink truncate">${i.login}</span>
                      </div>
                      <span class="${io} bg-ink/6 text-ink-2">You</span>
                    </div>
                  </td>
                  <td></td>
                </tr>`:d}
            ${t.map(s=>this.renderRow(s))}
          </tbody>
        </table>
      </div>
    `}render(){const t=this.data?.members??[],e=t.filter(s=>s.status==="active"),i=t.filter(s=>s.status==="removed");return r`
      <div class="flex-1 min-h-0 overflow-y-auto">
        <div class="mx-auto w-full max-w-[58rem] px-4 py-5 space-y-3">
          <div class="flex justify-end">
            <button type="button" class=${is} @click=${()=>this.openAdd()}>
              <sc-icon name="lucide-plus" class="w-4 h-4"></sc-icon>Add member
            </button>
          </div>

          ${this.failed?r`<div class="mana-card px-4 py-3 text-sm text-ink">Couldn't load members. <button type="button" class="underline underline-offset-2" @click=${()=>void this.refresh()}>Try again</button></div>`:this.data?this.renderTable(e,!0):r`<div class="mana-card px-4 py-3"><div class="h-5 rounded bg-hover animate-pulse"></div></div>`}

          ${i.length?r`
                <button type="button" class="text-sm text-muted hover:text-ink px-1" @click=${()=>{this.showRemoved=!this.showRemoved}}>
                  ${this.showRemoved?"Hide removed":`Show ${i.length} removed`}
                </button>
                ${this.showRemoved?this.renderTable(i,!1):d}
              `:d}
        </div>
      </div>
    `}};et([h()],ss.prototype,"data",2);et([h()],ss.prototype,"failed",2);et([h()],ss.prototype,"showRemoved",2);ss=et([T("members-section")],ss);let ae=class extends D{constructor(){super(...arguments),this.signInUrl="",this.email="",this.name="",this.ai=!0,this.busy=!1,this.error="",this.added=null,this.copied=!1}close(){this.busy||this.remove()}firstUpdated(){requestAnimationFrame(()=>this.querySelector("input[name=email]")?.focus())}async submit(){if(!(this.busy||!this.email.trim())){this.busy=!0,this.error="";try{const{member:t}=await vd("POST","/api/members",{email:this.email,name:this.name,ai:this.ai?"on":"off"});this.added=t,this.dispatchEvent(new CustomEvent("member-changed"))}catch(t){this.error=t instanceof Error?t.message:String(t)}finally{this.busy=!1}}}async copyUrl(){try{await navigator.clipboard.writeText(this.signInUrl),this.copied=!0,setTimeout(()=>{this.copied=!1},2e3)}catch{}}renderAdded(t){const e=this.signInUrl.replace(/^https?:\/\//,"");return r`<sc-dialog label="${fn(t)} can sign in now" open @sc-hide=${this.close}>
      <div class="space-y-3 text-sm text-ink">
        <p>Send them this link. They sign in with the Google account for <span class="font-medium">${t.login}</span>.</p>
        <div class="flex items-center gap-2">
          <span class="flex-1 min-w-0 h-9 px-3 inline-flex items-center rounded-lg bg-hover truncate">${e}</span>
          <button type="button" class=${Zo} @click=${()=>void this.copyUrl()}>
            <sc-icon name="lucide-${this.copied?"check":"copy"}" class="w-4 h-4"></sc-icon>${this.copied?"Copied":"Copy"}
          </button>
        </div>
      </div>
      <div slot="footer" class="flex justify-end">
        <button type="button" class=${is} @click=${()=>this.close()}>Done</button>
      </div>
    </sc-dialog>`}render(){if(this.added)return this.renderAdded(this.added);const t=e=>{e.key==="Enter"&&(e.preventDefault(),this.submit())};return r`<sc-dialog label="Add member" open @sc-hide=${this.close}>
      <div class="space-y-4">
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-ink-2">Email</span>
          <input name="email" type="email" autocomplete="off" placeholder="name@gmail.com" class=${el}
            .value=${this.email} @input=${e=>{this.email=e.target.value,this.error=""}} @keydown=${t} />
        </label>
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-ink-2">Name</span>
          <input name="name" type="text" autocomplete="off" placeholder="Optional" class=${el}
            .value=${this.name} @input=${e=>{this.name=e.target.value}} @keydown=${t} />
        </label>
        <div class="flex items-center justify-between gap-4">
          <span class="text-sm text-ink">Uses your AI subscription</span>
          <sc-toggle .checked=${this.ai} @sc-change=${e=>{this.ai=e.detail.checked}}></sc-toggle>
        </div>
        ${this.error?r`<p class="text-sm text-[#dc2626]">${this.error}</p>`:d}
      </div>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${Zo} @click=${()=>this.close()}>Cancel</button>
        <button type="button" class=${is} ?disabled=${this.busy||!this.email.trim()} @click=${()=>void this.submit()}>
          ${this.busy?"Adding…":"Add member"}
        </button>
      </div>
    </sc-dialog>`}};et([v({attribute:!1})],ae.prototype,"signInUrl",2);et([h()],ae.prototype,"email",2);et([h()],ae.prototype,"name",2);et([h()],ae.prototype,"ai",2);et([h()],ae.prototype,"busy",2);et([h()],ae.prototype,"error",2);et([h()],ae.prototype,"added",2);et([h()],ae.prototype,"copied",2);ae=et([T("member-add-dialog")],ae);let Ne=class extends D{constructor(){super(...arguments),this.member=null,this.signInUrl="",this.saving=!1,this.saved=!1,this.error="",this.confirming=!1}close(){this.saving||this.remove()}async save(t){if(!this.member)return!1;this.saving=!0,this.error="";try{return this.member=await jg(this.member.login,t),this.saved=!0,setTimeout(()=>{this.saved=!1},1500),this.dispatchEvent(new CustomEvent("member-changed")),!0}catch(e){return this.error=e instanceof Error?e.message:String(e),!1}finally{this.saving=!1}}saveName(t){const i=t.target.value.trim().replace(/\s+/g," ");!this.member||i===this.member.name||this.save({name:i})}renderConfirm(t){const e=fn(t);return r`<sc-dialog label="Remove ${e}?" open @sc-hide=${()=>{this.confirming=!1}}>
      <p class="text-sm text-ink leading-relaxed">${e} won't be able to sign in on any device. Their notes, goals and chats stay, and adding them back restores everything.</p>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${Zo} autofocus @click=${()=>{this.confirming=!1}}>Cancel</button>
        <button type="button" class=${Fg} ?disabled=${this.saving}
          @click=${async()=>{await this.save({status:"removed"})&&this.remove()}}>
          ${this.saving?"Removing…":"Remove access"}
        </button>
      </div>
    </sc-dialog>`}render(){const t=this.member;if(!t)return d;if(this.confirming)return this.renderConfirm(t);const e=t.status==="removed",i=t.lastSeen?`${bd(t.lastSeen)}${t.lastDoor?` via ${t.lastDoor==="google"?"Google":"Tailscale"}`:""}`:"";return r`<sc-dialog label=${fn(t)} open @sc-hide=${this.close}>
      <div class="space-y-4">
        <dl class="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-3 items-center text-sm">
          <dt class="text-ink-2">Name</dt>
          <dd>
            <input type="text" placeholder="Add a name"
              class="w-full h-8 -mx-2 px-2 rounded-lg bg-transparent text-ink ring-0 hover:ring-1 hover:ring-line focus:ring-2 focus:ring-ink/40 focus:bg-surface focus:outline-none placeholder:text-muted"
              .value=${t.name} ?disabled=${e}
              @blur=${s=>this.saveName(s)}
              @keydown=${s=>{s.key==="Enter"&&s.target.blur()}} />
          </dd>
          <dt class="text-ink-2">Email</dt>
          <dd class="text-ink truncate">${t.login}</dd>
          ${e?d:r`<dt class="text-ink-2">AI</dt>
                <dd class="flex items-center justify-between gap-3">
                  <span class="text-ink">Uses your AI subscription</span>
                  <sc-toggle .checked=${t.ai==="on"} ?disabled=${this.saving}
                    @sc-change=${s=>void this.save({ai:s.detail.checked?"on":"off"})}></sc-toggle>
                </dd>`}
          <dt class="text-ink-2">Last seen</dt>
          <dd class=${i?"text-ink":"text-muted"}>${i||"Not signed in yet"}</dd>
          <dt class="text-ink-2">${e?"Removed":"Added"}</dt>
          <dd class="text-ink">${Ha(e&&t.removedAt?t.removedAt:t.addedAt)}</dd>
        </dl>
        ${this.error?r`<p class="text-sm text-[#dc2626]">${this.error}</p>`:d}
      </div>
      <div slot="footer" class="w-full flex items-center justify-between gap-2">
        ${e?r`<span></span>`:r`<button type="button" class=${Bg} @click=${()=>{this.confirming=!0}}>Remove access</button>`}
        <div class="flex items-center gap-3">
          <span class="text-sm text-muted" aria-live="polite">${this.saving?"Saving…":this.saved?"Saved":""}</span>
          ${e?r`<button type="button" class=${is} ?disabled=${this.saving}
                @click=${async()=>{await this.save({status:"active"})&&this.remove()}}>Restore access</button>`:r`<button type="button" class=${is} @click=${()=>this.close()}>Done</button>`}
        </div>
      </div>
    </sc-dialog>`}};et([v({attribute:!1})],Ne.prototype,"member",2);et([v({attribute:!1})],Ne.prototype,"signInUrl",2);et([h()],Ne.prototype,"saving",2);et([h()],Ne.prototype,"saved",2);et([h()],Ne.prototype,"error",2);et([h()],Ne.prototype,"confirming",2);Ne=et([T("member-dialog")],Ne);const so=3,no=600,oo=1200,ta=3e3,sl=80,ea=1250,Ug=[/\bdelv(e|es|ing)\b/i,/\btapestry\b/i,/\btestament to\b/i,/\b(ever-evolving|fast-paced)\b/i,/\bin today'?s\b/i,/\bgame[- ]?changer\b/i,/\bunlock(s|ing)?\b/i,/\bunleash/i,/\belevate(s|d)?\b/i,/\bseamless(ly)?\b/i,/\brobust\b/i,/\bleverag(e|es|ing)\b/i,/\bharness(es|ing)?\b/i,/\bpivotal\b/i,/\bembark/i,/\brevolutioni[sz]e/i,/\bcutting-edge\b/i,/\bsynerg/i,/\bsupercharge/i,/\bnavigat(e|ing) the\b/i,/\brealm\b/i,/\bhere'?s the thing\b/i,/\blet that sink in\b/i,/\b(it'?s|this is|that'?s) not (just|only|about) [^.\n]{1,50}[,;:]\s*(it'?s|but|this is)\b/i,/\bunpopular opinion\b/i,/\bhot take\b/i,/\bplot twist\b/i,/^the result\?/im,/\bnobody (talks|tells you) about\b/i,/\bwhat nobody tells you\b/i,/\btoday years old\b/i,/\b(thrilled|humbled) to (announce|share)\b/i,/\bread that again\b/i,/\bbuckle up\b/i,/\blet me explain\b/i,/\bthat'?s it\. that'?s the post\b/i,/(^|\n)\s*(agree|thoughts)\?\s*$/i,/\brepost\s*♻/i,/\bfollow me for more\b/i,/\bin der heutigen\b/i,/\bnahtlos/i,/\bbahnbrechend/i,/\brevolutionier/i,/\bgamechanger\b/i];function Hg(t){const e=[];for(const i of Ug){const s=t.match(i);s&&e.push(s[0])}return e}const nl=/https?:\/\/|\bwww\.[a-z]/i;function yd({body:t,firstComment:e,hasImage:i}){const s=[],n=t.trim(),o=n.length,a=n.split(`
`).find(g=>g.trim())??"";s.push(a.length<=sl?{key:"hook",kind:"reach",level:"pass",label:'Opening line lands before "see more"'}:{key:"hook",kind:"reach",level:"warn",label:`Opening line is ${a.length} characters`,detail:`Under ${sl} so it lands before "see more" on a phone.`}),o>ta?s.push({key:"length",level:"fail",label:`${o} characters, over LinkedIn's ${ta}`}):o<no?s.push({key:"length",kind:"style",level:"warn",label:`${o} characters, on the short side`,detail:`Posts that do well run ${no}-${oo}.`}):o>oo?s.push({key:"length",kind:"style",level:"warn",label:`${o} characters, on the long side`,detail:`Posts that do well run ${no}-${oo}.`}):s.push({key:"length",kind:"style",level:"pass",label:`${o} characters`});const l=(e??"").trim();nl.test(n)?s.push({key:"link",kind:"reach",level:"warn",label:"Link in the post",detail:"A link in the body costs 11-36% of reach. Move it to the first comment."}):s.push({key:"link",kind:"reach",level:"pass",label:nl.test(l)?"The link goes in the first comment":"No link in the post"}),i!==void 0&&s.push(i?{key:"image",kind:"reach",level:"pass",label:"Has an image"}:{key:"image",kind:"reach",level:"warn",label:"No image",detail:"Posts with an image stop the scroll more often than text alone."}),l.length>ea&&s.push({key:"comment",level:"fail",label:`First comment is ${l.length} characters, over LinkedIn's ${ea}`});const c=n.match(/(^|\s)#[\p{L}\d_]+/gu)??[];c.length>3&&s.push({key:"hashtags",kind:"style",level:"warn",label:`${c.length} hashtags`,detail:"Three at most; LinkedIn treats them as a nice-to-have."});const u=(n.match(/—| – /g)??[]).length;u&&s.push({key:"dashes",kind:"style",level:"warn",label:`${u} em dash${u===1?"":"es"}`,detail:"A strong AI tell. Use a full stop or a comma."});const p=Hg(n);return p.length&&s.push({key:"ai",kind:"style",level:"warn",label:"Sounds machine-written in places",detail:p.join(", ")}),s}function qg(t,e){return yd({body:t,firstComment:e}).filter(s=>s.level==="fail").map(s=>s.key==="numbers"&&s.detail?`${s.label}: ${s.detail}`:s.label)}var zg=Object.defineProperty,Kg=Object.getOwnPropertyDescriptor,St=(t,e,i,s)=>{for(var n=s>1?void 0:s?Kg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&zg(e,i,n),n};let ol=null;function Wg(){return ol??=fetch("/api/me").then(t=>t.ok?t.json():null).catch(()=>null),ol}const Us="publisher.li_headline",Gg='-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, Cantarell, "Droid Sans", "Apple Color Emoji", "Segoe UI Emoji", Helvetica, Arial, sans-serif',al="rgba(0,0,0,.9)",me="rgba(0,0,0,.6)",Fi={like:We`<path d="M7 10v11H3V10h4Zm2 10.5V10.2l4.6-7.2c.3-.4.8-.6 1.3-.4 1 .3 1.6 1.3 1.4 2.3L15.5 9H20a2 2 0 0 1 2 2.3l-1.3 7.6A2.5 2.5 0 0 1 18.2 21H10a1 1 0 0 1-1-.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,comment:We`<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 9.5h10M7 12.5h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,repost:We`<path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,send:We`<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Zm-11 10 4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>`,chart:We`<rect x="3.5" y="3.5" width="17" height="17" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 16v-4M12 16V8M16 16v-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,more:We`<circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/>`,globe:We`<circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.7 3.8 2.7 6.2S9.8 12.5 8 14.2C6.2 12.5 5.3 10.4 5.3 8S6.2 3.5 8 1.8Z" fill="none" stroke="currentColor" stroke-width="1.2"/>`},Ps=20;function Vg(t){const e=Math.max(0,Date.now()/1e3-t);return e<3600?`${Math.max(1,Math.floor(e/60))}m`:e<86400?`${Math.floor(e/3600)}h`:e<7*86400?`${Math.floor(e/86400)}d`:e<30*86400?`${Math.floor(e/(7*86400))}w`:e<365*86400?`${Math.floor(e/(30*86400))}mo`:`${Math.floor(e/(365*86400))}yr`}let vt=class extends D{constructor(){super(...arguments),this.text="",this.mode="mobile",this.imageUrl=null,this.authorName=null,this.stats=null,this.postedAt=null,this.analyticsUrl=null,this.editable=!1,this.readonly=!1,this.placeholder="",this.maxLength=0,this.expanded=!0,this.truncated=!1,this.me=null}connectedCallback(){super.connectedCallback(),Wg().then(t=>{this.me=t})}willUpdate(t){t.has("mode")&&(this.expanded=!0)}updated(){const t=this.querySelector("textarea[data-li-text]");t&&this.grow(t);const e=this.querySelector("[data-li-text]"),i=!!e&&e.scrollHeight>so*Ps+1;i!==this.truncated&&(this.truncated=i)}grow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}renderEditableText(){return r`
      <div class="relative" style="margin:8px 16px 0 16px;">
        <textarea data-li-text data-grow data-draft-body rows="4"
          class="block w-full resize-none overflow-hidden bg-transparent outline-none border-0 p-0 placeholder:text-[rgba(0,0,0,.4)]"
          style="font:inherit;font-size:14px;line-height:${Ps}px;color:${al};min-height:${so*Ps}px"
          placeholder=${this.placeholder} maxlength=${this.maxLength||d} ?readonly=${this.readonly}
          aria-label="Post text"
          .value=${this.text}
          @input=${t=>this.grow(t.target)}></textarea>
      </div>`}renderHeadline(t){const e=(m.getState().settings[Us]??"").trim();return e?r`<span class="block truncate" style="font-size:${t};line-height:16px;color:${me}">${e}</span>`:d}render(){const t=m.getState().settings,e=this.me,i=(e?t[`user:${e.login}:profile_pic_url`]:"")||(e?.role==="owner"?t["cockpit.profile_pic_url"]:"")||e?.profilePic||"",s=this.authorName||e?.displayName||"You",n=this.mode==="mobile",o=this.expanded?"":`display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${so};overflow:hidden;`,a=n?"...more":"…more",l=[["like","Like"],["comment","Comment"],["repost","Repost"],["send","Send"]],c=r`
      <div style="background:#fff;color:${al};font-family:${Gg};border-radius:8px;box-shadow:0 0 0 1px rgba(140,140,140,.2);overflow:hidden;">
        <div class="flex gap-2" style="padding:12px 16px 0 16px;">
          <span class="shrink-0 rounded-full overflow-hidden grid place-items-center font-semibold" style="width:48px;height:48px;background:#e9e5df;color:${me};font-size:18px">
            ${i?r`<img src=${i} alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover" />`:s.slice(0,1)}
          </span>
          <span class="min-w-0 flex-1">
            <span class="block truncate" style="font-size:14px;line-height:20px;font-weight:600">${s}<span style="font-weight:400;color:${me}"> • You</span></span>
            ${this.renderHeadline("12px")}
            <span class="flex items-center gap-1" style="font-size:12px;line-height:16px;color:${me}">${this.postedAt?Vg(this.postedAt):"now"} •
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">${Fi.globe}</svg></span>
          </span>
          <svg viewBox="0 0 24 24" width="24" height="24" class="shrink-0" style="color:${me}" aria-hidden="true">${Fi.more}</svg>
        </div>
        ${this.editable&&this.expanded?this.renderEditableText():r`
        <div class="relative" style="margin:8px 16px 0 16px;">
          <div data-li-text class="whitespace-pre-wrap break-words" style="font-size:14px;line-height:${Ps}px;${o}">${this.text}</div>
          ${this.truncated&&!this.expanded?r`<button type="button" class="absolute right-0 bottom-0 hover:underline" style="font-size:14px;line-height:20px;color:${me};background:#fff;padding-left:6px;box-shadow:-12px 0 8px #fff"
                @click=${()=>{this.expanded=!0}}>${a}</button>`:d}
        </div>`}
        ${this.expanded&&this.truncated?r`<button type="button" class="hover:underline" style="margin:2px 16px 0 16px;font-size:12px;color:${me}" @click=${()=>{this.expanded=!1}}>show less</button>`:d}
        ${this.imageUrl?r`<img src=${this.imageUrl} alt="" class="w-full block" style="margin-top:8px" />`:r`<div style="height:8px"></div>`}
        ${this.stats?this.renderPostedBar(n):r`
        <div style="margin:0 ${n?16:12}px;border-top:1px solid rgba(0,0,0,.08)"></div>
        <div class="flex ${n?"justify-between":"justify-around"}" style="padding:${n?"6px 20px 10px":"4px 8px"};color:${me}">
          ${l.map(([u,p])=>n?r`<span class="flex flex-col items-center gap-0.5" style="font-size:12px;line-height:16px;font-weight:600">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${Fi[u]}</svg>${p}</span>`:r`<span class="flex items-center gap-1.5 rounded" style="padding:10px 8px;font-size:14px;line-height:20px;font-weight:600">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${Fi[u]}</svg>${p}</span>`)}
        </div>`}
      </div>`;return r`<div class="mx-auto" style="width:${n?390:555}px;max-width:100%">${c}</div>`}renderPostedBar(t){const e=this.stats,i=(s,n,o)=>r`
      <span class="flex items-center gap-1.5" title=${n}>
        <svg viewBox="0 0 24 24" width=${t?18:21} height=${t?18:21} aria-hidden="true">${Fi[s]}</svg>
        <span class="sr-only">${n} </span>${o?.toLocaleString()??"—"}
      </span>`;return r`
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2" style="padding:10px 16px 12px;color:${me};font-size:${t?13:14}px;line-height:20px;font-weight:600">
        <div class="flex items-center ${t?"gap-3":"gap-5"} tabular-nums">
          ${i("like","Reactions",e.reactions)}
          ${i("comment","Comments",e.comments)}
          ${i("chart","Impressions",e.impressions)}
        </div>
        ${this.analyticsUrl?r`<a href=${this.analyticsUrl} target="_blank" rel="noopener" class="ml-auto hover:underline" style="color:#0a66c2">View analytics</a>`:d}
      </div>`}};St([v()],vt.prototype,"text",2);St([v()],vt.prototype,"mode",2);St([v()],vt.prototype,"imageUrl",2);St([v()],vt.prototype,"authorName",2);St([v({attribute:!1})],vt.prototype,"stats",2);St([v({attribute:!1})],vt.prototype,"postedAt",2);St([v()],vt.prototype,"analyticsUrl",2);St([v({type:Boolean})],vt.prototype,"editable",2);St([v({type:Boolean})],vt.prototype,"readonly",2);St([v()],vt.prototype,"placeholder",2);St([v({type:Number})],vt.prototype,"maxLength",2);St([h()],vt.prototype,"expanded",2);St([h()],vt.prototype,"truncated",2);St([h()],vt.prototype,"me",2);vt=St([T("linkedin-preview")],vt);function j(t,e,i={}){t.dispatchEvent(new CustomEvent("publisher-toast",{detail:{text:e,...i},bubbles:!0,composed:!0}))}function Pe(t,e){return new Promise(i=>{const s={...e,resolve:i};t.dispatchEvent(new CustomEvent("publisher-confirm",{detail:s,bubbles:!0,composed:!0})),s.handled||i(!1)})}const Yg=t=>new Date(t*1e3).toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});var Qg=Object.defineProperty,Xg=Object.getOwnPropertyDescriptor,R=(t,e,i,s)=>{for(var n=s>1?void 0:s?Xg(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Qg(e,i,n),n};const yi=(t,e)=>{if(!t)return e;try{return JSON.parse(t)}catch{return e}},Jg=1500,ao=(t,e,i,s,n,o,a)=>JSON.stringify([t.trim(),e,[...i].sort((l,c)=>l-c),s,n.trim(),o,a.trim()]);let O=class extends D{constructor(){super(...arguments),this.draft=null,this.topics=[],this.defaultTopicId=null,this.linkedinConnected=!1,this.webhookConfigured=!1,this.twoCol=!0,this.defaultScheduleAt=null,this.aiWriting=!1,this.improving=!1,this.aiError="",this.backLabel="Drafts",this.authorName=null,this.body="",this.pillar="story",this.aiAngle="",this.startedNew=!1,this.commentOpen=!1,this.verticalId=null,this.proofIds=[],this.hooks=[],this.firstComment="",this.questions=[],this.answers={},this.fixing=!1,this.fixResult=null,this.dirty=!1,this.saveState="idle",this.posting=!1,this.proofs=[],this.mode="desktop",this.postMenu=!1,this.scheduleAt="",this.copiedFor=null,this.leaveBlocked=!1,this.loadedFor=null,this.draftId=null,this.editSeq=0,this.inflight=null,this.autosaveTimer=null,this.synced="",this.superseded=new Set,this.beforeFix=null,this.onVisibility=()=>{document.visibilityState==="hidden"&&this.dirty&&this.flush()},this.onPublisherReference=t=>{const e=t.detail?.text;if(!e)return;const i=Pc(this.body,e),s=this.renderRoot.querySelector("textarea[data-draft-body]");!i||!s||(s.focus({preventScroll:!0}),s.setSelectionRange(i.start,i.end,"forward"),this.scrollReferenceIntoView(s,i.start))},this.menuHost=null,this.menuAnchor=null,this.closeMenu=()=>{this.postMenu=!1},this.onMenuPress=t=>{const e=t.target;e&&(this.menuHost?.contains(e)||this.menuAnchor?.contains(e))||(this.postMenu=!1)},this.onMenuKey=t=>{t.key==="Escape"&&(t.stopPropagation(),this.postMenu=!1,this.menuAnchor?.focus())},this.onMenuScroll=t=>{const e=t.target;e instanceof Node&&this.menuHost?.contains(e)||this.menuHost?.contains(document.activeElement)||(this.postMenu=!1)}}connectedCallback(){super.connectedCallback(),this.loadProofs(),document.addEventListener("visibilitychange",this.onVisibility),document.addEventListener("publisher-reference",this.onPublisherReference)}disconnectedCallback(){super.disconnectedCallback(),this.removeMenu(),document.removeEventListener("visibilitychange",this.onVisibility),document.removeEventListener("publisher-reference",this.onPublisherReference),this.dirty&&this.flush()}scrollReferenceIntoView(t,e){const i=getComputedStyle(t),s=document.createElement("div");s.style.cssText=["position:fixed","left:-10000px","top:0","visibility:hidden","pointer-events:none",`box-sizing:${i.boxSizing}`,`width:${t.getBoundingClientRect().width}px`,`padding:${i.padding}`,`border:${i.border}`,`font:${i.font}`,`letter-spacing:${i.letterSpacing}`,`line-height:${i.lineHeight}`,"white-space:pre-wrap","overflow-wrap:break-word","word-break:break-word"].join(";"),s.append(document.createTextNode(t.value.slice(0,e)));const n=document.createElement("span");n.textContent="​",s.append(n),document.body.append(s);const o=n.offsetTop;s.remove();let a=t.parentElement;for(;a;){const c=getComputedStyle(a).overflowY;if((c==="auto"||c==="scroll")&&a.scrollHeight>a.clientHeight)break;a=a.parentElement}if(!a){t.scrollIntoView({behavior:"smooth",block:"center"});return}const l=t.getBoundingClientRect().top-a.getBoundingClientRect().top+a.scrollTop;a.scrollTo({top:Math.max(0,l+o-a.clientHeight*.32),behavior:"smooth"})}willUpdate(t){if(!t.has("draft"))return;const e=this.draft,i=e?.id??this.draftId??"new";if(i!==this.loadedFor){i==="new"?this.startedNew=!0:this.loadedFor!=="new"&&(this.startedNew=!1),this.loadedFor=i,this.draftId=e?.id??null,this.body=e?.body??"",this.pillar=e?.pillar??"story",this.aiAngle=e?.source_note??"",this.commentOpen=!1,this.verticalId=e?.vertical_id??this.defaultTopicId??this.topics[0]?.id??null,this.proofIds=yi(e?.proof_ids??null,[]),this.hooks=yi(e?.hooks??null,[]),this.firstComment=e?.first_comment??"",this.questions=yi(e?.questions??null,[]),this.answers={},this.fixResult=null,this.beforeFix=null,this.dirty=!1,this.saveState="idle",this.leaveBlocked=!1,this.superseded.clear(),this.synced=e?ao(e.body,e.pillar,this.proofIds,this.hooks,this.firstComment,this.questions,this.aiAngle):"";return}if(!e)return;const s=yi(e.proof_ids,[]),n=yi(e.hooks,[]),o=yi(e.questions??null,[]),a=ao(e.body,e.pillar,s,n,e.first_comment??"",o,e.source_note??"");a===this.synced||this.superseded.has(a)||this.dirty||this.inflight||this.fixing||(e.body!==this.body&&(this.beforeFix={body:this.body,hooks:this.hooks,pillar:this.pillar,questions:this.questions},this.fixResult={reply:"Changed from chat.",changes:[],warnings:[]}),this.aiAngle=e.source_note??"",this.body=e.body,this.pillar=e.pillar,this.proofIds=s,this.hooks=n,this.firstComment=e.first_comment??"",this.questions=o,this.synced=a)}async loadProofs(){try{const t=await fetch("/api/publisher/proofs");t.ok&&(this.proofs=(await t.json()).proofs.filter(e=>e.status==="active"))}catch{}}emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}get linkedProofs(){return this.proofs.filter(t=>this.proofIds.includes(t.id))}get checks(){return yd({body:this.body,proofs:this.linkedProofs,firstComment:this.firstComment,hasImage:this.draftId!=null?!!this.draft?.image_url:void 0})}touched(){this.editSeq++,this.dirty=!0,this.leaveBlocked=!1,this.autosaveTimer&&clearTimeout(this.autosaveTimer),this.autosaveTimer=setTimeout(()=>{this.autosaveTimer=null,this.autosave()},Jg)}async autosave(){const t=this.draftId!=null&&this.dirty;await this.flush()&&t&&!this.dirty&&j(this,"Saved")}edit(t){this.body=t,this.fixResult=null,this.beforeFix=null,this.touched()}async fix(t=[]){if(this.fixing||!this.body.trim())return;if(!await this.flush()||this.draftId==null){j(this,"Couldn't save the post first. Try again.",{tone:"error"});return}const e=this.draftId,i=this.body;this.fixing=!0;try{const s=await this.patch(e,{action:"fix",...t.length?{answers:t}:{}}),n=await s.json().catch(()=>({}));if(!s.ok||typeof n.body!="string"){j(this,n.error||"Mana's rewrite didn't come back. Try again.",{tone:"error"});return}if(this.draftId!==e||this.body!==i)return;this.beforeFix={body:this.body,hooks:this.hooks,pillar:this.pillar,questions:this.questions},this.body=n.body,this.hooks=n.hooks??[],n.format&&(!this.draft||this.draft.status==="draft"||this.draft.status==="approved")&&(this.pillar=n.format),this.questions=n.questions??[],this.answers={},this.fixResult={reply:n.reply??"",changes:n.changes??[],warnings:n.warnings??[]},this.touched(),await this.flush()&&this.emit("improved",{id:e,image:n.image??""})}catch{j(this,"No answer from the cockpit. Try again.",{tone:"error"})}finally{this.fixing=!1}}undoFix(){const t=this.beforeFix;t&&(this.body=t.body,this.hooks=t.hooks,this.pillar=t.pillar,this.questions=t.questions,this.beforeFix=null,this.fixResult=null,this.touched(),j(this,"Back to the version before Fix it"))}addAnswers(){const t=this.questions.map((e,i)=>({question:e,answer:(this.answers[i]??"").trim()})).filter(e=>e.answer);t.length&&this.fix(t)}dismissQuestions(){this.questions=[],this.answers={},this.touched()}swapHook(t){const e=this.body.split(`
`),i=e.findIndex(o=>o.trim()),s=i>=0?e[i]:"";i>=0?e[i]=t:e.unshift(t),this.body=e.join(`
`);const n=this.hooks.filter(o=>o!==t);this.hooks=s.trim()?[s,...n].slice(0,3):n,this.touched()}async flush(){for(this.autosaveTimer&&(clearTimeout(this.autosaveTimer),this.autosaveTimer=null);this.inflight;)await this.inflight;if(!this.dirty)return!0;this.inflight=this.saveOnce();try{return await this.inflight}finally{this.inflight=null}}async saveOnce(){const t=this.editSeq,e=this.body.trim();if(!e||this.verticalId==null)return!0;const i=ao(e,this.pillar,this.proofIds,this.hooks,this.firstComment,this.questions,this.aiAngle),s={body:e,source_note:this.aiAngle.trim()||null,pillar:this.pillar,proof_ids:this.proofIds,hooks:this.hooks,first_comment:this.firstComment.trim(),questions:this.questions};this.saveState="saving";try{const n=this.draftId==null,o=n?await fetch("/api/publisher/draft",{method:"POST",headers:{"content-type":"application/json"},keepalive:!0,body:JSON.stringify({verticalId:this.verticalId,...s})}):await fetch(`/api/publisher/drafts/${this.draftId}`,{method:"PATCH",headers:{"content-type":"application/json"},keepalive:!0,body:JSON.stringify(s)});if(!o.ok)throw new Error(String(o.status));if(n){const{id:a}=await o.json();this.draftId=a,this.loadedFor=a}return this.synced&&this.synced!==i&&this.superseded.add(this.synced),this.synced=i,this.editSeq===t&&(this.dirty=!1),this.saveState="idle",n&&(this.emit("opened",{id:this.draftId}),this.emit("changed")),!0}catch{return this.saveState="error",!1}}async beforeClose(){return await this.flush()||this.leaveBlocked?!0:(this.leaveBlocked=!0,!1)}get blockers(){return qg(this.body,this.firstComment)}patch(t,e){return fetch(`/api/publisher/drafts/${t}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)})}async act(t,e){this.postMenu=!1;const i=this.blockers;if(t==="publish"){if(i.length){await Pe(this,{title:"This post can't go out yet",body:"Fix these first:",items:i});return}if(!await Pe(this,{title:this.linkedinConnected?"Post to LinkedIn now?":"Post through n8n now?",body:this.linkedinConnected?"It goes out as soon as you confirm, with its image and first comment.":"The n8n webhook posts the text only, without the image.",confirm:"Post now",tone:"primary"}))return}if(t==="schedule"&&i.length&&!await Pe(this,{title:"Some checks still fail",body:"It's scheduled, but it won't post until these are fixed:",items:i,confirm:"Schedule anyway",tone:"warning"}))return;if(!await this.flush()||this.draftId==null){j(this,"Couldn't save the post first. Try again.",{tone:"error"});return}const s=this.draftId,n={status:this.draft?.status??"draft",scheduledAt:this.draft?.scheduled_at??null};this.postMenu=!1,t==="publish"&&(this.posting=!0);let o;try{o=await this.patch(s,{action:t,...e?{at:e}:{}})}catch{this.posting=!1,j(this,"No answer from the cockpit. Check Published before trying again.",{tone:"error"}),this.emit("changed");return}this.posting=!1;const a=await o.json().catch(()=>({}));if(!o.ok){a.reasons?.length?await Pe(this,{title:a.error??"Not posted",items:a.reasons}):j(this,a.error||"That didn't work. Try again.",{tone:"error"}),this.emit("changed");return}const l=this.closest("publisher-section"),c={label:"Undo",run:()=>void this.restore(l,s,n)};t==="schedule"&&e?(j(this,`Scheduled for ${Yg(e)}`,{action:c}),this.emit("moved",{stage:"scheduled"})):t==="publish"?a.status==="posted"?(j(this,a.commentError?"Posted. The first comment didn't go up; the notification has it.":"Posted to LinkedIn"),this.emit("moved",{stage:"posted"})):(j(this,"Mana can't post it. Copy it to LinkedIn by hand, then tap I posted it."),this.emit("changed")):t==="discard"?(j(this,"Draft deleted",{action:c}),this.emit("moved",{stage:"draft"})):t==="mark-posted"?(j(this,"Marked as posted"),this.emit("moved",{stage:"posted"})):this.emit("changed")}async restore(t,e,i){const s=i.scheduledAt?{action:"schedule",at:i.scheduledAt}:{action:"reopen"},n=await this.patch(e,s),o=i.scheduledAt?"scheduled":"draft",a=t??this;n.ok||j(a,(await n.json().catch(()=>({}))).error||"Couldn't undo that.",{tone:"error"}),a.dispatchEvent(new CustomEvent("publisher-refresh",{detail:{stage:n.ok?o:void 0},bubbles:!0,composed:!0}))}openPostMenu(t){if(this.menuAnchor=t.currentTarget,!this.scheduleAt){const e=this.defaultScheduleAt&&this.defaultScheduleAt*1e3>Date.now()+6e4?new Date(this.defaultScheduleAt*1e3):null,i=e??new Date(Date.now()+864e5);e||i.setHours(9,0,0,0);const s=n=>String(n).padStart(2,"0");this.scheduleAt=`${i.getFullYear()}-${s(i.getMonth()+1)}-${s(i.getDate())}T${s(i.getHours())}:${s(i.getMinutes())}`}this.postMenu=!this.postMenu}updated(){this.renderRoot.querySelectorAll("textarea[data-grow]").forEach(t=>this.growTextarea(t)),this.postMenu?(this.menuHost||(this.menuHost=document.createElement("div"),document.body.appendChild(this.menuHost),document.addEventListener("pointerdown",this.onMenuPress,!0),document.addEventListener("keydown",this.onMenuKey,!0),window.addEventListener("scroll",this.onMenuScroll,!0),window.addEventListener("resize",this.closeMenu)),at(this.renderPostMenu(),this.menuHost,{host:this}),this.placeMenu()):this.menuHost&&this.removeMenu()}growTextarea(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}removeMenu(){document.removeEventListener("pointerdown",this.onMenuPress,!0),document.removeEventListener("keydown",this.onMenuKey,!0),window.removeEventListener("scroll",this.onMenuScroll,!0),window.removeEventListener("resize",this.closeMenu),this.menuHost&&(at(d,this.menuHost),this.menuHost.remove()),this.menuHost=null}placeMenu(){const t=this.menuHost?.firstElementChild;if(!t||!this.menuAnchor)return;const e=this.menuAnchor.getBoundingClientRect(),i=this.getBoundingClientRect(),s=8,n=Math.max(i.left,0)+s,o=Math.min(i.right,window.innerWidth)-s,a=Math.max(220,Math.min(320,o-n));t.style.width=`${a}px`,t.style.left=`${Math.max(n,Math.min(e.right-a,o-a))}px`;const l=t.offsetHeight,c=window.innerHeight-e.bottom-s,u=l<=c||c>=e.top-s,p=u?e.bottom+4:Math.max(s,e.top-4-l);t.style.top=`${p}px`,t.style.maxHeight=`${Math.max(160,u?c:e.top-s-4)}px`}renderPostMenu(){const t=Date.now()/1e3,e=this.scheduleAt?Math.floor(new Date(this.scheduleAt).getTime()/1e3):0,i=l=>{const c=new Date;return c.setDate(c.getDate()+l),c.setHours(9,0,0,0),Math.floor(c.getTime()/1e3)},s=(8-new Date().getDay())%7||7,n=[];this.defaultScheduleAt&&this.defaultScheduleAt>t+60&&n.push({label:"Next free slot",at:this.defaultScheduleAt}),n.push({label:"Tomorrow morning",at:i(1)}),s>1&&n.push({label:"Monday morning",at:i(s)});const o=new Set,a=l=>new Date(l*1e3).toLocaleString(void 0,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});return r`
      <div class="fixed z-[1000] p-1.5 rounded-xl border border-line bg-surface shadow-lg overflow-y-auto" role="dialog" aria-label="Schedule post">
        ${n.filter(l=>!o.has(l.at)&&o.add(l.at)).map(l=>r`
          <button type="button" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-hover" @click=${()=>void this.act("schedule",l.at)}>
            <span class="flex-1 text-sm text-ink">${l.label}</span>
            <span class="text-[12px] text-muted tabular-nums">${a(l.at)}</span>
          </button>`)}
        <div class="mx-3 my-1.5 border-t border-line/60"></div>
        <div class="px-3 pt-1 pb-2 space-y-2">
          <span class="block text-[12px] text-muted">Pick a date and time</span>
          <div class="flex items-center gap-2">
            <mana-date-picker label="Post on" class="flex-1 min-w-0" field-class="w-full px-2 py-1.5 text-[13px] bg-bg border border-line rounded-lg"
              .value=${this.scheduleAt.slice(0,10)} @change=${l=>{this.scheduleAt=`${l.target.value}T${this.scheduleAt.slice(11,16)||"09:00"}`}}></mana-date-picker>
            <input type="time" aria-label="Post at" class="w-[6.5rem] px-2 py-1.5 text-[13px] bg-bg border border-line rounded-lg text-ink"
              .value=${this.scheduleAt.slice(11,16)} @input=${l=>{const c=l.target.value;c&&(this.scheduleAt=`${this.scheduleAt.slice(0,10)}T${c}`)}} />
          </div>
          <button type="button" class="w-full py-1.5 text-[13px] rounded-lg bg-accent text-white font-medium hover:brightness-105 ${e>t?"":"opacity-40 pointer-events-none"}"
            @click=${()=>void this.act("schedule",e)}>Schedule</button>
          ${this.linkedinConnected?d:r`<p class="text-[11px] text-muted">${this.webhookConfigured?"Goes out through n8n, text only.":"Connect LinkedIn so it goes out on its own."}</p>`}
        </div>
      </div>`}async copyAndOpen(){window.open("https://www.linkedin.com/feed/?shareActive=true","_blank","noopener"),await this.copy(),this.copiedFor=this.draftId}async copy(){try{await navigator.clipboard.writeText(this.body),j(this,this.firstComment.trim()?"Copied. The first comment is below the text.":"Copied")}catch{j(this,"Couldn't copy. Select the text and copy it by hand.",{tone:"error"})}}renderSaveState(){return this.saveState==="error"?r`<span class="inline-flex items-center gap-2 text-[11px] text-red-600">Couldn't save
        <button type="button" class="font-medium text-ink hover:underline" @click=${()=>void this.flush()}>Retry</button>
        ${this.leaveBlocked?r`<button type="button" class="text-muted hover:text-ink hover:underline" @click=${()=>this.emit("force-close")}>Leave without saving</button>`:d}</span>`:d}get statusNow(){const t=this.draft,e=t?.status==="approved"&&t.scheduled_at?t.scheduled_at:null;return{status:t?.status==="approved"&&!e?"draft":t?.status??"draft",scheduled:e}}renderHeader(){this.draft;const{status:t,scheduled:e}=this.statusNow,i=e?`Scheduled ${new Date(e*1e3).toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"})}`:t==="posting"?"Posting…":t==="posted"?"Published":t==="draft"?"Draft":"Discarded";return r`
      <div class="shrink-0 px-3 pt-3">
        <div class="relative flex flex-wrap items-center gap-2 px-4 py-3 w-full mx-auto max-w-[40rem] mana-card">
          <button type="button" class="flex items-center h-7 pl-0.5 pr-1.5 -ml-1 rounded-lg text-sm text-accent hover:bg-hover"
            @click=${()=>this.emit("close")}><sc-icon name="lucide-chevron-left" class="w-4 h-4"></sc-icon>${this.backLabel}</button>
          <span class="flex-1"></span>
          ${this.renderSaveState()}
          <span class="text-[11px] px-2 py-0.5 rounded-full font-medium ${e||t==="posting"?"bg-accent-soft text-accent":"bg-line text-muted"}">${i}</span>
        </div>
      </div>`}renderActions(){const{status:t,scheduled:e}=this.statusNow;if(this.posting)return r`<p class="flex items-center justify-end gap-1.5 text-[12px] text-ink">
      <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Posting…</p>`;if(this.draftId==null||t!=="draft"&&!e)return d;const i=this.linkedinConnected||this.webhookConfigured,s="inline-flex items-center gap-1 px-3 py-1.5 text-[13px] rounded-lg border border-line text-ink hover:bg-hover",n="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] rounded-lg bg-accent text-white font-medium hover:brightness-105";return r`
      <div class="flex flex-wrap items-center justify-end gap-2">
        ${e?r`<button type="button" class="text-[12px] text-muted hover:text-ink px-1 mr-auto" @click=${()=>void this.act("unschedule")}>Unschedule</button>`:r`<button type="button" class="mr-auto px-3 py-1.5 text-[13px] rounded-lg border border-line text-muted hover:text-red-600 hover:border-red-600/60" @click=${()=>void this.act("discard")}>Delete draft</button>`}
        <button type="button" class=${s} aria-haspopup="dialog" aria-expanded=${this.postMenu}
          @click=${o=>this.openPostMenu(o)}><sc-icon name="lucide-clock" class="w-3.5 h-3.5"></sc-icon>${e?"Reschedule":"Schedule"}</button>
        ${i?r`<button type="button" class=${n} @click=${()=>void this.act("publish")}><sc-icon name="lucide-send" class="w-3.5 h-3.5"></sc-icon>Post now</button>`:this.copiedFor===this.draftId?r`<button type="button" class=${n} @click=${()=>void this.act("mark-posted")}><sc-icon name="lucide-check" class="w-3.5 h-3.5"></sc-icon>I posted it</button>`:r`<button type="button" class=${n} title="Copies the text and opens LinkedIn"
                @click=${()=>void this.copyAndOpen()}><sc-icon name="lucide-copy" class="w-3.5 h-3.5"></sc-icon>Copy and open LinkedIn</button>`}
      </div>`}renderChecks(){const t=this.checks.filter(e=>e.level==="fail");return t.length?r`
      <section class="rounded-xl border border-red-500/40 bg-surface px-3 py-2.5 space-y-1.5">
        <h4 class="text-[12px] font-semibold text-red-600">Before it can go out</h4>
        ${t.map(e=>r`<div class="text-[12px] leading-snug">
          <p class="text-ink">${e.label}</p>
          ${e.detail?r`<p class="text-[11px] text-muted whitespace-pre-wrap">${e.detail}</p>`:d}
        </div>`)}
      </section>`:d}renderFix(){const t=this.fixResult;return r`
      ${this.fixing||this.improving?r`<p class="flex items-center gap-2 px-1 text-[11px] text-ink">
          <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>
          Mana is looking at strong posts on this and rewriting yours. About two minutes.</p>`:d}
      ${t?r`
        <section class="rounded-xl border border-accent/40 bg-surface px-3 py-2.5 space-y-2">
          <div class="flex items-center gap-2">
            <h4 class="flex-1 flex items-center gap-1.5 text-[12px] font-semibold text-ink"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5 text-accent"></sc-icon>Mana</h4>
            <button type="button" class="text-[12px] font-medium text-accent hover:underline" @click=${()=>this.undoFix()}>Undo</button>
          </div>
          ${t.reply?r`<p class="text-[13px] text-ink leading-relaxed whitespace-pre-wrap">${t.reply}</p>`:d}
          ${t.changes.length?r`<div class="space-y-0.5">
            <p class="text-[11px] font-semibold text-muted">What I changed</p>
            ${t.changes.map(e=>r`<p class="text-[12px] text-muted leading-snug">· ${e}</p>`)}
          </div>`:d}
          ${t.warnings.map(e=>r`<p class="text-[12px] text-amber-600 leading-snug">! ${e}</p>`)}
        </section>`:d}
      ${this.questions.length?this.renderQuestions():d}`}renderQuestions(){const t=this.questions.some((e,i)=>(this.answers[i]??"").trim());return r`
      <section class="rounded-xl border border-accent/40 bg-surface px-3 py-2.5 space-y-2">
        <div class="flex items-center gap-2">
          <h4 class="flex-1 text-[12px] font-semibold text-ink">Mana needs from you</h4>
          <button type="button" class="text-[11px] text-muted hover:text-ink" ?disabled=${this.fixing} @click=${()=>this.dismissQuestions()}>Dismiss</button>
        </div>
        <p class="text-[11px] text-muted leading-snug">Answer any of these and Mana works them in. It won't guess them.</p>
        ${this.questions.map((e,i)=>r`
          <label class="block text-[12px] text-ink leading-snug">${e}
            <input type="text" class="mt-1 w-full px-2.5 py-1.5 text-[12px] bg-bg border border-line rounded-lg focus:outline-none focus:border-ink text-ink"
              ?disabled=${this.fixing} .value=${this.answers[i]??""}
              @input=${s=>{this.answers={...this.answers,[i]:s.target.value}}}
              @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),this.addAnswers())}} /></label>`)}
        <button type="button" class="px-3 py-1.5 text-[12px] rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium disabled:opacity-40 disabled:pointer-events-none"
          ?disabled=${!t||this.fixing} @click=${()=>this.addAnswers()}>Add to post</button>
      </section>`}renderAiStart(){const t=this.aiWriting,e=this.draftId==null&&!this.body.trim(),i=!this.draft||this.draft.status==="draft"||this.draft.status==="approved",s=()=>{t||this.verticalId==null||!e||this.emit("ai-draft",{topicId:this.verticalId,angle:this.aiAngle})};return r`
      <div class="space-y-1.5">
        <!-- The subject box only starts a new post: Write it needs to know what to write about. An open draft
             already says what it's about (2026-12-06: "we don't need a what's it about box"). -->
        ${this.startedNew?r`<div class="flex items-center gap-2">
          <input type="text" class="flex-1 min-w-0 px-3 py-2 text-[15px] font-semibold bg-surface border border-line rounded-xl focus:outline-none focus:border-ink text-ink placeholder:font-normal"
            placeholder="What's it about?" aria-label="Title" ?disabled=${t} ?readonly=${!i}
            .value=${this.aiAngle}
            @input=${n=>{this.aiAngle=n.target.value,this.draftId!=null&&this.touched()}}
            @keydown=${n=>{n.key==="Enter"&&(n.preventDefault(),s())}} />
          ${e&&!t?r`<button type="button" class="shrink-0 inline-flex items-center gap-1 px-3 py-2 text-sm rounded-xl border border-accent text-accent hover:bg-accent/10 font-medium ${this.verticalId==null?"opacity-40 pointer-events-none":""}"
                title="Mana writes the post from the title" @click=${s}><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon> Write it</button>`:d}
        </div>`:d}
        ${t?r`<p class="flex items-center gap-2 px-1 text-xs text-ink">
            <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Mana is writing it. About two minutes.</p>`:d}
        ${this.aiError&&e?r`<p class="px-1 text-[11px] text-red-600">The draft didn't come back: ${this.aiError}</p>`:d}
      </div>`}renderImprove(){if(!(!this.draft||this.draft.status==="draft"||this.draft.status==="approved")||!this.body.trim()||this.aiWriting)return d;const e=!this.fixing&&!this.improving;return r`<button type="button" class="inline-flex items-center gap-1 h-7 px-2 text-[12px] font-medium rounded-lg text-accent hover:bg-accent-soft disabled:opacity-40 disabled:pointer-events-none"
      ?disabled=${!e} title="Mana rewrites this into a post worth reading, in your voice. You can undo it."
      @click=${()=>void this.fix()}><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon> Improve</button>`}render(){const t=this.draft,e=!t||t.status==="draft"?this.hooks:[],i=!t||t.status==="draft"||t.status==="approved",s=this.posting||this.draftId!=null&&(this.statusNow.status==="draft"||!!this.statusNow.scheduled),n=r`
      <section class="min-w-0 mana-card p-3 space-y-3">
        ${this.renderAiStart()}
        <div class="flex items-center gap-1">
          ${["desktop","mobile"].map(a=>r`<button type="button"
            class="px-2.5 py-1 text-[11px] rounded-full ${this.mode===a?"bg-hover text-ink font-medium":"text-muted hover:text-ink"}"
            @click=${()=>{this.mode=a}}>${a==="mobile"?"Phone":"Desktop"}</button>`)}
          <span class="flex-1"></span>
          ${this.renderImprove()}
        </div>
        <linkedin-preview editable .text=${this.body} .mode=${this.mode} .imageUrl=${t?.image_url??null} .authorName=${this.authorName}
          .placeholder=${"Hook first. One line that makes them need the second."} .maxLength=${ta}
          .readonly=${!i||this.aiWriting||this.fixing||this.improving}
          @input=${a=>{const l=a.target;l.matches?.("textarea[data-draft-body]")&&this.edit(l.value)}}
          @keydown=${a=>{(a.metaKey||a.ctrlKey)&&a.key==="s"&&(a.preventDefault(),this.flush())}}></linkedin-preview>
      </section>`,o=r`
      <section class="space-y-3 min-w-0 mana-card p-4">
        ${i&&this.body.trim()?this.renderFix():d}
        ${this.commentOpen||this.firstComment.trim()?r`<label class="block text-[12px] text-muted">First comment (links go here)
          <textarea data-grow class="mt-1 w-full min-h-[3.25rem] overflow-hidden px-3 py-2 text-sm bg-surface border border-line rounded-xl resize-none focus:outline-none focus:border-ink leading-relaxed text-ink"
            placeholder=${this.linkedinConnected?"Mana posts it as a comment right after the post":"Shown with the post, to add as the first comment"}
            ?readonly=${!i}
            maxlength=${ea}
            .value=${this.firstComment}
            @input=${a=>{const l=a.target;this.growTextarea(l),this.firstComment=l.value,this.touched()}}></textarea></label>`:i?r`<button type="button" class="text-[12px] text-muted hover:text-ink"
              @click=${()=>{this.commentOpen=!0,this.updateComplete.then(()=>this.querySelector("label textarea")?.focus())}}>+ First comment</button>`:d}
        ${e.length?r`<div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] text-muted/70 font-semibold">Other hooks</span>
              ${e.map(a=>r`<button type="button" title=${a}
                class="max-w-full truncate px-2 py-0.5 text-[11px] rounded-full border border-line text-muted hover:text-ink hover:border-ink"
                @click=${()=>this.swapHook(a)}>${a}</button>`)}
            </div>`:d}
        ${this.renderChecks()}
        ${t&&this.renderImage?this.renderImage(t):d}
      </section>`;return r`
      <div class="flex flex-col flex-1 min-h-0">
        ${this.renderHeader()}
        <div class="flex-1 min-h-0 overflow-y-auto p-3 pb-24" style="scrollbar-gutter:stable both-edges">
          <div class="mx-auto max-w-[40rem] space-y-3">${n}${o}${s?r`<div class="mana-card px-4 py-3">${this.renderActions()}</div>`:d}</div>
        </div>
      </div>`}};R([v({attribute:!1})],O.prototype,"draft",2);R([v({attribute:!1})],O.prototype,"topics",2);R([v({attribute:!1})],O.prototype,"defaultTopicId",2);R([v({type:Boolean})],O.prototype,"linkedinConnected",2);R([v({type:Boolean})],O.prototype,"webhookConfigured",2);R([v({type:Boolean})],O.prototype,"twoCol",2);R([v({attribute:!1})],O.prototype,"defaultScheduleAt",2);R([v({attribute:!1})],O.prototype,"renderImage",2);R([v({type:Boolean})],O.prototype,"aiWriting",2);R([v({type:Boolean})],O.prototype,"improving",2);R([v()],O.prototype,"aiError",2);R([v()],O.prototype,"backLabel",2);R([v()],O.prototype,"authorName",2);R([h()],O.prototype,"body",2);R([h()],O.prototype,"pillar",2);R([h()],O.prototype,"aiAngle",2);R([h()],O.prototype,"startedNew",2);R([h()],O.prototype,"commentOpen",2);R([h()],O.prototype,"verticalId",2);R([h()],O.prototype,"proofIds",2);R([h()],O.prototype,"hooks",2);R([h()],O.prototype,"firstComment",2);R([h()],O.prototype,"questions",2);R([h()],O.prototype,"answers",2);R([h()],O.prototype,"fixing",2);R([h()],O.prototype,"fixResult",2);R([h()],O.prototype,"dirty",2);R([h()],O.prototype,"saveState",2);R([h()],O.prototype,"posting",2);R([h()],O.prototype,"proofs",2);R([h()],O.prototype,"mode",2);R([h()],O.prototype,"postMenu",2);R([h()],O.prototype,"scheduleAt",2);R([h()],O.prototype,"copiedFor",2);R([h()],O.prototype,"leaveBlocked",2);O=R([T("publisher-editor")],O);var Zg=Object.defineProperty,tb=Object.getOwnPropertyDescriptor,E=(t,e,i,s)=>{for(var n=s>1?void 0:s?tb(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Zg(e,i,n),n};const rl="mana.publisher.copy",eb=640,ll=176,cl=400,As=224,ot=(t,e="w-4 h-4")=>r`<sc-icon name="lucide-${t}" class=${e}></sc-icon>`,ro=[{key:"draft",label:"Drafts",icon:"file-text"},{key:"scheduled",label:"Scheduled",icon:"clock"},{key:"posted",label:"Published",icon:"send"}];function dl(t){return t.status==="posting"?"scheduled":t.status==="approved"?t.scheduled_at?"scheduled":"draft":t.status==="draft"||t.status==="posted"?t.status:null}const lo=()=>Math.floor(Date.now()/1e3),ib=t=>new Date(t*1e3).toLocaleString(void 0,{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),co=["impressions","reactions","comments"],ho={proof:"Case study",teach:"How-to",take:"Opinion",story:"Story"},Jt=t=>t.format==="yt_script",ji=[{key:"name",q:"Name this topic.",hint:'Shows in the sidebar, e.g. "Voice agents" or "EDU APAC"',required:!0},{key:"audience",q:"Who are you writing for?",hint:"People, interests or roles, e.g. clinic owners in DACH who still book by phone",required:!0},{key:"goal",q:"What should posting about this get you?",hint:'One concrete outcome, e.g. "2 demo calls a month"',required:!1}],hl={name:"",goal:"",audience:"",offer:"",opinions:"",cta:"",extra:""};function ul(t,e=Date.now()){const i=Math.floor((e-t*1e3)/36e5);if(i<1)return"now";if(i<24)return`${i}h`;if(i<192)return`${Math.floor(i/24)}d`;const s=new Date(t*1e3);return s.toLocaleDateString(void 0,s.getFullYear()===new Date(e).getFullYear()?{month:"short",day:"numeric"}:{month:"short",day:"numeric",year:"numeric"})}const uo=4;function sb(t){if(!t)return[];if(!t.trim().startsWith("["))return[t];try{const e=JSON.parse(t);return Array.isArray(e)?e.filter(i=>typeof i=="string"):[]}catch{return[]}}let C=class extends D{constructor(){super(...arguments),this.chatOpen=!1,this.verticals=[],this.drafts=[],this.webhookConfigured=!1,this.linkedinConfigured=!1,this.loading=!0,this.fromCopy=!1,this.activeVerticalId=(()=>{try{const t=Number(localStorage.getItem("cockpit.publisher_vertical"));return Number.isFinite(t)&&t>0?t:null}catch{return null}})(),this.draftSort=null,this.stage="draft",this.view="queue",this.postId=null,this.wizardFrom="queue",this.wide=!0,this.navOpen=!1,this.navWidth=(()=>{try{const t=Number(localStorage.getItem("cockpit.publisher_nav_width"));return t>=ll&&t<=cl?t:As}catch{return As}})(),this.navHidden=(()=>{try{return localStorage.getItem("cockpit.publisher_nav_hidden")==="1"}catch{return!1}})(),this.wizardEditId=null,this.wizardStep=0,this.wizard={...hl},this.wizardLang="de",this.wizardFormality="du",this.langOther=!1,this.editPostsPerWeek=4,this.editImageDna="",this.editImageRefs=[],this.imaging=[],this.improving=[],this.imageErrors={},this.toldImageErrors=new Set,this.started=!1,this.imagePromptFor={},this.describingFor=null,this.libraryFor=null,this.saving=!1,this.editingId=null,this.editBody="",this.composing=!1,this.editorId=null,this.createdId=null,this.twoCol=!0,this.aiTopicId=null,this.aiStartedAt=null,this.aiError="",this.generating=!1,this.genStartedAt=null,this.genTicker=null,this.webhookUrl="",this.webhookSecret="",this.linkedinToken="",this.linkedin=null,this.liClientId="",this.liClientSecret="",this.liSaving=!1,this.showLegacy=!1,this.postUrlForId=null,this.postUrlDraft="",this.syncingId=null,this.copiedId=null,this.researchOpenId=null,this.toastMsg=null,this.toastTimer=null,this.ask=null,this.insights=null,this.resultsRange="all",this.postPreviewMode="desktop",this.metricsForId=null,this.metricsDraft={impressions:"",reactions:"",comments:""},this.poll=null,this.topicDrag=new ud(this,{type:"text/x-publisher-topic",onReorder:(t,e)=>this.reorderTopic(t,e)}),this.dirtyFields=new Set,this.onToast=t=>{t.stopPropagation(),this.toastMsg=t.detail,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastMsg=null},this.toastMsg.action?8e3:5e3)},this.onConfirm=t=>{t.stopPropagation();const e=t.detail;e.handled=!0,this.ask?.resolve(!1),this.ask=e,this.updateComplete.then(()=>requestAnimationFrame(()=>this.querySelector("[data-dialog-default]")?.focus()))},this.onNotifNavigate=t=>{t.detail?.mode==="publisher"&&(this.view==="editor"||this.view==="wizard"||this.openResults())},this.onOutsideChange=()=>{this.refresh()},this.onRefreshRequest=t=>{const e=t.detail?.stage;e&&this.view==="queue"&&this.setStage(e),this.refresh()},this.topicSaveTimer=null,this.viewKey="",this.insightsFor=""}connectedCallback(){super.connectedCallback(),this.paintSavedCopy(),this.refresh(),this.resizeObs=new ResizeObserver(()=>{const t=this.clientWidth>=eb;t!==this.wide&&(this.wide=t);const e=this.clientWidth>=1100;e!==this.twoCol&&(this.twoCol=e)}),this.resizeObs.observe(this),this.addEventListener("publisher-toast",this.onToast),this.addEventListener("publisher-confirm",this.onConfirm),this.viewKey="",this.addEventListener("publisher-refresh",this.onRefreshRequest),document.addEventListener("notif-navigate",this.onNotifNavigate),document.addEventListener("ops-event",this.onOutsideChange),document.addEventListener("publisher-live",this.onOutsideChange),this.poll=setInterval(()=>{const t=this.view==="queue"&&this.editingId===null&&this.metricsForId===null&&this.postUrlForId===null&&!this.composing&&!this.topicDrag.active,e=this.view==="wizard"&&this.wizardEditId!=null,i=this.aiStartedAt!==null,s=this.imaging.length>0||this.improving.length>0;(t||e||i||s)&&this.refresh()},5e3)}disconnectedCallback(){super.disconnectedCallback(),this.flushTopicSave(),this.poll&&clearInterval(this.poll),this.genTicker&&clearInterval(this.genTicker),this.resizeObs?.disconnect(),this.removeEventListener("publisher-toast",this.onToast),this.removeEventListener("publisher-confirm",this.onConfirm),this.removeEventListener("publisher-refresh",this.onRefreshRequest),document.removeEventListener("notif-navigate",this.onNotifNavigate),document.removeEventListener("ops-event",this.onOutsideChange),document.removeEventListener("publisher-live",this.onOutsideChange),this.toastTimer&&clearTimeout(this.toastTimer),this.ask?.resolve(!1)}answer(t){const e=this.ask;this.ask=null,e?.resolve(t)}renderToast(){const t=this.toastMsg;return t?r`
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 w-max max-w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2 rounded-xl ${t.tone==="error"?"bg-red-600":"bg-ink"} text-surface text-sm shadow-lg" role="status">
        <span class="min-w-0">${t.text}</span>
        ${t.action?r`<button type="button" class="shrink-0 font-semibold hover:underline"
          @click=${()=>{const e=t.action.run;this.toastMsg=null,e()}}>${t.action.label}</button>`:d}
      </div>`:d}renderDialog(){const t=this.ask;if(!t)return d;const e=t.tone==="danger"?"bg-red-600":t.tone==="warning"?"bg-amber-500":"bg-accent";return r`
      <sc-dialog open label=${t.title}
        @sc-hide=${()=>this.answer(!1)}
        @keydown=${i=>{i.key==="Escape"?(i.preventDefault(),this.answer(!1)):i.key==="Enter"&&t.confirm&&!(i.target instanceof HTMLTextAreaElement)&&(i.preventDefault(),this.answer(!0))}}>
        ${t.body?r`<p class="text-sm text-muted leading-snug">${t.body}</p>`:d}
        ${t.items?.length?r`<ul class="mt-2 space-y-1 text-sm text-ink list-disc pl-5">${t.items.map(i=>r`<li>${i}</li>`)}</ul>`:d}
        <div slot="footer" class="flex items-center justify-end gap-2">
          <button type="button" class="px-3 py-1.5 text-sm rounded-lg text-muted hover:text-ink hover:bg-hover" ?data-dialog-default=${!t.confirm}
            @click=${()=>this.answer(!1)}>${t.cancel??(t.confirm?"Cancel":"Close")}</button>
          ${t.confirm?r`<button type="button" data-dialog-default class="px-3 py-1.5 text-sm rounded-lg font-semibold text-white hover:opacity-90 ${e}"
            @click=${()=>this.answer(!0)}>${t.confirm}</button>`:d}
        </div>
      </sc-dialog>`}setVertical(t){this.activeVerticalId=t,this.composing=!1,this.editingId=null,this.view="queue",this.navOpen=!1;try{localStorage.setItem("cockpit.publisher_vertical",String(t??0))}catch{}}setStage(t){this.stage=t==="scheduled"?"draft":t,this.postId=null,this.metricsForId=null,this.view="queue",this.navOpen=!1}openPost(t){this.postId=t,this.metricsForId=null,this.view="post",this.navOpen=!1}willUpdate(t){super.willUpdate(t),this.activeVerticalId!==null&&(this.verticals.length<2||!this.verticals.some(e=>e.id===this.activeVerticalId))&&(this.activeVerticalId=null)}takenTimes(t){return this.drafts.filter(e=>(e.status==="approved"||e.status==="posting")&&e.scheduled_at&&e.id!==t).map(e=>e.scheduled_at)}postedThisWeek(t){const e=ms(lo());return this.drafts.filter(i=>i.vertical_id===t.id&&i.status==="posted"&&(i.posted_at??0)>=e).length}async reorderTopic(t,e){const i=this.verticals.findIndex(o=>o.id===t);if(i<0)return;const s=[...this.verticals],[n]=s.splice(i,1);s.splice(i<e?e-1:e,0,n),!s.every((o,a)=>o.id===this.verticals[a]?.id)&&(this.verticals=s,await fetch("/api/publisher/verticals/order",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({ids:s.map(o=>o.id)})}))}async deleteTopic(t){const e=this.drafts.filter(n=>n.vertical_id===t.id).length;if(!await Pe(this,{title:`Delete ${t.name}?`,body:`${e?`Its ${e} post${e===1?"":"s"} go with it. `:""}This can't be undone. Anything already on LinkedIn stays there, and its proof and voice samples stay as general items.`,confirm:"Delete topic",tone:"danger"}))return;if(!(await fetch(`/api/publisher/verticals/${t.id}?drafts=delete`,{method:"DELETE"})).ok){j(this,"Couldn't delete the topic. Try again.",{tone:"error"});return}this.activeVerticalId===t.id&&this.setVertical(null),await this.refresh(),j(this,`Deleted ${t.name}`)}openCompose(){this.navOpen=!1,this.editorId=null,this.composing=!0,this.aiStartedAt===null&&(this.aiError=""),this.view="editor"}openEditor(t){if(this.fromCopy){j(this,"Still fetching the latest version of this post. Try again in a moment.");return}this.navOpen=!1,this.composing=!1,this.editorId=t,this.view="editor"}async closeEditor(){const t=this.querySelector("publisher-editor");if(t&&!await t.beforeClose()){j(this,"Couldn't save your last edit.",{tone:"error",action:{label:"Leave anyway",run:()=>this.leaveEditor()}});return}this.leaveEditor()}follow(t){this.leaveEditor(),this.setStage(t)}leaveEditor(){this.composing=!1,this.editorId=null,this.createdId=null,this.view="queue",this.refresh()}pickUpAiDraft(){if(this.aiStartedAt===null||this.generating)return;const t=Math.floor(this.aiStartedAt/1e3)-5,e=this.drafts.filter(i=>i.created_at>=t&&i.vertical_id===this.aiTopicId).sort((i,s)=>s.created_at-i.created_at)[0];e?(this.aiStartedAt=null,(this.view==="editor"&&this.composing||this.view==="queue")&&this.openEditor(e.id)):Date.now()-this.aiStartedAt>480*1e3&&(this.aiStartedAt=null)}paintSavedCopy(){try{const t=JSON.parse(localStorage.getItem(rl)||"null");if(!t||t.login!==localStorage.getItem("mana.api.login"))return;this.verticals=t.data.verticals??[],this.drafts=t.data.drafts??[],this.webhookConfigured=t.data.webhookConfigured??!1,this.linkedinConfigured=t.data.linkedinConfigured??!1,this.linkedin=t.data.linkedin??null,this.fromCopy=!0,this.loading=!1}catch{}}async refresh(){try{const t=await fetch("/api/publisher");if(t.ok){const e=await t.text();try{const n=localStorage.getItem("mana.api.login");n&&e.length<3e5&&localStorage.setItem(rl,JSON.stringify({login:n,data:JSON.parse(e)}))}catch{}this.fromCopy=!1;const i=JSON.parse(e);this.linkedin=i.linkedin??null;const s=this.imaging;this.imaging=i.imaging??[],this.improving=i.improving??[],this.imageErrors=i.imageErrors??{};for(const[n,o]of Object.entries(this.imageErrors)){const a=`${n}:${o}`;this.toldImageErrors.has(a)||(this.toldImageErrors.add(a),this.started&&j(this,`The image didn't come: ${o}`,{tone:"error"}))}if(this.started=!0,s.some(n=>!this.imaging.includes(n))&&It(()=>import("./notes-media-BXtz-78q.js"),__vite__mapDeps([3,1,2,4,5,6,7,8])).then(n=>n.forgetMediaCache()),this.verticals=i.verticals,this.drafts=i.drafts,this.webhookConfigured=i.webhookConfigured,this.linkedinConfigured=i.linkedinConfigured??!1,this.setGenerating(i.generating??!1),this.view==="results"&&this.loadInsights(),this.aiStartedAt!==null&&i.draftError&&i.draftError.at>=this.aiStartedAt&&!i.generating&&(this.aiStartedAt=null,this.aiError=i.draftError.message),this.pickUpAiDraft(),this.view==="wizard"&&this.wizardEditId!=null){const n=this.verticals.find(o=>o.id===this.wizardEditId);n&&this.mergeServerIntoForm(n)}this.loading=!1}}catch{}}setGenerating(t){const e=this.genStartedAt!==null&&Date.now()-this.genStartedAt<8e3,i=t||e;i&&!this.generating&&(this.genStartedAt===null&&(this.genStartedAt=Date.now()),this.genTicker||(this.genTicker=setInterval(()=>this.requestUpdate(),1e3))),!i&&this.generating&&(this.genStartedAt=null,this.genTicker&&(clearInterval(this.genTicker),this.genTicker=null)),this.generating=i}genStatusText(){const t=this.genStartedAt?Math.floor((Date.now()-this.genStartedAt)/1e3):0;return`${t<40?"searching what your buyers are talking about":t<100?"reading sources + writing the draft":"still writing — long research pass"}… ${t}s (typically 60–120s)`}mergeServerIntoForm(t){const e={name:t.name,goal:t.goal??"",audience:t.audience??"",offer:t.offer??"",opinions:t.opinions??"",cta:t.cta??"",extra:t.extra??""};let i=this.wizard,s=!1;for(const n of Object.keys(e))!this.dirtyFields.has(n)&&e[n]!==i[n]&&(s||(i={...i}),i[n]=e[n],s=!0);s&&(this.wizard=i),!this.dirtyFields.has("language")&&t.language!==this.wizardLang&&(this.wizardLang=t.language),!this.dirtyFields.has("formality")&&t.formality!==this.wizardFormality&&(this.wizardFormality=t.formality),!this.dirtyFields.has("posts_per_week")&&t.posts_per_week!==this.editPostsPerWeek&&(this.editPostsPerWeek=t.posts_per_week)}openWizard(t){this.flushTopicSave(),this.wizardFrom=this.view==="topics"?"topics":"queue",t?(this.wizardEditId=t.id,this.wizard={name:t.name,goal:t.goal??"",audience:t.audience??"",offer:t.offer??"",opinions:t.opinions??"",cta:t.cta??"",extra:t.extra??""},this.wizardLang=t.language,this.wizardFormality=t.formality,this.editPostsPerWeek=t.posts_per_week,this.editImageDna=t.image_dna||"",this.editImageRefs=sb(t.image_ref_url)):(this.wizardEditId=null,this.wizard={...hl},this.wizardLang="de",this.wizardFormality="du",this.editPostsPerWeek=3,this.editImageDna="",this.editImageRefs=[]),this.dirtyFields=new Set,this.wizardStep=0,this.view="wizard",this.navOpen=!1,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus())}updated(t){super.updated?.(t),this.reportView();const e=["wizard","wizardLang","wizardFormality","editPostsPerWeek","editImageDna","editImageRefs"];this.view!=="wizard"||this.wizardEditId==null||!this.dirtyFields.size||e.some(i=>t.has(i))&&(this.topicSaveTimer&&clearTimeout(this.topicSaveTimer),this.topicSaveTimer=setTimeout(()=>void this.flushTopicSave(),1e3))}reportView(){const t=this.composing?null:this.drafts.find(n=>n.id===this.editorId)??null,e=n=>this.verticals.find(o=>o.id===n)?.name??"no topic",i=t?`Publisher · editing draft#${t.id} (${e(t.vertical_id)})${t.source_note?`: "${t.source_note.slice(0,120)}"`:""}`:this.composing?"Publisher · writing a new post (not saved yet, no draft id)":this.view==="post"&&this.postId!=null?`Publisher · reading published post draft#${this.postId}`:`Publisher · ${this.view==="queue"?`${ro.find(n=>n.key===this.stage)?.label??this.stage} list`:this.view}`,s=`${i}|${t?.id??""}`;s!==this.viewKey&&(this.viewKey=s,m.getState().setViewContext({tool:"publisher",summary:i,item:t?.id??null}))}async flushTopicSave(){this.topicSaveTimer&&(clearTimeout(this.topicSaveTimer),this.topicSaveTimer=null);const t=this.wizardEditId;if(t==null||!this.dirtyFields.size||!this.wizard.name.trim())return;const e=new Set(this.dirtyFields);this.dirtyFields=new Set;const i={...this.wizard,language:this.wizardLang.trim()||"en",formality:this.wizardFormality,image_dna:this.editImageDna,image_ref_url:this.editImageRefs.length?JSON.stringify(this.editImageRefs):null,posts_per_week:this.editPostsPerWeek};if(!(await fetch(`/api/publisher/verticals/${t}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(i)}).catch(()=>null))?.ok){for(const n of e)this.dirtyFields.add(n);j(this,"Couldn't save the topic. Try again.",{tone:"error"});return}j(this,"Saved"),this.refresh()}async closeEditForm(){await this.flushTopicSave(),this.view=this.wizardFrom}async saveWizard(){if(!this.saving){this.saving=!0;try{const t={...this.wizard,language:this.wizardLang,formality:this.wizardFormality};if(t.image_dna=this.editImageDna,t.image_ref_url=this.editImageRefs.length?JSON.stringify(this.editImageRefs):null,t.posts_per_week=this.editPostsPerWeek,this.wizardEditId!=null)await fetch(`/api/publisher/verticals/${this.wizardEditId}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(t)});else{const e=await fetch("/api/publisher/verticals",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});if(e.ok){const{id:i}=await e.json();this.setVertical(i)}}await this.refresh(),this.view="queue"}finally{this.saving=!1}}}renderLangPills(){const t=[["en","English"],["tr","Türkçe"],["de","Deutsch"]],e=this.wizardLang==="de+en"?"de":this.wizardLang,i=this.langOther||!t.some(([c])=>c===e),s=(c,u,p)=>r`
      <button type="button"
        class="px-3 py-1 rounded-full text-xs border ${c?"border-ink bg-ink text-surface":"border-line text-muted hover:text-ink hover:border-ink/40"}"
        @click=${p}>${u}</button>`,n=c=>{this.dirtyFields.add("language"),this.wizardLang=c},o=e==="de"?["Du","Sie"]:e==="tr"?["Sen","Siz"]:null,a=c=>{this.dirtyFields.add("formality"),this.wizardFormality=c};return r`
      <div class="mt-1 flex flex-wrap items-center gap-2">
        <select aria-label="Language" class=${"h-9 pl-3 pr-8 text-sm bg-surface border border-line rounded-lg text-ink focus:outline-none focus:border-ink"}
          @change=${c=>{const u=c.target.value;u==="other"?(this.langOther=!0,n("")):(this.langOther=!1,n(u))}}>
          ${t.map(([c,u])=>r`<option value=${c} ?selected=${!i&&e===c}>${u}</option>`)}
          <option value="other" ?selected=${i}>Other…</option>
        </select>
        ${i?r`<input class="w-40 h-9 px-3 text-sm bg-surface border border-line rounded-lg text-ink focus:outline-none focus:border-ink"
          placeholder="Which language?" maxlength="30" .value=${this.wizardLang}
          @input=${c=>n(c.target.value)} />`:d}
      </div>
      ${o?r`<div class="mt-3">Anrede<div class="mt-1 flex gap-1.5">
        ${s(this.wizardFormality!=="sie",o[0],()=>a("du"))}
        ${s(this.wizardFormality==="sie",o[1],()=>a("sie"))}
      </div></div>`:d}`}renderEditForm(){const t=this.verticals.find(i=>i.id===this.wizardEditId),e=(i,s,n=!1)=>r`
      <label class="block text-xs text-muted">${s}
        <textarea class="mt-1 w-full ${n?"h-40":"h-20"} px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-y focus:outline-none focus:border-ink text-ink"
          .value=${this.wizard[i]}
          @input=${o=>{this.dirtyFields.add(i),this.wizard={...this.wizard,[i]:o.target.value}}}
        ></textarea></label>`;return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-4">
        <div class="max-w-[40rem] mana-card p-4 space-y-3 mb-24">
          <label class="block text-xs text-muted">Name
            <input type="text" class="mt-1 w-full px-3 py-2 text-sm bg-surface border border-line rounded-lg focus:outline-none focus:border-ink text-ink"
              .value=${this.wizard.name}
              @input=${i=>{this.dirtyFields.add("name"),this.wizard={...this.wizard,name:i.target.value}}} /></label>
          ${e("audience","Who are you writing for?")}
          ${e("goal","What should posting about this get you?")}
          <div class="flex-1 text-xs text-muted">Language${this.renderLangPills()}</div>
          ${e("extra","Notes for Mana (optional): anything it should know or avoid",!0)}
            <div class="space-y-3">
          <div>
            <label class="flex items-center gap-3 text-xs text-muted"><span class="inline-flex items-center gap-1">Posts per week
              <span class="inline-flex text-muted/70 hover:text-ink cursor-help" tabindex="0" title="Your target. Drafts and Results show this week's posts against it.">${ot("info","w-3.5 h-3.5")}</span></span>
              <input type="number" min="1" max="7" class="w-20 px-2 py-1.5 text-sm bg-surface border border-line rounded-lg text-right"
                .value=${String(this.editPostsPerWeek)}
                @input=${i=>{this.dirtyFields.add("posts_per_week"),this.editPostsPerWeek=Number(i.target.value)||3}} /></label>
          </div>
          ${this.renderImageConfig()}
            </div>
          <div class="flex items-center justify-end pt-4">
            ${t?r`<button type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-red-500 hover:bg-red-500/10"
              @click=${()=>void this.deleteTopic(t)}>${ot("trash-2")} Delete topic</button>`:d}
          </div>
        </div>
      </div>
    `}renderWizard(){const t=this.wizardStep===ji.length,e=t?null:ji[this.wizardStep],i=!e?.required||!!this.wizard[e.key].trim(),s=!!this.wizard.name.trim();return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-4">
        <div class="max-w-lg mana-card p-4 mt-4 mb-24">
          <div class="flex items-center gap-1.5 mb-6">
            ${[...ji,null].map((n,o)=>r`<button type="button"
              class="h-2.5 flex-1 rounded-full transition-colors ${o<=this.wizardStep?"bg-accent":"bg-line hover:bg-muted/40"}"
              title=${o<ji.length?ji[o].q:"Language & tone"}
              aria-label="Go to step ${o+1}"
              @click=${()=>{this.wizardStep=o,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus())}}
            ></button>`)}
            <button type="button"
              class="shrink-0 ml-1 w-6 h-6 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-hover text-base leading-none"
              title=${s?"Save what's here and close":"Close without saving"}
              @click=${()=>{s?this.saveWizard():this.view="queue"}}
            >×</button>
          </div>
          ${e?r`
              <h3 class="text-base font-semibold text-ink mb-1">${e.q}</h3>
              <p class="text-xs text-muted mb-3">${e.hint}</p>
              <textarea
                class="wizard-input w-full ${e.key==="name"?"h-12":"h-24"} px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-none focus:outline-none focus:border-ink placeholder:text-muted/50"
                .value=${this.wizard[e.key]}
                placeholder=${e.required?"":"optional"}
                @input=${n=>{this.wizard={...this.wizard,[e.key]:n.target.value}}}
                @keydown=${n=>{n.key==="Escape"?this.view="queue":n.key==="Enter"&&e.key==="name"&&(n.preventDefault(),i&&(this.wizardStep+=1))}}
              ></textarea>`:r`
              <h3 class="text-base font-semibold text-ink mb-1">Language & tone</h3>
              <p class="text-xs text-muted mb-3">The language this topic posts in.</p>
              <div class="flex gap-3">
                <div class="flex-1 text-xs text-muted">Language${this.renderLangPills()}</div>
              </div>`}
          <div class="flex items-center justify-between mt-4">
            <button type="button" class="text-sm text-muted hover:text-ink"
              @click=${()=>{this.wizardStep===0?this.view="queue":this.wizardStep-=1}}
            >← Back</button>
            <button type="button"
              class="px-4 py-1.5 text-sm rounded-lg border border-ink text-ink hover:bg-hover ${!i||this.saving?"opacity-40 pointer-events-none":""}"
              @click=${()=>{t?this.saveWizard():(this.wizardStep+=1,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus()))}}
            >${this.saving?"…":t?this.wizardEditId!=null?"Save changes":"Create topic":"Continue →"}</button>
          </div>
        </div>
      </div>
    `}async draftWithAi(t){if(this.generating||this.aiStartedAt!==null)return;this.aiTopicId=t.topicId,this.aiError="",this.genStartedAt=Date.now(),this.setGenerating(!0);const e=await fetch("/api/publisher/draft",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({verticalId:t.topicId,pillar:t.pillar,angle:t.angle?.trim()||void 0})}).catch(()=>null);if(!e?.ok){this.genStartedAt=null,this.setGenerating(!1),j(this,e?.status===409?"A draft is already being written. Give it a minute.":"Couldn't start the draft. Try again.",{tone:"error"});return}this.aiStartedAt=Date.now()}async removeDraft(t){await Pe(this,{title:"Delete this post for good?",body:"It leaves the archive and its numbers leave Results. The post on LinkedIn stays.",confirm:"Delete",tone:"danger"})&&(await fetch(`/api/publisher/drafts/${t.id}`,{method:"DELETE"}),await this.refresh())}async act(t,e,i){e==="discard"&&!await Pe(this,{title:"Discard this draft?",body:"It will leave Drafts.",confirm:"Discard draft",tone:"danger"})||(await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({action:e,...i!==void 0?{body:i}:{}})}),await this.refresh())}startEdit(t){this.editingId=t.id,this.editBody=t.body}swapHook(t,e){const s=(this.editingId===t.id?this.editBody:t.body).split(`
`),n=s.findIndex(o=>o.trim());n>=0?s[n]=e:s.unshift(e),this.editingId=t.id,this.editBody=s.join(`
`)}parseHooks(t){if(!t.hooks)return[];try{const e=JSON.parse(t.hooks);return Array.isArray(e)?e.map(String).map(i=>i.trim()).filter(Boolean):[]}catch{return[]}}async commitEdit(t,e=!1){const i=this.editBody.trim();this.editingId=null,i&&i!==t.body&&await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({body:i})}),e?await this.act({...t,body:i},"approve"):await this.refresh()}async copyBody(t){try{await navigator.clipboard.writeText(t.body),this.copiedId=t.id,setTimeout(()=>{this.copiedId===t.id&&(this.copiedId=null)},2e3)}catch{j(this,"Couldn't copy. Open the post and copy the text by hand.",{tone:"error"})}}openMetrics(t){this.metricsForId=t.id,this.metricsDraft={impressions:t.impressions!=null?String(t.impressions):"",reactions:t.reactions!=null?String(t.reactions):"",comments:t.comments!=null?String(t.comments):""}}async saveMetrics(t){const e={};for(const i of co)e[i]=this.metricsDraft[i].trim()===""?null:Number(this.metricsDraft[i]);this.metricsForId=null,await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),await this.refresh()}async savePosting(){const t={webhookUrl:this.webhookUrl.trim(),webhookSecret:this.webhookSecret.trim()};this.linkedinToken.trim()&&(t.linkedinToken=this.linkedinToken.trim()),await fetch("/api/publisher/posting",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),this.linkedinToken="",await this.refresh()}async savePostUrl(t){const e=this.postUrlDraft.trim();this.postUrlForId=null,await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({post_url:e})}),await this.refresh()}async syncMetrics(t){this.syncingId=t.id;try{const e=await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({action:"sync"})});if(!e.ok){const i=await e.json().catch(()=>({}));j(this,`Metrics sync failed: ${i.error||e.status}`,{tone:"error"})}}finally{this.syncingId=null,await this.refresh()}}fileToUploadUrl(t){return new Promise(e=>{const i=new FileReader;i.onload=async()=>{try{const s=await fetch("/api/upload",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({dataUrl:i.result,name:t.name})});if(!s.ok){e(null);return}const{url:n}=await s.json();e(n)}catch{e(null)}},i.onerror=()=>e(null),i.readAsDataURL(t)})}async uploadRefImage(t){const e=t.target,i=[...e.files??[]].slice(0,uo-this.editImageRefs.length);e.value="";for(const s of i){const n=await this.fileToUploadUrl(s);n&&(this.editImageRefs=[...this.editImageRefs,n],this.dirtyFields.add("image_ref_url"))}}async genImage(t,e="",i=""){this.imaging=[...new Set([...this.imaging,t.id])];const s={...this.imageErrors};delete s[t.id],this.imageErrors=s;for(const o of[...this.toldImageErrors])o.startsWith(`${t.id}:`)&&this.toldImageErrors.delete(o);let n=null;try{n=await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(i?{action:"gen-image",prompt:i}:{action:"gen-image",direction:e,style:"auto"})})}catch{}if(!n||!n.ok&&n.status!==409){this.imaging=this.imaging.filter(a=>a!==t.id);const o=n?(await n.json().catch(()=>null))?.error:null;this.imageErrors={...this.imageErrors,[t.id]:o||"Couldn't reach Mana to start the image."},j(this,"Couldn't start the image. Try again.",{tone:"error"});return}setTimeout(()=>void this.refresh(),2500)}async setDraftImage(t,e){await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({image_url:e})}),await this.refresh()}async openLibrary(t){await It(()=>import("./notes-media-BXtz-78q.js"),__vite__mapDeps([3,1,2,4,5,6,7,8])),this.libraryFor=t}renderImageConfig(){return r`
      <div class="space-y-2">
        <label class="block text-xs text-muted">Image brand notes: palette, motifs, do's and don'ts
          <textarea class="mt-1 w-full h-20 px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-y focus:outline-none focus:border-ink text-ink"
            .value=${this.editImageDna}
            @input=${t=>{this.dirtyFields.add("image_dna"),this.editImageDna=t.target.value}}></textarea></label>
        <div>
          <span class="flex items-center gap-1 text-xs text-muted">Reference images
            <span class="inline-flex text-muted/70 hover:text-ink cursor-help" tabindex="0" title="Mana's images match their palette and texture, not what they show. Up to ${uo}.">${ot("info","w-3.5 h-3.5")}</span></span>
          <div class="mt-1.5 flex flex-wrap gap-2">
            ${this.editImageRefs.map(t=>r`<div class="relative group">
              <img src=${t} alt="Style reference" class="w-20 h-20 object-cover rounded-lg border border-line" />
              <button type="button" aria-label="Remove this reference" title="Remove"
                class="absolute -top-1.5 -right-1.5 w-5 h-5 grid place-items-center rounded-full bg-surface border border-line text-muted hover:text-red-600 shadow-sm"
                @click=${()=>{this.editImageRefs=this.editImageRefs.filter(e=>e!==t),this.dirtyFields.add("image_ref_url")}}>${ot("x","w-3 h-3")}</button>
            </div>`)}
            ${this.editImageRefs.length<uo?r`<label class="w-20 h-20 grid place-items-center rounded-lg border border-dashed border-line text-muted hover:text-ink hover:border-ink/40 cursor-pointer" title="Add reference images">
              ${ot("image-plus")}<input type="file" accept="image/*" multiple class="hidden" @change=${t=>void this.uploadRefImage(t)} /></label>`:d}
          </div>
        </div>
      </div>`}renderResearch(t){let e=null;try{e=t.research?JSON.parse(t.research):null}catch{}if(!e||!e.queries?.length&&!e.items?.length)return d;const i=this.researchOpenId===t.id;return r`
      <div class="px-4 pt-1">
        <button type="button" class="text-[11px] text-muted hover:text-ink underline decoration-line underline-offset-2"
          @click=${()=>{this.researchOpenId=i?null:t.id}}
        >${i?"▾":"▸"} research trail (${e.items?.length??0} sources)</button>
        ${i?r`<div class="mt-1.5 mb-1 rounded-lg border border-line/60 bg-bg px-3 py-2 space-y-1.5">
              ${e.queries?.length?r`<p class="text-[11px] text-muted"><span class="font-semibold text-[10px]">searched</span> ${e.queries.join(" · ")}</p>`:d}
              ${(e.items??[]).map(s=>r`
                <p class="text-[11px] leading-snug">
                  ${s.url?r`<a class="text-ink underline decoration-line underline-offset-2 hover:decoration-ink" href=${s.url} target="_blank" rel="noopener">${s.title||s.url}</a>`:r`<span class="text-ink">${s.title||"(untitled)"}</span>`}
                  ${s.note?r`<span class="text-muted"> — ${s.note}</span>`:d}
                </p>`)}
            </div>`:d}
      </div>
    `}renderHookAlts(t){if(t.status!=="draft")return d;const e=this.parseHooks(t);return e.length?r`
      <div class="px-4 pt-1 flex flex-wrap items-center gap-1.5">
        <span class="text-[10px] text-muted/70 font-semibold">try hook</span>
        ${e.map(i=>r`
          <button type="button" title=${i}
            class="max-w-[16rem] truncate px-2 py-0.5 text-[11px] rounded-full border border-line text-muted hover:text-ink hover:border-ink"
            @click=${()=>this.swapHook(t,i)}
          >${i}</button>`)}
      </div>`:d}renderDraftImage(t){if(Jt(t)||t.status==="posted")return d;const e=this.imaging.includes(t.id),i="shrink-0 px-2.5 py-1.5 text-[12px] rounded-lg border border-line text-ink hover:border-ink disabled:opacity-40";return r`
      <section class="px-1 space-y-1.5">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="w-14 shrink-0 text-[12px] font-semibold text-muted">Image</span>
          <button type="button" class=${i} ?disabled=${e} title="Mana reads the post and picks the image" @click=${()=>void this.genImage(t)}>${t.image_url?"New image":"Make image"}</button>
          <button type="button" class=${i} ?disabled=${e} title="Say what the image should show" @click=${()=>{this.describingFor=t.id}}>Describe</button>
          <button type="button" class=${i} @click=${()=>void this.openLibrary(t.id)}>Library</button>
          ${t.image_url?r`<button type="button" class="shrink-0 px-1 text-[12px] text-muted hover:text-red-600" @click=${()=>void this.setDraftImage(t,null)}>Remove</button>`:d}
        </div>
        ${e?r`<p class="flex items-center gap-1.5 px-1 text-[11px] text-ink">
            <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Making the image, about 40 seconds</p>`:this.imageErrors[t.id]?r`<p role="alert" class="px-1 text-[11px] text-red-600">The image didn't come: ${this.imageErrors[t.id]}</p>`:d}
      </section>`}renderDescribeDialog(){const t=this.describingFor!=null?this.drafts.find(n=>n.id===this.describingFor):void 0;if(!t)return d;const e=()=>(this.imagePromptFor[t.id]??"").trim(),i=()=>{this.describingFor=null},s=()=>{const n=e();n&&(i(),this.genImage(t,"",n))};return r`
      <sc-dialog open label="Describe the image" @sc-hide=${i}
        @keydown=${n=>{n.key==="Escape"?(n.preventDefault(),i()):n.key==="Enter"&&(n.metaKey||n.ctrlKey)&&(n.preventDefault(),s())}}>
        <textarea rows="5" maxlength="4000" aria-label="What should the image show?" autofocus
          class="w-full px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-none text-ink placeholder:text-muted focus:outline-none focus:border-ink leading-relaxed"
          placeholder="What should the image show? Mana sends your words to the image model as they are."
          .value=${this.imagePromptFor[t.id]??""}
          @input=${n=>{this.imagePromptFor={...this.imagePromptFor,[t.id]:n.target.value}}}></textarea>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <button type="button" class="px-3 py-1.5 text-sm rounded-lg text-muted hover:text-ink hover:bg-hover" @click=${i}>Cancel</button>
          <button type="button" data-dialog-default class="px-3 py-1.5 text-sm rounded-lg font-semibold text-white bg-accent hover:opacity-90 disabled:opacity-40"
            ?disabled=${!e()} title="⌘ Enter" @click=${s}>Make image</button>
        </div>
      </sc-dialog>`}renderDraftCard(t){const e=this.editingId===t.id,i=e?this.editBody:t.body,s=i.length,n=i.split(/\s+/).filter(Boolean).length;return r`
      <div class="mana-card">
        <p class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 px-4 pt-3 text-[12px] text-muted">
          <span>${Jt(t)?"Script":ho[t.pillar]}</span>
          ${t.posted_at?r`<span aria-hidden="true">·</span><span>${new Date(t.posted_at*1e3).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"})}</span>`:d}
          ${this.topicName(t)?r`<span aria-hidden="true">·</span><span>${this.topicName(t)}</span>`:d}
          <span aria-hidden="true">·</span><span class=${!Jt(t)&&s>1300?"text-amber-600":""}>${Jt(t)?`${n} words`:`${s} chars`}</span>
          ${t.source_note||t.source_url?r`<span class="inline-flex" title=${t.source_note??""} aria-label="Why this post">${ot("info","w-3.5 h-3.5")}</span>`:d}
          ${t.source_url?r`<a class="underline decoration-line underline-offset-2 hover:text-ink" href=${t.source_url} target="_blank" rel="noopener">source</a>`:d}
        </p>
        ${this.renderResearch(t)}
        ${e?r`<textarea
              class="mx-4 my-2 w-[calc(100%-2rem)] h-56 px-3 py-2 text-sm bg-bg border border-line rounded-lg resize-y focus:outline-none focus:border-ink leading-relaxed"
              .value=${this.editBody}
              @input=${o=>{this.editBody=o.target.value}}
              @keydown=${o=>{o.key==="Escape"&&(this.editingId=null)}}
            ></textarea>`:r`<pre class="px-4 py-2 text-sm text-ink whitespace-pre-wrap font-sans leading-relaxed cursor-text" @click=${()=>t.status==="draft"&&this.startEdit(t)}>${t.body}</pre>`}
        ${this.renderHookAlts(t)}
        ${this.renderDraftImage(t)}
        <div class="flex flex-wrap items-center gap-x-2 gap-y-2 px-4 pb-3">
          ${t.status==="draft"?r`
              <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium"
                @click=${()=>e?void this.commitEdit(t,!0):void this.act(t,"approve")}
              >${!Jt(t)&&this.webhookConfigured?"Approve & post":"Approve"}</button>
              ${e?r`<button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover" @click=${()=>void this.commitEdit(t)}>Save edit</button>`:r`<button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-muted hover:text-ink hover:bg-hover" @click=${()=>this.startEdit(t)}>Edit</button>`}
              <button type="button" class="ml-auto text-[11px] text-muted hover:text-red-600" @click=${()=>void this.act(t,"discard")}>discard</button>`:t.status==="approved"?r`
                <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover"
                  @click=${()=>void this.copyBody(t)}>${this.copiedId===t.id?"Copied ✓":Jt(t)?"Copy script":"Copy post"}</button>
                <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10"
                  @click=${()=>void this.act(t,"mark-posted")}>${Jt(t)?"Video is up":"I posted it"}</button>
                <button type="button" class="ml-auto text-[11px] text-muted hover:text-ink" @click=${()=>void this.act(t,"reopen")}>back to drafts</button>`:r`${Jt(t)?d:this.renderMetrics(t)}
                <span class="ml-auto inline-flex items-center gap-2">
                  <button type="button" class="text-[11px] text-muted hover:text-ink" title="Mis-tap? Back to approved (doesn't touch LinkedIn)" @click=${()=>void this.act(t,"unpost")}>Undo</button>
                  <button type="button" class="text-[11px] text-muted hover:text-red-600" title="Delete from the archive" @click=${()=>void this.removeDraft(t)}>Delete</button>
                  <button type="button" class="px-2 py-1 text-[11px] rounded-md border border-line text-muted hover:text-ink" @click=${()=>void this.copyBody(t)}>${this.copiedId===t.id?"Copied ✓":"Copy"}</button>
                </span>`}
        </div>
      </div>
    `}renderMetrics(t){if(this.metricsForId===t.id)return r`<span class="inline-flex items-center gap-1.5 flex-wrap">
        ${co.map(s=>r`<label class="inline-flex items-center gap-1 text-[11px] text-muted">${s[0].toUpperCase()+s.slice(1)}
          <input type="number" min="0" class="w-14 px-1 py-0.5 text-[11px] bg-bg border border-line rounded text-right focus:outline-none focus:border-ink"
            .value=${this.metricsDraft[s]}
            @input=${n=>{this.metricsDraft={...this.metricsDraft,[s]:n.target.value}}}
            @keydown=${n=>{n.key==="Enter"?this.saveMetrics(t):n.key==="Escape"&&(this.metricsForId=null)}}
          /></label>`)}
        <button type="button" class="px-1.5 py-0.5 text-[10px] rounded border border-ink text-ink hover:bg-hover" @click=${()=>void this.saveMetrics(t)}>save</button>
      </span>`;const e=co.some(s=>t[s]!=null),i=(s,n)=>s==null?d:r`<span class="whitespace-nowrap"><span class="text-ink tabular-nums">${s.toLocaleString()}</span> ${n}${s===1?"":"s"}</span>`;return r`<span class="inline-flex items-center gap-3 flex-wrap">
      <button type="button" class="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-left text-[12px] text-muted hover:text-ink"
        title=${t.metrics_synced_at!=null?"Read from LinkedIn when you open it. Click to correct by hand.":"Enter this post's numbers"}
        @click=${()=>this.openMetrics(t)}>
        ${e?r`${i(t.impressions,"impression")}${i(t.reactions,"reaction")}${i(t.comments,"comment")}`:r`<span class="underline decoration-line underline-offset-2">Enter numbers</span>`}
      </button>
      ${this.renderMetricsSource(t)}
    </span>`}renderMetricsSource(t){return this.postUrlForId===t.id?r`<span class="inline-flex items-center gap-1">
        <input type="url" placeholder="https://linkedin.com/…/posts/…" .value=${this.postUrlDraft}
          class="w-52 px-1.5 py-0.5 text-[10px] bg-bg border border-line rounded focus:outline-none focus:border-ink"
          @input=${e=>{this.postUrlDraft=e.target.value}}
          @keydown=${e=>{e.key==="Enter"?this.savePostUrl(t):e.key==="Escape"&&(this.postUrlForId=null)}} />
        <button type="button" class="px-1 py-0.5 text-[10px] rounded border border-ink text-ink hover:bg-hover" @click=${()=>void this.savePostUrl(t)}>save</button>
      </span>`:r`
      ${t.post_url?r`<a class="inline-flex items-center gap-1 text-[12px] text-muted hover:text-ink" href=${t.post_url} target="_blank" rel="noopener">View on LinkedIn ${ot("external-link","w-3 h-3")}</a>`:r`<button type="button" class="text-[10px] text-muted/70 hover:text-ink" title="Paste the LinkedIn post URL to enable metric auto-sync"
            @click=${()=>{this.postUrlForId=t.id,this.postUrlDraft=t.post_url??""}}>Link the post</button>`}
      ${this.linkedinConfigured&&(t.post_url||t.post_urn)?r`<button type="button" class="text-[10px] text-accent/90 hover:text-accent ${this.syncingId===t.id?"opacity-50 pointer-events-none":""}"
            title="Pull real impressions/reactions/comments from LinkedIn now"
            @click=${()=>void this.syncMetrics(t)}>${this.syncingId===t.id?"syncing…":"⟳ sync"}</button>`:d}`}topicName(t){return this.verticals.find(e=>e.id===t.vertical_id)?.name}postTitle(t){return t.body.split(`
`).find(e=>e.trim())?.trim()||t.hook_used||"(no text)"}renderPublishedRow(t){const e=this.postTitle(t),i=ul(t.posted_at??t.created_at),s=n=>r`<span class="pub-num">${n?n.toLocaleString():""}</span>`;return r`
      <li class="pub-row">
        <button type="button" class="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-hover"
          @click=${()=>this.openPost(t.id)}>
          <span class="flex-1 min-w-0 text-sm text-ink whitespace-normal [overflow-wrap:anywhere]">${e}
            ${this.wide?d:r`<span class="block text-[11px] text-muted tabular-nums">${i}</span>`}
          </span>
          ${this.wide?r`<span class="pub-date">${i}</span>`:d}
          ${s(t.impressions)}${s(t.reactions)}${s(t.comments)}
        </button>
      </li>`}async saveLinkedInApp(){if(!(!this.liClientId.trim()||this.liSaving)){this.liSaving=!0;try{if(!(await fetch("/api/publisher/linkedin/app",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({clientId:this.liClientId.trim(),clientSecret:this.liClientSecret.trim()||void 0})})).ok){j(this,"Couldn't save the app details. Try again.",{tone:"error"});return}this.liClientSecret="",await this.refresh()}finally{this.liSaving=!1}}}async disconnectLinkedIn(){await Pe(this,{title:"Disconnect LinkedIn?",body:"Scheduled posts won't go out until you connect again.",confirm:"Disconnect",tone:"warning"})&&(await fetch("/api/publisher/linkedin",{method:"DELETE"}),await this.refresh(),j(this,"LinkedIn disconnected"))}async saveHeadline(t){const e=t.trim();if(e!==(m.getState().settings[Us]??""))try{await m.getState().setSetting(Us,e),j(this,"Headline saved")}catch{j(this,"Couldn't save the headline",{tone:"error"})}}renderSettingsPage(){const t=n=>r`<span class="inline-block w-1.5 h-1.5 rounded-full ${n?"bg-accent":"bg-line"}"></span>`,e=this.linkedin,i=e?.expiresAt?Math.ceil((e.expiresAt-Date.now())/864e5):null,s="mt-1 w-full px-2.5 py-1.5 text-sm bg-bg border border-line rounded-lg focus:outline-none focus:border-ink text-ink";return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
        <div class="max-w-[40rem] space-y-3 pb-6">
          <section class="mana-card p-4 space-y-1">
            <label class="block text-sm text-ink font-medium" for="pub-headline">Your LinkedIn headline</label>
            <p class="text-[12px] text-muted">Shown under your name on every post preview.</p>
            <input id="pub-headline" type="text" class=${s} placeholder="Workflow Automation Engineer | Product Developer"
              .value=${m.getState().settings[Us]??""}
              @keydown=${n=>{n.key==="Enter"&&n.target.blur()}}
              @change=${n=>void this.saveHeadline(n.target.value)} />
          </section>
          <section class="mana-card p-4 space-y-3">
            <div class="flex items-center gap-2">
              <span class="text-sm text-ink font-medium">LinkedIn</span>
              <span class="ml-auto inline-flex items-center gap-1.5 text-[12px] text-muted">${t(!!e?.connected)}
                ${e?.connected?`Connected as ${e.name??"you"}${i!==null?` · ${i} day${i===1?"":"s"} left`:""}`:e?.expiresAt?"Connection expired":"Not connected"}</span>
            </div>
            ${e?.connected?r`<div class="flex items-center gap-2">
                  <a class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover" href="/api/publisher/linkedin/connect">Reconnect</a>
                  <button type="button" class="text-[12px] text-muted hover:text-red-600" @click=${()=>void this.disconnectLinkedIn()}>Disconnect</button>
                  <span class="ml-auto text-[11px] text-muted">LinkedIn logins last 60 days. Mana reminds you 5 days before.</span>
                </div>`:r`
                <ol class="text-[12px] text-muted leading-relaxed list-decimal pl-4 space-y-1">
                  <li>Open <a class="underline decoration-line underline-offset-2 hover:text-ink" href="https://www.linkedin.com/developers/apps/new" target="_blank" rel="noopener">LinkedIn Developers → Create app</a>. It asks for a LinkedIn Page; your company page works. The app stays private to you.</li>
                  <li>Under Products, add <b>Share on LinkedIn</b> and <b>Sign In with LinkedIn using OpenID Connect</b>. Both are instant.</li>
                  <li>Under Auth, add this redirect URL:
                    <code class="block mt-1 px-2 py-1 rounded bg-hover text-ink text-[11px] break-all select-all">${e?.redirectUrl??""}</code></li>
                  <li>Paste the app's Client ID and Client Secret below, save, then Connect.</li>
                </ol>
                <label class="block text-[11px] text-muted">Client ID
                  <input type="text" class=${s} placeholder=${e?.hasApp?"saved, paste to replace":""} .value=${this.liClientId}
                    @input=${n=>{this.liClientId=n.target.value}} /></label>
                <label class="block text-[11px] text-muted">Client Secret
                  <input type="password" class=${s} placeholder=${e?.hasApp?"saved, paste to replace":""} .value=${this.liClientSecret}
                    @input=${n=>{this.liClientSecret=n.target.value}} /></label>
                <div class="flex items-center justify-end gap-2">
                  <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover ${this.liClientId.trim()?"":"opacity-40 pointer-events-none"}"
                    @click=${()=>void this.saveLinkedInApp()}>${this.liSaving?"Saving…":"Save app"}</button>
                  <a class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium ${e?.hasApp?"":"opacity-40 pointer-events-none"}"
                    href="/api/publisher/linkedin/connect">Connect LinkedIn</a>
                </div>`}
          </section>

          <section class="space-y-2">
            <button type="button" class="text-[11px] text-muted hover:text-ink underline decoration-line underline-offset-2" @click=${()=>{this.showLegacy=!this.showLegacy}}>
              ${this.showLegacy?"Hide":"Show"} older settings (n8n webhook, analytics token)</button>
            ${this.showLegacy?r`
              <div class="mana-card p-4 space-y-2.5">
                <div class="flex items-center gap-2 text-[11px] text-muted">
                  <span class="inline-flex items-center gap-1">${t(this.webhookConfigured)} n8n webhook ${this.webhookConfigured?"set":"not set"}</span>
                  <span class="inline-flex items-center gap-1 ml-auto">${t(this.linkedinConfigured)} ${this.linkedinConfigured?"metrics token set":"no metrics token"}</span>
                </div>
                <p class="text-[11px] text-muted leading-snug">The webhook only posts when LinkedIn isn't connected above, and it can't send images.</p>
                <label class="block text-[11px] text-muted">Posting webhook (n8n → LinkedIn)
                  <input type="text" placeholder="https://…/webhook/publisher-linkedin" class=${s}
                    .value=${this.webhookUrl} @input=${n=>{this.webhookUrl=n.target.value}} /></label>
                <input type="text" placeholder="shared secret (optional)" class=${s}
                  .value=${this.webhookSecret} @input=${n=>{this.webhookSecret=n.target.value}} />
                <label class="block text-[11px] text-muted">Analytics token (scope <code class="text-[10px]">r_member_postAnalytics</code>, needs LinkedIn's Community Management approval)
                  <input type="password" placeholder=${this.linkedinConfigured?"token set, paste to replace":"LinkedIn access token"} class=${s}
                    .value=${this.linkedinToken} @input=${n=>{this.linkedinToken=n.target.value}} /></label>
                <div class="flex justify-end">
                  <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-ink text-ink hover:bg-hover" @click=${()=>void this.savePosting()}>Save</button>
                </div>
              </div>`:d}
          </section>
        </div>
      </div>`}renderQueue(){if(this.loading)return r`<div class="flex-1"></div>`;if(!this.verticals.length&&!this.drafts.length&&this.stage!=="posted")return r`<div class="flex-1 min-h-0 overflow-y-auto p-3">
        <div class="max-w-[40rem] mana-card px-4 py-6 text-center">
          <p class="text-sm text-ink font-medium">Start with a topic.</p>
          <p class="text-xs text-muted mt-1 max-w-md mx-auto">A topic is one thing you post about, with its own audience, voice, language and weekly target. Nothing posts without your approval.</p>
          <button type="button" class="mt-3 px-4 py-1.5 text-sm rounded-lg border border-ink text-ink hover:bg-hover" @click=${()=>this.openWizard()}>Create a topic</button>
        </div>
      </div>`;const t=e=>this.drafts.filter(i=>dl(i)===e).sort((i,s)=>e==="scheduled"?(i.scheduled_at??0)-(s.scheduled_at??0):(s.posted_at??s.created_at)-(i.posted_at??i.created_at));return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
       <div class="w-full space-y-4 pb-6">
        ${this.generating?r`<div class="px-4 py-3 mana-card">
              <div class="flex items-center gap-2 text-xs text-ink">
                <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>
                ${this.genStatusText()}
              </div>
            </div>`:d}
        ${this.stage==="posted"?this.renderPublished(t("posted")):this.renderDrafts(t("scheduled"),t("draft"))}
       </div>
      </div>`}renderDraftTable(t,e){if(!t.length)return d;const i=e?"Scheduled":"Drafts",s=["Title","Date","Topic"],{column:n,descending:o}=this.draftSort??{column:"Date",descending:!e},a=c=>{this.draftSort={column:c,descending:c===n?!o:c==="Date"}},l=t.map(c=>({draft:c,Title:this.postTitle(c),Topic:this.topicName(c)??"",Date:e?c.scheduled_at??c.created_at:c.created_at}));return l.sort((c,u)=>{const p=n==="Date"?c.Date-u.Date:c[n].localeCompare(u[n],void 0,{sensitivity:"base",numeric:!0});return(o?-p:p)||u.Date-c.Date||u.draft.id-c.draft.id}),r`<div class="mana-card overflow-hidden">
      ${e?r`<h4 class="px-3 py-2 text-sm font-semibold">${i}</h4>`:d}
      <table aria-label=${i} class="w-full table-fixed text-left text-xs text-muted">
        <colgroup>
          <col />
          <col style=${e?"width:10rem":"width:5.5rem"} />
          <col style=${this.wide?"width:9rem":"width:24%"} />
        </colgroup>
        <thead><tr class="border-b border-line">
          ${s.map(c=>r`<th scope="col" class="font-normal"
            aria-sort=${n===c?o?"descending":"ascending":"none"}>
            <button type="button" class="w-full text-left px-2 sm:px-3 py-2 hover:text-ink" @click=${()=>a(c)}>
              ${c}${n===c?r`<span aria-hidden="true">${o?" ↓":" ↑"}</span>`:d}
            </button></th>`)}
        </tr></thead>
        <tbody>${l.map(({draft:c,Title:u,Date:p,Topic:g})=>r`
          <tr class="cursor-pointer hover:bg-hover border-b last:border-b-0 border-line" @click=${()=>this.openEditor(c.id)}>
            <td><button type="button" class="w-full text-sm text-left text-ink whitespace-normal [overflow-wrap:anywhere] px-2 sm:px-3 py-2">${u}</button></td>
            <td class="tabular-nums px-2 sm:px-3 py-2">${c.status==="posting"?"Posting…":e?ib(p):new Date(p*1e3).toLocaleDateString("en-US",{month:"short",day:"numeric"})}</td>
            <td class="px-2 sm:px-3 py-2 [overflow-wrap:anywhere]">${g||"—"}</td>
          </tr>`)}</tbody>
      </table>
    </div>`}renderDrafts(t,e){return!t.length&&!e.length?this.generating?d:r`<p class="px-1 py-6 text-center text-xs text-muted">No drafts. New post writes one.</p>`:r`${this.renderDraftTable(e,!1)}${this.renderDraftTable(t,!0)}`}renderPublished(t){if(!t.length)return r`<p class="px-1 py-6 text-center text-xs text-muted">Nothing published yet. Posts you put on LinkedIn show up here once you open LinkedIn.</p>`;const e=this.wide?["Impressions","Reactions","Comments"]:["Views","Likes","Replies"];return r`
      <div class="mana-card overflow-hidden">
        <div class="flex items-center gap-3 px-3 py-2 text-[12px] text-muted border-b border-line">
          <span class="flex-1 min-w-0">Post</span>
          ${this.wide?r`<span class="pub-date">Date</span>`:d}
          ${e.map(i=>r`<span class="pub-num pub-th">${i}</span>`)}
        </div>
        <ul>${t.map(i=>this.renderPublishedRow(i))}</ul>
      </div>`}renderPostPage(){const t=this.drafts.find(e=>e.id===this.postId);return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-3" style="scrollbar-gutter:stable both-edges">
        <div class="mx-auto max-w-[40rem] pb-6">
          ${t?Jt(t)?this.renderDraftCard(t):this.renderPublishedPost(t):r`<p class="px-1 py-6 text-center text-xs text-muted">That post is gone.</p>`}
        </div>
      </div>`}renderPublishedPost(t){const e=t.posted_at?new Date(t.posted_at*1e3).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"}):"",i=this.verticals.find(a=>a.id===t.vertical_id)?.name,s=t.post_urn?.startsWith("urn:li:")?t.post_urn:null,n=s?`https://www.linkedin.com/analytics/post-summary/${s}/`:t.post_url??null,o="text-[12px] text-muted hover:text-ink";return r`
      <section class="mana-card p-3 max-w-[40rem]">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
          <p class="text-[12px] text-muted mr-auto">${[e,i].filter(Boolean).join(" · ")}</p>
          ${t.post_url?r`<a class="inline-flex items-center gap-1 ${o}" href=${t.post_url} target="_blank" rel="noopener">View on LinkedIn ${ot("external-link","w-3 h-3")}</a>`:d}
          <button type="button" class=${o} title="Correct the numbers by hand" @click=${()=>this.openMetrics(t)}>Edit numbers</button>
          <button type="button" class=${o} @click=${()=>void this.copyBody(t)}>${this.copiedId===t.id?"Copied":"Copy text"}</button>
          <button type="button" class=${o} title="Mis-tap? Back to drafts (doesn't touch LinkedIn)" @click=${()=>void this.act(t,"unpost")}>Undo</button>
          <button type="button" class="text-[12px] text-muted hover:text-red-600" @click=${()=>void this.removeDraft(t)}>Delete</button>
        </div>
        ${this.metricsForId===t.id?r`<div class="px-1 pt-3">${this.renderMetrics(t)}</div>`:d}
        <div class="flex items-center gap-1 mt-3 mb-2">
          ${["desktop","mobile"].map(a=>r`<button type="button"
            class="px-2.5 py-1 text-[11px] rounded-full ${this.postPreviewMode===a?"bg-hover text-ink font-medium":"text-muted hover:text-ink"}"
            @click=${()=>{this.postPreviewMode=a}}>${a==="mobile"?"Phone":"Desktop"}</button>`)}
        </div>
        <linkedin-preview .text=${t.body} .mode=${this.postPreviewMode} .imageUrl=${t.image_url??null} .authorName=${this.linkedin?.name??null}
          .stats=${{impressions:t.impressions,reactions:t.reactions,comments:t.comments}} .postedAt=${t.posted_at} .analyticsUrl=${n}></linkedin-preview>
      </section>`}renderTopicsPage(){return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
        <div class="max-w-[40rem] pb-6">
          ${this.verticals.length?r`<div class="mana-card overflow-hidden">
              <!-- A table like Published: how each topic is doing this week, and when it last went out (2026-12-06) -->
              <div class="flex items-center gap-3 px-3 py-2 text-[12px] text-muted border-b border-line">
                <span class="flex-1 min-w-0">Topic</span>
                <span class="pub-num pub-th">${this.wide?"This week":"Week"}</span>
                <span class="pub-date">${this.wide?"Last post":"Last"}</span>
              </div>
              <ul>${this.verticals.map((t,e)=>{const i=Math.max(0,...this.drafts.filter(n=>n.vertical_id===t.id&&n.status==="posted").map(n=>n.posted_at??0)),s=this.postedThisWeek(t);return r`
                <li class="pub-row relative ${this.topicDrag.dropClass(t.id)}" draggable="true"
                  @mousedown=${()=>this.topicDrag.arm(t.id)} @mouseup=${this.topicDrag.disarm}
                  @dragstart=${n=>this.topicDrag.onDragStart(n,t.id)} @dragend=${this.topicDrag.onDragEnd}
                  @dragover=${n=>this.topicDrag.onDragOver(n,t.id,e)} @dragleave=${this.topicDrag.onDragLeave}
                  @drop=${n=>this.topicDrag.onDrop(n,t.id,e)}>
                  <button type="button" class="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-hover ${this.topicDrag.isDragging(t.id)&&this.topicDrag.active?"opacity-40":""}"
                    @click=${()=>this.openWizard(t)}>
                    <span class="flex-1 min-w-0 text-sm text-ink truncate">${t.name}</span>
                    <span class="pub-num" title="${s} of ${t.posts_per_week} posts this week">${s} of ${t.posts_per_week}</span>
                    <span class="pub-date">${i?ul(i):"Not yet"}</span>
                  </button>
                </li>`})}</ul></div>`:r`<p class="px-1 py-6 text-center text-xs text-muted">No topics yet. New topic sets one up.</p>`}
        </div>
      </div>`}navRow(t,e){return r`
      <button type="button" class="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-sm text-left ${e.active?"bg-accent-soft text-ink font-medium":"text-muted hover:text-ink hover:bg-hover"}"
        @click=${e.onClick}>
        ${ot(e.icon,"w-4 h-4 shrink-0")}
        <span class="flex-1 min-w-0 truncate">${t}</span>
        ${e.badge?r`<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-soft text-accent font-medium">${e.badge}</span>`:d}
        ${e.count?r`<span class="text-xs text-muted">${e.count}</span>`:d}
      </button>`}toggleNav(){this.navHidden=!this.navHidden;try{localStorage.setItem("cockpit.publisher_nav_hidden",this.navHidden?"1":"0")}catch{}}startResize(t){const e=t.currentTarget,i=t.clientX,s=this.navWidth;e.setPointerCapture(t.pointerId);const n=a=>{this.navWidth=Math.min(cl,Math.max(ll,s+a.clientX-i))},o=()=>{e.removeEventListener("pointermove",n),e.removeEventListener("pointerup",o),e.removeEventListener("pointercancel",o);try{localStorage.setItem("cockpit.publisher_nav_width",String(this.navWidth))}catch{}};e.addEventListener("pointermove",n),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),t.preventDefault()}pipelineItems(){const t=i=>this.drafts.filter(s=>i.includes(dl(s))).length,e=this.view==="queue"||this.view==="post";return[{label:"Results",icon:"bar-chart",active:this.view==="results",count:0,onClick:()=>this.openResults()},{label:"Drafts",icon:"file-text",active:e&&this.stage==="draft",count:t(["draft","scheduled"]),onClick:()=>this.setStage("draft")},{label:"Published",icon:"send",active:e&&this.stage==="posted",count:t(["posted"]),onClick:()=>this.setStage("posted")},{label:"Topics",icon:"tag",active:this.view==="topics"||this.view==="wizard"&&this.wizardFrom==="topics",count:this.verticals.length>1?this.verticals.length:0,onClick:()=>this.openTopics()}]}openTopics(){this.view="topics",this.navOpen=!1}openResults(){this.view="results",this.navOpen=!1,this.loadInsights(!0)}renderNavRail(){const t="relative w-9 h-9 grid place-items-center rounded-lg";return r`
      <aside class="shrink-0 w-12 h-full flex flex-col items-center gap-1 pt-3 pb-2 bg-surface border-r border-line/60 overflow-y-auto">
        <button type="button" class="${t} text-muted hover:text-ink hover:bg-hover" aria-label="Show sidebar" title="Show sidebar"
          @click=${()=>this.toggleNav()}>${ot("layout-sidebar")}</button>
        ${this.pipelineItems().map(e=>r`<button type="button" class="${t} ${e.active?"bg-accent-soft text-ink":"text-muted hover:text-ink hover:bg-hover"}"
          aria-label=${e.label} title=${e.count?`${e.label} (${e.count})`:e.label} @click=${e.onClick}>${ot(e.icon)}</button>`)}
        <div class="flex-1"></div>
        <button type="button" class="${t} ${this.view==="settings"?"bg-accent-soft text-ink":"text-muted hover:text-ink hover:bg-hover"}"
          aria-label="Settings" title="Settings" @click=${()=>{this.view="settings",this.navOpen=!1}}>${ot("settings")}</button>
      </aside>`}renderNav(){return r`
      ${this.wide?r`<div class="flex justify-end pr-2 pt-3 pb-1 shrink-0">
        <button type="button" class="w-8 h-8 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-hover"
          aria-label="Hide sidebar" title="Hide sidebar" @click=${()=>this.toggleNav()}>${ot("layout-sidebar")}</button>
      </div>`:d}
      <nav class="flex-1 min-h-0 overflow-y-auto px-2 ${this.wide?"":"pt-3"} pb-2" aria-label="Publisher">
        ${this.pipelineItems().map(t=>this.navRow(t.label,t))}
      </nav>
      <div class="px-2 pb-2 shrink-0 border-t border-line/60 pt-2">
        ${this.navRow("Settings",{icon:"settings",active:this.view==="settings",onClick:()=>{this.view="settings",this.navOpen=!1}})}
      </div>`}renderResults(){const t=lo(),e=this.resultsRange==="all"?0:t-Number(this.resultsRange)*86400,i=this.drafts.filter(k=>k.status==="posted"&&!Jt(k)&&(this.activeVerticalId==null||k.vertical_id===this.activeVerticalId)),s=i.filter(k=>(k.posted_at??k.created_at)>=e),n=this.resultsRange==="all"?"all time":`last ${this.resultsRange} days`;if(!s.length)return r`<div class="flex-1 min-h-0 overflow-y-auto p-3"><div class="max-w-[65rem]">
      <p class="mana-card px-4 py-8 text-center text-sm text-muted">Nothing published in the ${n}.</p></div></div>`;const o=k=>Math.round(k).toLocaleString(),a=k=>k>=1e4?`${Math.round(k/1e3)}k`:k>=1e3?`${(k/1e3).toFixed(1)}k`:String(Math.round(k)),l=(k,P)=>P>0?`${(k/P*100).toFixed(k/P<.1?1:0)}%`:"",c=(k,P)=>k.reduce((Tt,Xt)=>Tt+(Xt[P]??0),0),u=s.filter(k=>k.impressions!=null),p=c(u,"impressions"),g=c(s,"reactions"),f=c(s,"comments"),b=k=>{const P=k.filter(Tt=>Tt.impressions);return l(c(P,"reactions")+c(P,"comments"),c(P,"impressions"))},y=this.activeVerticalId==null?this.verticals:this.verticals.filter(k=>k.id===this.activeVerticalId),x=ms(t),w=i.filter(k=>(k.posted_at??0)>=x).length,S=y.reduce((k,P)=>k+P.posts_per_week,0),F=r`<svg viewBox="0 0 24 24" class="w-4 h-4 text-[var(--link)]" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,z=(k,P,Tt,Xt,bi)=>r`
      <div class="mana-card px-4 py-3.5 min-w-0">
        <div class="flex items-center gap-1.5 text-[13px] text-ink">${k}</div>
        <div class="mt-1.5 flex items-baseline gap-2 min-w-0">
          <span class="text-2xl font-semibold text-ink tabular-nums">${P}</span>
          ${Tt?r`<span class="text-[15px] font-medium text-ink tabular-nums">${Tt}</span><span class="text-[12px] text-muted truncate">${Xt}</span>`:d}
        </div>
        <div class="mt-1 text-[12px] text-muted truncate">${bi}</div>
      </div>`,K=this.resultsRange!=="all",ct=k=>{const P=new Date(k*1e3);if(!K)return{key:`${P.getFullYear()}-${String(P.getMonth()+1).padStart(2,"0")}`,label:P.toLocaleDateString(void 0,{month:"short"})};const Tt=ms(k);return{key:String(Tt),label:new Date(Tt*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric"})}},$=new Map;if(K)for(let k=ms(e);k<=t;k+=7*86400){const P=ct(k);$.set(P.key,{label:P.label,imp:0,posts:0})}else{const k=new Date(Math.min(...s.map(P=>P.posted_at??P.created_at))*1e3);for(let P=new Date(k.getFullYear(),k.getMonth(),1);P.getTime()<=t*1e3;P.setMonth(P.getMonth()+1)){const Tt=ct(P.getTime()/1e3);$.set(Tt.key,{label:Tt.label,imp:0,posts:0})}}for(const k of s){const P=$.get(ct(k.posted_at??k.created_at).key);P&&(P.imp+=k.impressions??0,P.posts+=1)}const M=[...$.values()],J=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim(),ze={type:"bar",data:{labels:M.map(k=>k.label),datasets:[{label:"Impressions",data:M.map(k=>k.imp),backgroundColor:J("--link")||"#0a66c2",borderRadius:4,maxBarThickness:44}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{callbacks:{afterLabel:k=>{const P=M[k.dataIndex]?.posts??0;return`${P} post${P===1?"":"s"}`}}}},scales:{x:{grid:{display:!1},border:{display:!1},ticks:{color:J("--muted")}},y:{beginAtZero:!0,border:{display:!1},grid:{color:J("--line")},ticks:{color:J("--muted"),maxTicksLimit:4,callback:k=>a(Number(k))}}}}},wt=(k,P,Tt)=>r`
      <section class="mana-card px-4 pt-3.5 pb-1">
        <h3 class="text-[15px] font-semibold text-ink">${k}</h3>
        <table class="mt-2 w-full text-[13px] tabular-nums">
          <thead><tr class="text-muted border-b border-line">
            <th class="py-2 pr-3 text-left font-medium">${P}</th>
            <th class="py-2 pl-3 text-right font-medium">Posts</th>
            ${this.wide?r`<th class="py-2 pl-3 text-right font-medium">Impressions</th>`:d}
            <th class="py-2 pl-3 text-right font-medium">${this.wide?"Per post":"Avg"}</th>
            ${this.wide?r`<th class="py-2 pl-3 text-right font-medium">Reactions</th><th class="py-2 pl-3 text-right font-medium">Comments</th>`:d}
            <th class="py-2 pl-3 text-right font-medium">Engaged</th>
          </tr></thead>
          <tbody>${Tt.map(Xt=>{const bi=Xt.list.filter(Od=>Od.impressions!=null),Ka=c(bi,"impressions"),Wa=b(Xt.list);return r`<tr class="border-b border-line last:border-0">
              <td class="py-2.5 pr-3 text-ink truncate max-w-[16rem]">${Xt.name}</td>
              <td class="py-2.5 pl-3 text-right text-ink">${Xt.list.length}</td>
              ${this.wide?r`<td class="py-2.5 pl-3 text-right text-ink">${bi.length?o(Ka):""}</td>`:d}
              <td class="py-2.5 pl-3 text-right text-ink">${bi.length?o(Ka/bi.length):""}</td>
              ${this.wide?r`<td class="py-2.5 pl-3 text-right text-ink">${c(Xt.list,"reactions")||""}</td><td class="py-2.5 pl-3 text-right text-ink">${c(Xt.list,"comments")||""}</td>`:d}
              <td class="py-2.5 pl-3 text-right">${Wa?r`<span class="pub-pill">${Wa}</span>`:""}</td>
            </tr>`})}</tbody>
        </table>
      </section>`,Ke=Object.keys(ho).map(k=>({name:ho[k],list:s.filter(P=>P.pillar===k)})).filter(k=>k.list.length).sort((k,P)=>c(P.list,"impressions")/P.list.length-c(k.list,"impressions")/k.list.length),ps=y.map(k=>({name:k.name,list:s.filter(P=>P.vertical_id===k.id)})).filter(k=>k.list.length);return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
       <div class="max-w-[65rem] space-y-3 pb-6">
        <div class="grid grid-cols-2 ${this.wide?"lg:grid-cols-4":""} gap-3">
          ${z(r`${F}<span>LinkedIn</span>`,u.length?o(p):"",b(s),"engaged",`impressions on ${s.length} post${s.length===1?"":"s"}`)}
          ${z("Posts",String(s.length),"","",S?`${w} of ${S} this week`:`${w} this week`)}
          ${z("Reactions",g?o(g):"",u.length&&g?a(g/s.length):"","per post",p?`${(g/p*1e3).toFixed(1)} per 1,000 impressions`:"")}
          ${z("Comments",f?o(f):"",f?a(f/s.length):"","per post",`on ${s.filter(k=>k.comments).length} of ${s.length} posts`)}
        </div>
        <section class="mana-card px-4 pt-3.5 pb-3">
          <div class="flex items-baseline justify-between gap-3">
            <h3 class="text-[15px] font-semibold text-ink">Impressions</h3>
            <span class="text-[12px] text-muted tabular-nums">${o(p)} · ${n}</span>
          </div>
          <finance-chart class="block mt-2" label="Impressions per ${K?"week":"month"}" .config=${ze} height="220px"></finance-chart>
        </section>
        ${wt("Formats","Format",Ke)}
        ${ps.length>1?wt("Topics","Topic",ps):d}
       </div>
      </div>`}async loadInsights(t=!1){const e=this.drafts.filter(i=>i.status==="posted").map(i=>`${i.id}:${i.pillar}:${i.posted_at}:${i.impressions}:${i.reactions}:${i.comments}:${i.leads}`).join(",");if(!(!t&&e===this.insightsFor&&this.insights)){this.insightsFor=e;try{const i=await fetch("/api/publisher/insights");i.ok&&(this.insights=(await i.json()).insights)}catch{}}}renderEditor(){const t=this.composing?null:this.drafts.find(n=>n.id===this.editorId)??null;if(!this.composing&&!t&&this.editorId!==this.createdId)return r`<p class="p-6 text-center text-xs text-muted">That post is gone.</p>`;const e=this.verticals.find(n=>n.id===(t?.vertical_id??this.activeVerticalId))??this.verticals[0],i=this.drafts.filter(n=>n.id!==t?.id),s=e?Nd(e,i,lo(),this.takenTimes(t?.id)):null;return r`<publisher-editor class="flex flex-col flex-1 min-h-0"
      .draft=${t} .topics=${this.verticals} .defaultTopicId=${this.activeVerticalId??this.verticals[0]?.id??null} .defaultScheduleAt=${s}
      .backLabel=${ro.find(n=>n.key===this.stage).label}
      .linkedinConnected=${!!this.linkedin?.connected} .webhookConfigured=${this.webhookConfigured} .twoCol=${this.twoCol} .authorName=${this.linkedin?.name??null}
      .renderImage=${n=>this.renderDraftImage(n)}
      .improving=${t!=null&&this.improving.includes(t.id)}
      .aiWriting=${this.composing&&(this.aiStartedAt!==null||this.generating)} .aiError=${this.composing?this.aiError:""}
      @ai-draft=${n=>void this.draftWithAi(n.detail)}
      @changed=${()=>void this.refresh()}
      @improved=${n=>{const o=this.drafts.find(a=>a.id===n.detail.id);o&&(!o.image_url||n.detail.image)&&!this.imaging.includes(o.id)&&this.genImage(o,n.detail.image)}}
      @opened=${n=>{this.composing=!1,this.editorId=n.detail.id,this.createdId=n.detail.id}}
      @moved=${n=>this.follow(n.detail.stage)}
      @close=${()=>void this.closeEditor()}
      @force-close=${()=>this.leaveEditor()}></publisher-editor>`}renderMainHeader(){if(this.view==="editor")return d;const t=this.view==="queue",e=this.verticals.length===1?this.verticals[0]:null,i=ro.find(u=>u.key===this.stage).label,s=this.view==="settings"?"Settings":this.view==="wizard"?this.wizardEditId!=null?"":"New topic":this.view==="results"?"Results":this.view==="topics"?"Topics":this.view==="post"?"":i,n=t&&this.stage==="posted",o=this.view==="wizard"&&this.wizardEditId==null?"max-w-lg":t?"":this.view==="results"?"max-w-[65rem]":"max-w-[40rem]",a=this.view==="wizard"&&this.wizardEditId!=null,l=(u,p)=>r`<button type="button" class="flex items-center h-8 pl-1 pr-2 -ml-1 rounded-lg text-sm font-medium text-accent hover:bg-hover min-w-0"
      @click=${p}>${ot("chevron-left")} <span class="truncate">${u}</span></button>`,c="shrink-0 w-8 h-8 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-hover";return r`
      <header class="px-3 pt-3 shrink-0"><div class="${o} ${this.view==="post"?"mx-auto":""} w-full flex items-center gap-2 px-1 py-1">
        ${a?l(this.wizardFrom==="topics"?"Topics":this.verticals.find(u=>u.id===this.wizardEditId)?.name??"Back",()=>void this.closeEditForm()):this.view==="post"?l("Published",()=>this.setStage("posted")):this.wide?d:r`<button type="button" class="${c} -ml-2 text-accent" aria-label="Menu" title="Menu" @click=${()=>{this.navOpen=!0}}>${ot("chevron-left")}</button>`}
        <div class="${this.wide?"flex-1 min-w-0 min-h-8 flex flex-col justify-center":"flex-1 min-w-[4.5rem]"}">
          ${s?r`<h3 class="text-sm font-semibold text-ink truncate" title=${s}>${s}</h3>`:d}
          ${t&&this.stage==="draft"&&e?r`<span class="block text-[11px] text-muted tabular-nums truncate">${this.postedThisWeek(e)} of ${e.posts_per_week} posted this week</span>`:d}
        </div>
        ${this.view==="results"?r`<select aria-label="Period" class="${this.wide?"shrink-0":"w-[7.25rem] min-w-0"} h-8 pl-2 pr-7 text-sm rounded-lg border border-line bg-bg text-ink"
          @change=${u=>{this.resultsRange=u.target.value}}>
          ${[["30","Last 30 days","30 days"],["90","Last 90 days","90 days"],["all","All time","All time"]].map(([u,p,g])=>r`<option value=${u} ?selected=${this.resultsRange===u}>${this.wide?p:g}</option>`)}
        </select>`:d}
        ${this.view==="results"&&this.verticals.length>1?r`<select aria-label="Topic" class="${this.wide?"shrink-0 max-w-[10rem]":"w-[5.5rem] min-w-0"} h-8 pl-2 pr-7 text-sm rounded-lg border border-line bg-bg text-ink truncate"
          @change=${u=>{const p=Number(u.target.value);this.setVertical(p>0?p:null),this.view="results"}}>
          <option value="0" ?selected=${this.activeVerticalId===null}>${this.wide?"All topics":"All"}</option>
          ${this.verticals.map(u=>r`<option value=${u.id} ?selected=${this.activeVerticalId===u.id}>${u.name}</option>`)}
        </select>`:d}
        ${t&&!n&&e?r`<button type="button" class=${c} aria-label=${`Settings for ${e.name}`} title="Topic settings" @click=${()=>this.openWizard(e)}>${ot("settings")}</button>`:d}
        ${t&&this.verticals.length?r`<button type="button" class="shrink-0 flex items-center gap-1.5 h-8 ${this.wide?"px-2.5":"w-8 justify-center"} rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          title="Write a new post" aria-label="Write a new post" @click=${()=>this.openCompose()}>${ot("square-pen","w-3.5 h-3.5")}${this.wide?" New post":d}</button>`:d}
        ${this.view==="topics"?r`<button type="button" class="shrink-0 flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          @click=${()=>this.openWizard()}>${ot("plus","w-3.5 h-3.5")} New topic</button>`:d}
      </div></header>`}render(){const t=this.wide?!this.navHidden:this.navOpen,e=this.wide||!this.navOpen;return r`
      <div class="relative h-full min-h-0 bg-bg p-3 lg:pl-6 overflow-hidden">
      <div class="publisher-tool-surface flex h-full min-h-0 w-full max-w-[80rem] ${this.chatOpen?"mr-auto":"mx-auto"} overflow-hidden rounded-lg border border-card-border shadow-[var(--card-shadow)]">
        ${this.wide&&this.navHidden?this.renderNavRail():d}
        <aside class="${t?"flex":"hidden"} relative flex-col h-full min-h-0 overflow-hidden bg-surface ${this.wide?"shrink-0 border-r border-line/60":"flex-1 min-w-0"}"
          style=${this.wide?`width:${this.navWidth}px`:""}>
          ${this.renderNav()}
          ${this.wide?r`<div class="absolute top-0 bottom-0 -right-1 w-2 z-10 cursor-col-resize hover:bg-accent/30 transition-colors" role="separator" aria-orientation="vertical"
            title="Drag to resize, double-click to reset"
            @pointerdown=${i=>this.startResize(i)}
            @dblclick=${()=>{this.navWidth=As;try{localStorage.setItem("cockpit.publisher_nav_width",String(As))}catch{}}}></div>`:d}
        </aside>
        <section class="${e?"flex":"hidden"} flex-col flex-1 min-w-0 min-h-0">
          ${this.renderMainHeader()}
          ${this.view==="wizard"?this.wizardEditId!=null?this.renderEditForm():this.renderWizard():this.view==="settings"?this.renderSettingsPage():this.view==="results"?this.renderResults():this.view==="post"?this.renderPostPage():this.view==="topics"?this.renderTopicsPage():this.view==="editor"?this.renderEditor():this.renderQueue()}
        </section>
        ${this.libraryFor!==null?r`
          <notes-media-library .tab=${"all"}
            @close=${()=>{this.libraryFor=null}}
            @insert=${i=>{const s=this.libraryFor;this.libraryFor=null;const n=this.drafts.find(o=>o.id===s);n&&this.setDraftImage(n,i.detail.url)}}></notes-media-library>`:d}
        ${this.renderToast()}
        ${this.renderDialog()}
        ${this.renderDescribeDialog()}
      </div>
      </div>
    `}};E([v({type:Boolean})],C.prototype,"chatOpen",2);E([h()],C.prototype,"verticals",2);E([h()],C.prototype,"drafts",2);E([h()],C.prototype,"webhookConfigured",2);E([h()],C.prototype,"linkedinConfigured",2);E([h()],C.prototype,"loading",2);E([h()],C.prototype,"fromCopy",2);E([h()],C.prototype,"activeVerticalId",2);E([h()],C.prototype,"draftSort",2);E([h()],C.prototype,"stage",2);E([h()],C.prototype,"view",2);E([h()],C.prototype,"postId",2);E([h()],C.prototype,"wide",2);E([h()],C.prototype,"navOpen",2);E([h()],C.prototype,"navWidth",2);E([h()],C.prototype,"navHidden",2);E([h()],C.prototype,"wizardEditId",2);E([h()],C.prototype,"wizardStep",2);E([h()],C.prototype,"wizard",2);E([h()],C.prototype,"wizardLang",2);E([h()],C.prototype,"wizardFormality",2);E([h()],C.prototype,"langOther",2);E([h()],C.prototype,"editPostsPerWeek",2);E([h()],C.prototype,"editImageDna",2);E([h()],C.prototype,"editImageRefs",2);E([h()],C.prototype,"imaging",2);E([h()],C.prototype,"improving",2);E([h()],C.prototype,"imageErrors",2);E([h()],C.prototype,"imagePromptFor",2);E([h()],C.prototype,"describingFor",2);E([h()],C.prototype,"libraryFor",2);E([h()],C.prototype,"saving",2);E([h()],C.prototype,"editingId",2);E([h()],C.prototype,"editBody",2);E([h()],C.prototype,"composing",2);E([h()],C.prototype,"editorId",2);E([h()],C.prototype,"twoCol",2);E([h()],C.prototype,"aiTopicId",2);E([h()],C.prototype,"aiStartedAt",2);E([h()],C.prototype,"aiError",2);E([h()],C.prototype,"generating",2);E([h()],C.prototype,"genStartedAt",2);E([h()],C.prototype,"webhookUrl",2);E([h()],C.prototype,"webhookSecret",2);E([h()],C.prototype,"linkedinToken",2);E([h()],C.prototype,"linkedin",2);E([h()],C.prototype,"liClientId",2);E([h()],C.prototype,"liClientSecret",2);E([h()],C.prototype,"liSaving",2);E([h()],C.prototype,"showLegacy",2);E([h()],C.prototype,"postUrlForId",2);E([h()],C.prototype,"postUrlDraft",2);E([h()],C.prototype,"syncingId",2);E([h()],C.prototype,"copiedId",2);E([h()],C.prototype,"researchOpenId",2);E([h()],C.prototype,"toastMsg",2);E([h()],C.prototype,"ask",2);E([h()],C.prototype,"insights",2);E([h()],C.prototype,"resultsRange",2);E([h()],C.prototype,"postPreviewMode",2);E([h()],C.prototype,"metricsForId",2);E([h()],C.prototype,"metricsDraft",2);C=E([T("publisher-section")],C);const xd="mana.cockpit.ideasCache";let ki=null;function nb(){if(ki)return ki;try{const t=localStorage.getItem(xd);t&&(ki=JSON.parse(t))}catch{}return ki}function wd(t){if(ki!==t){ki=t;try{localStorage.setItem(xd,JSON.stringify(t))}catch{}}}var ob=Object.defineProperty,ab=Object.getOwnPropertyDescriptor,mt=(t,e,i,s)=>{for(var n=s>1?void 0:s?ab(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&ob(e,i,n),n};const pl="mana.cockpit.ideasCollapsed",po="mana.cockpit.ideasSection.title",mo="Backlog",rb='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';let lt=class extends D{constructor(){super(...arguments),this.tabbed=!1,this.taskQuery="",this.collapsed=!1,this.showHidden=!1,this.editingTitle=!1,this.titleValue=mo,this.ideas=[],this.highlightIds=sn("idea"),this.onFresh=()=>{this.highlightIds=sn("idea")},this.flash=new en(this,"idea"),this.adding=!1,this.newText="",this.editingId=null,this.editText="",this.dragOverId=null,this.dragOverPos=null,this.dragOverCommit=!1,this.draggingId=null,this.movingIds=new Set,this.onIdeasChanged=()=>{this.load()},this.onOpsEvent=t=>{const e=t.detail;!e||e.action!=="refresh"||(this.flash.take(e),e.added?.kind==="idea"&&Sn("idea",e.added.id),this.load())},this.lastEmittedCount=-1,this.onPendingDelete=()=>this.requestUpdate(),this.swiped=new WeakSet,this.onCommitDragOver=t=>{t.dataTransfer?.types.includes("text/x-commit-id")&&(t.preventDefault(),t.dataTransfer.dropEffect="move",this.dragOverCommit=!0)},this.onCommitDragLeave=()=>{this.dragOverCommit=!1},this.onCommitDrop=async t=>{const e=t.dataTransfer?.getData("text/x-commit-id");if(!e)return;t.preventDefault(),this.dragOverCommit=!1;const i=(t.dataTransfer?.getData("text/plain")||"").trim();i&&await Ma(Number(e),i)}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(pl)==="1",this.titleValue=localStorage.getItem(po)??mo,fetch("/api/settings").then(t=>t.json()).then(t=>{const e=t["ui.section.ideas.title"];e&&(this.titleValue=e,localStorage.setItem(po,e))}).catch(()=>{}),this.ideas=nb()??[],this.load(),document.addEventListener("mana-ideas-changed",this.onIdeasChanged),document.addEventListener("ops-event",this.onOpsEvent),window.addEventListener(ai,this.onPendingDelete),document.addEventListener(Yi,this.onFresh),this.onFresh()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(ai,this.onPendingDelete),document.removeEventListener(Yi,this.onFresh),document.removeEventListener("mana-ideas-changed",this.onIdeasChanged),document.removeEventListener("ops-event",this.onOpsEvent)}clearHighlight(t){Uc("idea",t)}attachSwipes(){const t=e=>{const i=Number(e.dataset.rowKey?.replace("idea:",""));return this.ideas.find(s=>s.id===i)??null};for(const e of this.querySelectorAll("li.idea-li"))this.swiped.has(e)||(this.swiped.add(e),Ea(e,{onRight:()=>{const i=t(e);i&&this.moveToWeek(i)},onLeft:()=>{const i=t(e);i&&qo(i)}}))}updated(){this.attachSwipes(),wd(this.ideas);const t=this.ideas.filter(i=>!i.hidden).length;if(t!==this.lastEmittedCount&&(this.lastEmittedCount=t,document.dispatchEvent(new CustomEvent("mana-ideas-count",{detail:{count:t}}))),this.editingId==null)return;const e=this.querySelector("textarea.idea-edit");e&&this.autoGrow(e)}autoGrow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}async load(){try{const e=await(await fetch("/api/ideas")).json();this.ideas=e.ideas}catch{}}startEditTitle(t){t.stopPropagation(),this.editingTitle=!0}commitTitleEdit(t){const e=t.trim()||mo;this.editingTitle=!1,this.titleValue=e,localStorage.setItem(po,e),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.ideas.title":e})})}onTitleKey(t){t.key==="Enter"?(t.preventDefault(),this.commitTitleEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}toggleCollapsed(){this.collapsed=!this.collapsed,localStorage.setItem(pl,this.collapsed?"1":"0")}async toggleHidden(t,e){this.ideas=this.ideas.map(i=>i.id===t?{...i,hidden:e}:i);try{await Ie(`/api/ideas/${t}`,{hidden:e})}catch{this.ideas=this.ideas.map(i=>i.id===t?{...i,hidden:!e}:i)}}async finish(t){if(!this.movingIds.has(t.id)){this.movingIds.add(t.id);try{await Pp(t.id,t.text)}finally{this.movingIds.delete(t.id)}}}async moveToWeek(t){if(!this.movingIds.has(t.id)){this.movingIds.add(t.id);try{await Tn(t.id,t.text)}finally{this.movingIds.delete(t.id)}}}beginAdd(t){t.stopPropagation(),this.cancelEdit(),this.adding=!0,this.newText=""}async commitAdd(t=!1){if(!this.adding)return;const e=this.newText.trim();if(this.newText="",!e){this.adding=!1;return}t||(this.adding=!1);try{const i=await Ft("/api/ideas",{text:e});this.ideas=[...this.ideas,{id:i.id,text:e,hidden:!1}]}catch{}}onAddKey(t){t.key==="Enter"?(t.preventDefault(),this.commitAdd(!0)):t.key==="Escape"&&(t.preventDefault(),this.adding=!1,this.newText="")}startEdit(t){if(se()){ri({kind:"idea",id:t.id,text:t.text,hidden:t.hidden});return}this.adding=!1,this.editingId=t.id,this.editText=t.text}cancelEdit(){this.editingId=null,this.editText=""}async commitEdit(){const t=this.editingId;if(t===null)return;const e=this.editText.trim();this.cancelEdit(),e&&await this.saveText(t,e)}async saveText(t,e){const i=this.ideas;this.ideas=this.ideas.map(s=>s.id===t?{...s,text:e}:s);try{await Ie(`/api/ideas/${t}`,{text:e})}catch{this.ideas=i}}onEditKey(t){t.key==="Enter"?(t.preventDefault(),this.commitEdit()):t.key==="Escape"&&(t.preventDefault(),this.cancelEdit())}onRowTap(t,e){!se()||t.target.closest("button, a")||(this.clearHighlight(e.id),this.startEdit(e))}onContextMenu(t,e){se()||sd(t,e.text,i=>void this.saveText(e.id,i))||t.target.closest("a")||(t.preventDefault(),this.clearHighlight(e.id),Kc({anchor:t.currentTarget,point:{x:t.clientX,y:t.clientY},label:e.text,onQuote:()=>Pa(e.text,"the parked list",`idea:${e.id}`),onFix:()=>zc(e.id,e.text)}))}onDragStart(t,e){if(this.draggingId=e,t.dataTransfer){t.dataTransfer.setData("text/x-idea-id",String(e));const i=this.ideas.find(s=>s.id===e);i&&t.dataTransfer.setData("text/plain",i.text),t.dataTransfer.effectAllowed="move"}}onDragEnd(){this.draggingId=null,this.dragOverId=null,this.dragOverPos=null}onDragOver(t,e){if(!t.dataTransfer?.types.includes("text/x-idea-id"))return;t.preventDefault(),t.dataTransfer.dropEffect="move";const i=t.currentTarget.getBoundingClientRect();this.dragOverId=e,this.dragOverPos=t.clientY<i.top+i.height/2?"before":"after"}onDragLeave(){this.dragOverId=null,this.dragOverPos=null}async onDrop(t,e){const i=t.dataTransfer?.getData("text/x-idea-id"),s=i?Number(i):NaN,n=this.dragOverPos;if(this.dragOverId=null,this.dragOverPos=null,this.draggingId=null,!Number.isFinite(s)||s===e)return;t.preventDefault();const o=this.ideas.slice(),a=o.findIndex(g=>g.id===s),l=o.findIndex(g=>g.id===e);if(a<0||l<0)return;const[c]=o.splice(a,1);if(!c)return;const u=l-(a<l?1:0)+(n==="after"?1:0);o.splice(u,0,c),this.ideas=o;const p=o.find(g=>g.id===e);p&&c.hidden!==p.hidden&&this.toggleHidden(s,p.hidden);try{await Ft(`/api/ideas/${s}/reorder`,{index:u})}catch{this.load()}}onListDragOver(t){t.dataTransfer?.types.includes("text/x-idea-id")&&(t.preventDefault(),t.dataTransfer.dropEffect="move")}onListDrop(t,e){if(t.defaultPrevented)return;const i=t.dataTransfer?.getData("text/x-idea-id"),s=i?Number(i):NaN;if(this.onDragEnd(),!Number.isFinite(s))return;t.preventDefault();const n=this.ideas.find(o=>o.id===s);n&&n.hidden!==e&&this.toggleHidden(s,e)}renderHiddenToggle(t){return t.length===0?d:Oa({open:this.showHidden,label:`${t.length} hidden`,controls:"hidden-ideas",onToggle:()=>{this.showHidden=!this.showHidden}})}renderIdeas(t,e){const i=e==="hidden-ideas";return r`
      <ul id=${e} class="flex flex-col" style="min-height:8px;"
        @dragover=${this.onListDragOver}
        @drop=${s=>this.onListDrop(s,i)}>
        ${t.map(s=>this.editingId===s.id?r`
                <li class="flex items-center gap-2 py-1.5 pl-4 pr-2 -mx-2 rounded bg-hover border-t-2 border-b-2 border-transparent">
                  <span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                  <span
                    class="shrink-0 inline-flex rounded-full border-line"
                    style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
                  ></span>
                  <textarea
                    class="idea-edit flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none p-0 resize-none overflow-hidden leading-snug"
                    rows="1"
                    autofocus
                    data-quote-from="the parked list"
                    .value=${this.editText}
                    @input=${n=>{this.editText=n.target.value,this.autoGrow(n.target)}}
                    @keydown=${this.onEditKey}
                    @paste=${rn}
                    @blur=${()=>void this.commitEdit()}
                  ></textarea>
                </li>
              `:r`
                <li
                  data-row-key=${`idea:${s.id}`}
                  data-flash=${this.flash.key(s.id)}
                  class="idea-li wk-row flex items-center gap-2 py-1.5 pl-4 pr-2 -mx-2 rounded hover:bg-hover group/idea ${this.flash.cls(s.id)}
                    ${this.dragOverId===s.id&&this.dragOverPos==="before"?"border-t-2 border-t-accent":this.dragOverId===s.id&&this.dragOverPos==="after"?"border-b-2 border-b-accent":"border-t-2 border-b-2 border-transparent"}"
                  draggable=${this.draggingId===s.id?"true":"false"}
                  @dragstart=${n=>this.onDragStart(n,s.id)}
                  @dragend=${()=>this.onDragEnd()}
                  @dragover=${n=>this.onDragOver(n,s.id)}
                  @dragleave=${()=>this.onDragLeave()}
                  @drop=${n=>this.onDrop(n,s.id)}
                  @click=${n=>this.onRowTap(n,s)}
                  @contextmenu=${n=>this.onContextMenu(n,s)}
                >
                  <span
                    class="idea-handle shrink-0 cursor-grab text-muted opacity-0 group-hover/idea:opacity-60 hover:!opacity-100 select-none leading-none"
                    title="Drag to reorder"
                    style="font-size:14px;letter-spacing:-1px;"
                    @mousedown=${()=>{this.draggingId=s.id}}
                    @mouseup=${()=>{this.draggingId===s.id&&(this.draggingId=null)}}
                  >⠿</span>
                  ${""}
                  <button
                    type="button"
                    class="idea-check row-check shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-transparent border-line hover:border-ink"
                    style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
                    title="Done: moves it into this week's Done list"
                    aria-label=${`Mark done this week: ${s.text}`}
                    @click=${n=>{n.stopPropagation(),this.finish(s)}}
                  ></button>
                  <div class="flex-1 min-w-0 flex items-center gap-2">
                  <span
                    class="flex-1 min-w-0 text-sm cursor-text ${this.highlightIds.has(s.id)?"font-medium":"text-ink"}"
                    style=${!s.hidden&&this.highlightIds.has(s.id)?"color:var(--nsc-green);":""}
                    data-quote-from="the parked list"
                    @click=${n=>{n.stopPropagation(),this.clearHighlight(s.id),id(n.currentTarget)||this.startEdit(s)}}
                  >${td(s.text)}</span>
                  ${""}
                  ${s.hidden?r`<button
                    type="button"
                    class="shrink-0 text-muted opacity-0 group-hover/idea:opacity-100 focus:opacity-100 hover:text-ink transition-opacity"
                    style="width:14px;height:14px;display:inline-flex;"
                    title="Show in the list again"
                    aria-label=${`Show item: ${s.text}`}
                    @click=${n=>{n.stopPropagation(),this.toggleHidden(s.id,!1)}}
                  >${tt(Si(Ti.eye))}</button>`:d}
                  <button
                    type="button"
                    class="shrink-0 text-muted opacity-0 group-hover/idea:opacity-100 hover:text-red-400 transition-opacity"
                    style="width:14px;height:14px;display:inline-flex;"
                    title=${s.hidden?"Delete for good":"Hide (Undo for a few seconds)"}
                    aria-label=${s.hidden?"Delete for good":"Hide"}
                    @click=${n=>{n.stopPropagation(),qo(s)}}
                  >
                    ${tt(rb)}
                  </button>
                  </div>
                </li>
              `)}
      </ul>
    `}render(){const t=La(this.taskQuery),e=this.ideas.filter(o=>!Ca(`idea:${o.id}`)&&(!t||t(o.text))),i=e.filter(o=>o.hidden),s=e.filter(o=>!o.hidden),n=this.tabbed||!this.collapsed;return r`
      <section
        class="group/section-header flex flex-col gap-1"
        style=${this.dragOverCommit?"box-shadow: inset 0 0 0 1.5px var(--accent); border-radius:12px;":""}
        @dragover=${this.onCommitDragOver}
        @dragleave=${this.onCommitDragLeave}
        @drop=${this.onCommitDrop}
      >
        ${this.tabbed?d:r`<header
              class="flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleCollapsed}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${tt(this.collapsed?ds:cs)}</span
              >
              ${this.editingTitle?r`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${o=>o.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${o=>this.commitTitleEdit(o.target.value)}
                  />`:r`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
              ${this.ideas.length>0?r`<span
                    class="text-[11px] text-muted px-2 py-0.5 rounded-full leading-none"
                    style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
                    >${this.ideas.length}</span
                  >`:d}
              <span class="flex-1"></span>
            </header>`}

        ${n?r`
              ${this.renderIdeas(s,"active-ideas")}
              ${t?d:this.adding?r`
                    <div class="flex items-center gap-2 py-1 pl-4 pr-2 -mx-2">
                      <span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                      <span class="shrink-0 inline-flex rounded-full border-line" style="width:16px;height:16px;border-width:1.5px;border-style:solid;"></span>
                      <input
                        class="flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none"
                        type="text"
                        placeholder="New idea..."
                        autofocus
                        .value=${this.newText}
                        @input=${o=>this.newText=o.target.value}
                        @keydown=${this.onAddKey}
                        @paste=${rn}
                        @blur=${()=>void this.commitAdd()}
                      />
                    </div>
                  `:r`
                    <div
                      class="flex items-center gap-2 py-1 pl-4 pr-2 -mx-2 rounded hover:bg-hover cursor-text"
                      @click=${()=>{this.cancelEdit(),this.adding=!0,this.newText=""}}
                    >
                      <span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                      <span class="shrink-0 inline-flex rounded-full opacity-30" style="width:16px;height:16px;border-width:1.5px;border-style:dashed;border-color:currentColor;"></span>
                      <span class="text-sm text-muted opacity-50">New idea...</span>
                    </div>
                  `}
              ${t?r`
                    <p class=${e.length?"sr-only":"px-4 py-2 text-sm text-muted"} role="status">${e.length?`${e.length} matching item${e.length===1?"":"s"}`:"No matching items"}</p>
                    ${i.length>0?r`<div class="mt-3 px-4 text-xs text-muted">Hidden</div>`:d}
                  `:this.renderHiddenToggle(i)}
              ${(t?i.length>0:this.showHidden)?this.renderIdeas(i,"hidden-ideas"):d}
            `:d}
      </section>
    `}};mt([v({type:Boolean})],lt.prototype,"tabbed",2);mt([v({attribute:!1})],lt.prototype,"taskQuery",2);mt([h()],lt.prototype,"collapsed",2);mt([h()],lt.prototype,"showHidden",2);mt([h()],lt.prototype,"editingTitle",2);mt([h()],lt.prototype,"titleValue",2);mt([h()],lt.prototype,"ideas",2);mt([h()],lt.prototype,"highlightIds",2);mt([h()],lt.prototype,"adding",2);mt([h()],lt.prototype,"newText",2);mt([h()],lt.prototype,"editingId",2);mt([h()],lt.prototype,"editText",2);mt([h()],lt.prototype,"dragOverId",2);mt([h()],lt.prototype,"dragOverPos",2);mt([h()],lt.prototype,"dragOverCommit",2);mt([h()],lt.prototype,"draggingId",2);lt=mt([T("ideas-section")],lt);const lb=3e3;let ml=null;function fl(){const t=ml;return ml=null,t&&Date.now()-t.at<lb?t:null}let gl=null,fo=null,go=null,bo=null;function cb(){gl?.close(),gl=null,fo&&clearTimeout(fo),fo=null,bo&&clearTimeout(bo),bo=null,go&&clearTimeout(go),go=null}let bl=Promise.resolve();function vl(t){if(t.defaultPrevented||t.altKey||!(t.metaKey||t.ctrlKey))return;const e=t.key.toLowerCase(),i=e==="y"||e==="z"&&t.shiftKey?"redo":e==="z"?"undo":null;i&&(t.composedPath().some(s=>s instanceof HTMLElement&&(s.matches("input, textarea")||s.isContentEditable))||document.querySelector('[role="dialog"], [role="menu"]')||(t.preventDefault(),bl=bl.then(async()=>{try{const{changed:s}=await Ft(`/api/planner/${i}`);if(!s){$t(`Nothing to ${i}`,"user");return}const n=m.getState();await Promise.all([n.loadGoals(),n.loadCommitments()]),document.dispatchEvent(new CustomEvent("mana-ideas-changed")),document.dispatchEvent(new CustomEvent("ops-event",{detail:{action:"refresh",week:n.currentWeek??void 0}})),$t(i==="undo"?"Undone":"Redone","user")}catch(s){$t(s instanceof Error?s.message:`Couldn't ${i}`,"error")}})))}var db=Object.defineProperty,hb=Object.getOwnPropertyDescriptor,it=(t,e,i,s)=>{for(var n=s>1?void 0:s?hb(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&db(e,i,n),n};const yl="mana.week.groupByGoal",Ae=["week","ideas","goals"];function xl(t){try{const e=JSON.parse(t||"[]");if(!Array.isArray(e))return[...Ae];const i=[...new Set(e.filter(s=>Ae.includes(s)))];return[...i,...Ae.filter(s=>!i.includes(s))]}catch{return[...Ae]}}const Is="mana.cockpit.plannerTab",ub=6e3,fe={week:{ls:"mana.cockpit.weekSection.title",setting:"ui.section.week.title",def:"Weekly"},ideas:{ls:"mana.cockpit.ideasSection.title",setting:"ui.section.ideas.title",def:"Parked"},goals:{ls:"mana.cockpit.goalsSection.title",setting:"ui.section.goals.title",def:"Goals"}};let Y=class extends D{constructor(){super(...arguments),this.showMeetings=!1,this.order=[...Ae],this.reorderKey=null,this.reorderOver=null,this.reorderAfter=!1,this.orderError="",this.orderSetting="",this.savingOrder=!1,this.orderRevision=0,this.ignoreTabClick=!1,this.tabPress=null,this.active="week",this.grouped=!1,this.taskSearchOpen=!1,this.taskQuery="",this.titles={week:fe.week.def,ideas:fe.ideas.def,goals:fe.goals.def},this.ideasCount=0,this.goalsCount=0,this.weekCount=0,this.editing=null,this.dragKind=null,this.dragOverTab=null,this.note="",this.noteKind="user",this.noteTimer=null,this.onPlannerNote=t=>{const e=t.detail;e?.text&&this.showNote(e.text,e.kind)},this.onAgentFollow=()=>{const t=fl();t&&this.follow(t)},this.refreshOrder=async()=>{if(!(!this.orderSetting||this.savingOrder||this.tabPress||this.editing||document.visibilityState==="hidden"))try{const t=this.orderRevision,e=await Bt.settings.list();if(this.savingOrder||this.tabPress||t!==this.orderRevision)return;this.order=xl(e[this.orderSetting]),localStorage.setItem(this.orderSetting,JSON.stringify(this.order))}catch{}},this.onTabPointerMove=t=>{const e=this.tabPress;if(!(!e||e.pointerId!==t.pointerId)){if(!this.reorderKey){const i=Math.abs(t.clientX-e.x),s=Math.abs(t.clientY-e.y);if(s>6&&s>i){this.cancelTabReorder();return}if(i<=6)return;this.reorderKey=e.key}t.preventDefault(),this.reorderOver=null;for(const i of this.querySelectorAll("[data-planner-tab]")){const s=i.getBoundingClientRect();if(!(t.clientX<s.left||t.clientX>s.right||t.clientY<s.top-16||t.clientY>s.bottom+16)){this.reorderOver=i.dataset.plannerTab,this.reorderAfter=t.clientX>s.left+s.width/2;break}}}},this.onTabPointerUp=t=>{if(this.tabPress?.pointerId!==t.pointerId)return;const e=this.reorderKey,i=this.reorderOver,s=this.reorderAfter;e&&(this.ignoreTabClick=!0,setTimeout(()=>{this.ignoreTabClick=!1},0)),this.cancelTabReorder(),e&&i&&this.moveTab(e,i,s)},this.cancelTabReorder=()=>{this.tabPress=null,this.reorderKey=this.reorderOver=null,window.removeEventListener("pointermove",this.onTabPointerMove),window.removeEventListener("pointerup",this.onTabPointerUp),window.removeEventListener("pointercancel",this.cancelTabReorder)},this.cancelReorderKey=t=>{t.key==="Escape"&&this.cancelTabReorder()},this.onIdeasChanged=()=>{this.loadIdeasCount(),this.loadCounts()},this.onCountsStale=()=>void this.loadCounts(),this.onOpsEvent=t=>{t.detail?.action==="refresh"&&(this.loadIdeasCount(),this.loadCounts())},this.onIdeasCount=t=>{const e=t.detail?.count;typeof e=="number"&&(this.ideasCount=e)},this.onDocDragStart=t=>{const e=t.dataTransfer?.types;e&&(e.includes("text/x-idea-id")?this.dragKind="idea":e.includes("text/x-commit-id")?this.dragKind="commit":this.dragKind=null)},this.onDocDragEnd=()=>{this.dragKind=null,this.dragOverTab=null}}connectedCallback(){super.connectedCallback(),this.grouped=localStorage.getItem(yl)==="1";const t=localStorage.getItem(Is);t&&Ae.includes(t)&&(this.active=t);const e={...this.titles};for(const s of Ae){const n=localStorage.getItem(fe[s].ls);n&&(e[s]=n)}this.titles=e,fetch("/api/settings").then(s=>s.json()).then(s=>{const n={...this.titles};for(const o of Ae){const a=s[fe[o].setting];a&&(n[o]=a,localStorage.setItem(fe[o].ls,a))}this.titles=n}).catch(()=>{}),this.loadOrder(),window.addEventListener("focus",this.refreshOrder),document.addEventListener("visibilitychange",this.refreshOrder),document.addEventListener("keydown",this.cancelReorderKey),this.loadIdeasCount(),this.loadCounts(),this.unsubCounts=m.subscribe((s,n)=>{s.goals!==n.goals&&(this.goalsCount=s.goals.filter(o=>o.status==="active").length),s.commitments!==n.commitments&&(this.weekCount=s.commitments.filter(o=>!o.done&&!o.hidden).length)}),window.addEventListener("focus",this.onCountsStale),document.addEventListener("mana-ideas-changed",this.onIdeasChanged),document.addEventListener("mana-ideas-count",this.onIdeasCount),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener("dragstart",this.onDocDragStart),document.addEventListener("dragend",this.onDocDragEnd),document.addEventListener("mana-agent-follow",this.onAgentFollow);const i=fl();i&&this.follow(i),document.addEventListener("mana-planner-note",this.onPlannerNote),document.addEventListener("keydown",vl)}disconnectedCallback(){super.disconnectedCallback(),this.cancelTabReorder(),window.removeEventListener("focus",this.refreshOrder),document.removeEventListener("visibilitychange",this.refreshOrder),document.removeEventListener("keydown",this.cancelReorderKey),this.unsubCounts?.(),window.removeEventListener("focus",this.onCountsStale),document.removeEventListener("mana-ideas-changed",this.onIdeasChanged),document.removeEventListener("mana-ideas-count",this.onIdeasCount),document.removeEventListener("ops-event",this.onOpsEvent),document.removeEventListener("dragstart",this.onDocDragStart),document.removeEventListener("dragend",this.onDocDragEnd),document.removeEventListener("mana-agent-follow",this.onAgentFollow),document.removeEventListener("mana-planner-note",this.onPlannerNote),document.removeEventListener("keydown",vl),this.noteTimer&&clearTimeout(this.noteTimer)}showNote(t,e){this.note=t,this.noteKind=e,this.noteTimer&&clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>{this.note=""},ub)}async follow(t){const e=document.activeElement,i=!!e&&this.contains(e)&&/^(INPUT|TEXTAREA)$/.test(e.tagName);if(!t.stay&&!i&&!this.editing&&this.active!==t.view){this.active=t.view;try{localStorage.setItem(Is,t.view)}catch{}}this.showNote(t.note,"agent");const s=m.getState();!i&&t.view==="week"&&t.week&&t.week!==s.currentWeek&&await s.setWeek(t.week).catch(()=>{}),await this.updateComplete;const n={action:"refresh",week:m.getState().currentWeek??t.week,changed:t.changed,added:t.added,removed:t.removed};document.dispatchEvent(new CustomEvent("ops-event",{detail:n,bubbles:!0,composed:!0}))}async loadOrder(){try{const t=await fetch("/api/me");if(!t.ok)return;const e=await t.json();this.orderSetting=`user:${e.login}:planner.tab_order`,this.order=xl(localStorage.getItem(this.orderSetting)),await this.refreshOrder()}catch{}}async moveTab(t,e,i){if(!this.orderSetting||this.savingOrder||t===e)return;const s=[...this.order],n=this.order.filter(o=>o!==t);if(n.splice(n.indexOf(e)+(i?1:0),0,t),!n.every((o,a)=>o===s[a])){this.orderRevision+=1,this.order=n,this.orderError="",this.savingOrder=!0;try{await m.getState().setSetting(this.orderSetting,JSON.stringify(n));try{localStorage.setItem(this.orderSetting,JSON.stringify(n))}catch{}}catch{this.order=s,this.orderError="Tab order could not be saved. Try again."}finally{this.savingOrder=!1}}}onTabPointerDown(t,e){this.editing||this.savingOrder||!this.orderSetting||t.pointerType==="mouse"&&t.button!==0||(this.tabPress={key:e,x:t.clientX,y:t.clientY,pointerId:t.pointerId},window.addEventListener("pointermove",this.onTabPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onTabPointerUp),window.addEventListener("pointercancel",this.cancelTabReorder))}onTabOrderKey(t,e){if(!t.altKey||!["ArrowLeft","ArrowRight"].includes(t.key))return;t.preventDefault();const i=this.order.indexOf(e),s=this.order[i+(t.key==="ArrowLeft"?-1:1)];s&&this.moveTab(e,s,t.key==="ArrowRight")}async loadCounts(){try{const[t,e]=await Promise.all([fetch("/api/goals").then(i=>i.json()),fetch("/api/week").then(i=>i.json())]);this.goalsCount=t.goals?.filter(i=>i.status==="active").length??0,this.weekCount=e.commitments?.filter(i=>!i.done&&!i.hidden).length??0}catch{}}async loadIdeasCount(){try{const e=await(await fetch("/api/ideas")).json();this.ideasCount=e.ideas?.filter(i=>!i.hidden).length??0,e.ideas&&wd(e.ideas)}catch{}}select(t){if(!(this.editing||this.ignoreTabClick)){this.active=t;try{localStorage.setItem(Is,t)}catch{}this.loadCounts()}}isDropTarget(t){return this.dragKind==="idea"?t==="week":this.dragKind==="commit"?t==="ideas":!1}onTabDragOver(t,e){this.isDropTarget(e)&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="move"),this.dragOverTab=e)}onTabDragLeave(t){this.dragOverTab===t&&(this.dragOverTab=null)}async onTabDrop(t,e){if(!this.isDropTarget(e))return;t.preventDefault();const i=this.dragKind;this.dragKind=null,this.dragOverTab=null;const s=(t.dataTransfer?.getData("text/plain")||"").trim();if(s){if(i==="commit"){const n=Number(t.dataTransfer?.getData("text/x-commit-id"));n&&await Ma(n,s)}else if(i==="idea"){const n=Number(t.dataTransfer?.getData("text/x-idea-id"));if(!n||!await Tn(n,s))return;this.active="week";try{localStorage.setItem(Is,"week")}catch{}}}}startRename(t,e){t.stopPropagation(),!(this.ignoreTabClick||this.reorderKey)&&(this.active=e,this.editing=e)}commitRename(t,e){const i=e.trim()||fe[t].def;this.editing=null,this.titles={...this.titles,[t]:i},localStorage.setItem(fe[t].ls,i),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[fe[t].setting]:i})})}onRenameKey(t,e){t.key==="Enter"?(t.preventDefault(),this.commitRename(e,t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editing=null)}renderTab(t){if(this.editing===t)return r`<input
        class="planner-tab-rename text-[14px] font-normal text-ink leading-none bg-transparent border-b border-ink outline-none px-0.5 py-1.5"
        style="min-width:4ch;width:${this.titles[t].length+1}ch;letter-spacing:-0.01em;"
        .value=${this.titles[t]}
        autofocus
        @click=${n=>n.stopPropagation()}
        @keydown=${n=>this.onRenameKey(n,t)}
        @blur=${n=>this.commitRename(t,n.target.value)}
      />`;const e=this.active===t,i=this.isDropTarget(t),s=this.dragOverTab===t;return r`<button
      type="button"
      class="planner-tab ${e?"text-ink":"text-muted hover:text-ink"}"
      aria-current=${e?"page":d}
      data-drop=${s?"over":i?"armed":d}
      style="touch-action:pan-y;user-select:none;${this.reorderKey===t?"opacity:.45;":""}"
      data-planner-tab=${t}
      title="Drag to reorder. Double-click to rename"
      @pointerdown=${n=>this.onTabPointerDown(n,t)}
      @keydown=${n=>this.onTabOrderKey(n,t)}
      @dragstart=${n=>n.preventDefault()}
      @click=${()=>this.select(t)}
      @dblclick=${n=>this.startRename(n,t)}
      @dragover=${n=>this.onTabDragOver(n,t)}
      @dragleave=${()=>this.onTabDragLeave(t)}
      @drop=${n=>this.onTabDrop(n,t)}
    >
      ${this.reorderOver===t&&this.reorderKey!==t?r`<span aria-hidden="true" style="position:absolute;top:2px;bottom:2px;width:2px;border-radius:2px;background:var(--accent);${this.reorderAfter?"right:0;":"left:0;"}"></span>`:d}
      <span class="tab-label" data-label=${this.titles[t]}>${this.titles[t]}</span>
      ${this.countFor(t)>0?r`<span
            class="tab-count text-[11px] font-normal text-muted px-1.5 py-0.5 rounded-full leading-none"
            style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
            >${this.countFor(t)}</span
          >`:d}
    </button>`}countFor(t){return t==="ideas"?this.ideasCount:t==="goals"?this.goalsCount:this.weekCount}toggleTaskSearch(){this.taskSearchOpen=!this.taskSearchOpen,this.taskSearchOpen||(this.taskQuery="");const t=this.taskSearchOpen?"input.week-search-input":"button.week-search-toggle";this.updateComplete.then(()=>this.querySelector(t)?.focus({preventScroll:!0}))}onTaskSearchKey(t){!this.taskSearchOpen||t.key!=="Escape"||t.isComposing||(t.preventDefault(),t.stopPropagation(),this.toggleTaskSearch())}render(){const t=this.active!=="goals",e=this.active==="ideas"?`Search ${this.titles.ideas}`:"Search tasks",i=this.showMeetings?`${e} and meetings`:e;return r`
      <div class="planner-panel flex-1 flex flex-col ${this.active==="goals"?"pb-16":""}">
        ${""}
        ${""}
        <div class="planner-week-card px-4 ${"is-demo"}"><week-meetings
          .events=${this.showMeetings}
          .taskQuery=${t?this.taskQuery:""}
        ></week-meetings></div>
        ${""}
        <div class="planner-card">
        <div class="planner-header ${t?"planner-list-header":""} flex items-center gap-3 px-4">
          <div class="planner-tabs">
            ${$i(this.order,s=>s,s=>this.renderTab(s))}
          </div>
          <div class="flex-1 min-w-0 flex">
            ${this.note?r`<span
                  class="ml-auto pl-3 min-w-0 inline-flex items-center gap-1.5 text-xs text-muted"
                  role=${this.noteKind==="error"?"alert":"status"}
                  title=${this.noteKind==="agent"?"Changed by an agent":d}
                  ><span class="shrink-0 w-1.5 h-1.5 rounded-full" style="background:var(${this.noteKind==="error"?"--nsc-red":"--nsc-green"});"></span
                  ><span class="truncate">${this.note}</span></span
                >`:d}
          </div>
          ${this.active==="week"?r`
            <button type="button" class="week-group-toggle" aria-label="Group by goal"
              title=${this.grouped?"Show flat list":"Group by goal"} aria-pressed=${String(this.grouped)}
              @click=${()=>{this.grouped=!this.grouped;try{localStorage.setItem(yl,this.grouped?"1":"0")}catch{}}}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
                <path d="M3 5h18M8 9h13M3 15h18M8 19h13"/>
              </svg>
            </button>`:d}
          ${t?r`
            <div class="week-search" ?data-open=${this.taskSearchOpen} @keydown=${this.onTaskSearchKey}>
              <div class="week-search-pill" ?hidden=${!this.taskSearchOpen}>
                <input
                  type="search"
                  class="week-search-input"
                  aria-label=${i}
                  placeholder=${this.showMeetings?"Search this page":this.active==="week"?"Search this week":e}
                  .value=${this.taskQuery}
                  @input=${s=>{this.taskQuery=s.target.value}}
                >
              </div>
              <button
                type="button"
                class="week-search-toggle"
                aria-label=${this.taskSearchOpen?"Close task search":i}
                title=${this.taskSearchOpen?d:i}
                aria-expanded=${this.taskSearchOpen}
                @click=${this.toggleTaskSearch}
              ><sc-icon name=${this.taskSearchOpen?"lucide-x":"lucide-search"} aria-hidden="true"></sc-icon></button>
            </div>`:d}
          ${t?r`<div class="week-bar"><week-nav class="shrink-0" jump></week-nav></div>`:d}
          ${this.active==="goals"?r`<button
                type="button"
                class="goals-add shrink-0 inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm text-accent hover:bg-hover"
                @click=${()=>this.querySelector("goals-section")?.openCreate()}
              ><span class="inline-flex w-3.5 h-3.5" aria-hidden="true">${tt(Uo)}</span>New goal</button>`:d}
        </div>
        ${this.orderError?r`<div role="alert" class="px-4 pt-3 text-sm text-red-500">${this.orderError}</div>`:d}
        <div class="planner-panel-body flex-1 px-4 py-3">
          ${this.active==="week"?r`<week-section tabbed .grouped=${this.grouped} .showMeetings=${this.showMeetings} .taskQuery=${this.taskQuery}></week-section>`:d}
          ${this.active==="ideas"?r`<ideas-section tabbed .taskQuery=${this.taskQuery}></ideas-section>`:d}
          ${this.active==="goals"?r`<goals-section tabbed></goals-section>`:d}
        </div>
        </div>
        ${this.active==="week"||this.active==="goals"?r`<button
              type="button"
              class="goals-fab goals-fab--${this.active}"
              aria-label=${this.active==="week"?"Add a task":"Add key result"}
              @click=${()=>ri({kind:this.active==="week"?"new-commit":"new-kr"})}
            ><span aria-hidden="true">${tt(Uo)}</span>${this.active==="week"?r`<span class="goals-fab-label" aria-hidden="true">Add a task</span>`:d}</button>`:d}
      </div>
    `}};it([v({type:Boolean})],Y.prototype,"showMeetings",2);it([h()],Y.prototype,"order",2);it([h()],Y.prototype,"reorderKey",2);it([h()],Y.prototype,"reorderOver",2);it([h()],Y.prototype,"reorderAfter",2);it([h()],Y.prototype,"orderError",2);it([h()],Y.prototype,"active",2);it([h()],Y.prototype,"grouped",2);it([h()],Y.prototype,"taskSearchOpen",2);it([h()],Y.prototype,"taskQuery",2);it([h()],Y.prototype,"titles",2);it([h()],Y.prototype,"ideasCount",2);it([h()],Y.prototype,"goalsCount",2);it([h()],Y.prototype,"weekCount",2);it([h()],Y.prototype,"editing",2);it([h()],Y.prototype,"dragKind",2);it([h()],Y.prototype,"dragOverTab",2);it([h()],Y.prototype,"note",2);it([h()],Y.prototype,"noteKind",2);Y=it([T("planner-tabs")],Y);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const kd="important",pb=" !"+kd,mb=bn(class extends vn{constructor(t){if(super(t),t.type!==na.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const s=t[i];return s==null?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(t,[e]){const{style:i}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const s of this.ft)e[s]==null&&(this.ft.delete(s),s.includes("-")?i.removeProperty(s):i[s]=null);for(const s in e){const n=e[s];if(n!=null){this.ft.add(s);const o=typeof n=="string"&&n.endsWith(pb);s.includes("-")||o?i.setProperty(s,o?n.slice(0,-11):n,o?kd:""):i[s]=n}}return oa}}),Gt=100,fb=76,gb=600,H=12,Pt=8,qa=(t,e,i)=>({left:t.x,top:t.y,right:t.x+e,bottom:t.y+i});function za(t,e,i=0){return t.left<e.right+i&&t.right>e.left-i&&t.top<e.bottom+i&&t.bottom>e.top-i}const bb=2*Gt,vb=t=>t.bottom-t.top<=bb,Vt=(t,e,i)=>Math.max(e,Math.min(i,t));function xi(t){return t.width<gb?fb:Gt}const Be=t=>t.height-(t.insetBottom??0);function wl(t,e,i=Gt){const s=t.width-H-i;let n=Be(t)-H-i;for(let o=0;o<8;o++){const a=e.find(l=>za(qa({x:s,y:n},i,i),l,Pt));if(!a)break;n=a.top-Pt-i}return{x:s,y:Vt(n,H,Be(t)-H-i)}}function ia(t,e,i=Gt){return $d(t,e,{width:i,height:i})}function $d(t,e,i){return{x:Vt(t.x,H,e.width-H-i.width),y:Vt(t.y,H,Be(e)-H-i.height)}}const Sd=(t,e)=>({w:Math.max(0,t.width-2*H-e),h:Math.max(0,Be(t)-2*H-e)});function yb(t,e,i=Gt){const{w:s,h:n}=Sd(e,i);return{xr:s?Vt((t.x-H)/s,0,1):1,yr:n?Vt((t.y-H)/n,0,1):1}}function xb(t,e,i=Gt){const{w:s,h:n}=Sd(e,i);return{x:Math.round(H+Vt(t.xr,0,1)*s),y:Math.round(H+Vt(t.yr,0,1)*n)}}const wb=32;function kb(t,e){return Math.hypot(t.x-e.x,t.y-e.y)<=wb}function kl(t,e,i,s=Gt){let{x:n,y:o}=ia(t,e,s);for(let a=0;a<8;a++){const l=i.find(u=>za(qa({x:n,y:o},s,s),u,Pt));if(!l)break;const c=l.top-Pt-s;o=c>=H?c:l.bottom+Pt}return ia({x:n,y:o},e,s)}function $l(t,e,i=Gt){const s=(t.top+t.bottom)/2-i/2;if(e.width-t.right>=i+2*Pt)return{x:t.right+Pt,y:Vt(s,H,Be(e)-H-i),side:"right"};const n=Vt(t.right-i-Pt,H,e.width-H-i);return t.bottom+Pt+i<=Be(e)-H?{x:n,y:t.bottom+Pt,side:"below"}:{x:n,y:Math.max(H,t.top-Pt-i),side:"above"}}function vo(t){return Math.min(340,t.width-2*H)}function $b(t,e,i,s,n=Gt){const o=t.x+n/2<e.width/2,a=Vt(o?t.x:t.x+n-i.width,H,e.width-H-i.width),l=t.y-Pt-i.height,c=t.y+n+Pt,u=l>=H,p=c+i.height<=Be(e)-H,g=[u?l:null,p?c:null].filter(y=>y!==null),b=g.find(y=>!s||!za(qa({x:a,y},i.width,i.height),s,4))??g[0]??Vt(l,H,Be(e)-H-i.height);return{x:a,y:b}}function Sl(t){return`${t.kind==="commitment"?"commit":t.kind}:${t.id}`}const Sb=`
.mc-avatar {
  position: fixed; z-index: 60; width: var(--mc-size, ${Gt}px); height: var(--mc-size, ${Gt}px); padding: 0; border: 0; border-radius: 12px;
  background: transparent; box-shadow: none; cursor: pointer; color: var(--ink);
  transition: left 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; overflow: visible;
}
.mc-avatar[data-dragging] { transition: none; cursor: grabbing; }
.mc-avatar[data-flying] { transition: none; }
.mc-avatar mana-owl { width: 100%; height: 100%; display: block; }
.mc-avatar:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.mc-avatar[data-voice="listening"]::before, .mc-avatar[data-voice="opening"]::before {
  content: ""; position: absolute; inset: 4px; border-radius: 50%; pointer-events: none;
  box-shadow: 0 0 0 2px var(--accent), 0 0 0 calc(5px + var(--mc-level, 0) * 16px) color-mix(in srgb, var(--accent) 16%, transparent);
}
.mc-avatar[data-voice="opening"]::before { opacity: 0.4; }
.mc-bubble {
  position: fixed; z-index: 60; box-sizing: border-box; padding: 10px 12px 12px;
  background: var(--surface); color: var(--ink); border-radius: 14px;
  box-shadow: var(--card-shadow), 0 10px 30px rgb(0 0 0 / 0.16); font-size: 14px; line-height: 1.45;
  cursor: grab; touch-action: pan-y; overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable;
}
.mc-bubble[data-dragging] { cursor: grabbing; user-select: none; -webkit-user-select: none; }
.mc-mine { color: var(--muted); margin: 0 0 4px; overflow-wrap: anywhere; }
.mc-source { color: var(--ink); font-size: 13px; margin: 0 0 4px; overflow-wrap: anywhere; }
.mana-companion-focus { animation: mc-land 1.5s ease-out; border-radius: 8px; }
.mc-reply { margin: 0 0 6px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 45vh; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y; cursor: auto; }
.mc-line { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin: 0 0 4px; font-size: 13px; color: var(--muted); }
.mc-line[data-kind="action"] { color: var(--ink); }
.mc-line[data-kind="error"] { color: var(--warn); }
.mc-undo { flex: none; border: 0; background: none; color: var(--accent); font: inherit; padding: 2px 8px; border-radius: 6px; cursor: pointer; }
.mc-undo:hover, .mc-undo:focus-visible { background: var(--hover); outline: none; }
.mc-status { color: var(--muted); font-size: 13px; margin: 0 0 6px; }
.mc-draft { margin: 0 0 8px; }
.mc-draft-label { margin: 0 0 4px; font-size: 13px; color: var(--muted); }
.mc-diff { max-height: 40vh; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y; scrollbar-gutter: stable; cursor: auto; margin: 0 0 6px; font-size: 13px; line-height: 1.45; }
.mc-diff-line { margin: 0; padding: 2px 6px 2px 20px; position: relative; white-space: pre-wrap; overflow-wrap: anywhere; border-radius: 6px; }
.mc-diff-line::before { position: absolute; left: 6px; top: 2px; color: var(--muted); }
.mc-diff-line[data-kind="del"] { color: var(--muted); text-decoration: line-through; text-decoration-color: color-mix(in srgb, var(--muted) 60%, transparent); }
.mc-diff-line[data-kind="del"]::before { content: "−"; }
.mc-diff-line[data-kind="add"] { background: var(--accent-soft); }
.mc-diff-line[data-kind="add"]::before { content: "+"; color: var(--accent); }
.mc-diff-line[data-kind="same"] { color: var(--muted); }
.mc-diff-gap { margin: 0; padding: 0 6px 0 20px; color: var(--muted); }
.mc-picks { display: flex; flex-direction: column; align-items: stretch; gap: 1px; margin: 0 0 6px; }
.mc-pick { border: 0; background: none; color: var(--accent); font: inherit; font-size: 13px; text-align: left; padding: 3px 6px; border-radius: 6px; cursor: pointer; overflow-wrap: anywhere; }
.mc-pick:hover, .mc-pick:focus-visible { background: var(--hover); outline: none; }
.mc-pick:disabled { opacity: 0.5; cursor: default; }
.mc-confirm-text { margin: 0 0 6px; font-size: 13px; line-height: 1.45; color: var(--ink); }
.mc-link { color: var(--accent); white-space: nowrap; }
.mc-draft-actions { display: flex; align-items: center; gap: 4px; margin: 0; }
.mc-apply { flex: none; border: 0; background: var(--accent); color: #fff; font: inherit; font-size: 13px; font-weight: 600; padding: 3px 12px; border-radius: 8px; cursor: pointer; transition: opacity 0.12s; }
.mc-apply:hover, .mc-apply:focus-visible { opacity: 0.9; outline: none; }
.mc-apply:focus-visible { box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 40%, transparent); }
.mc-apply:disabled, .mc-undo:disabled { opacity: 0.5; cursor: default; }
.mc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.mc-dots::after { content: "..."; display: inline-block; width: 1.2em; animation: mc-dots 1.2s steps(4, end) infinite; overflow: hidden; vertical-align: bottom; }
/* The mic sits inside the field, bottom right, so it stays by the last line as the field grows. */
.mc-form { margin: 4px 0; position: relative; }
.mc-form[hidden] { display: none; }
.mc-input {
  box-sizing: border-box; width: 100%; min-height: 44px; display: block; padding: 10px 88px 10px 10px; border: 0.5px solid var(--line); border-radius: 10px;
  background: var(--bg); color: var(--ink); font: inherit; font-size: 16px; line-height: 1.4; outline: none; cursor: text;
  resize: none; overflow-y: hidden; max-height: 148px;
}
.mc-input:focus { border-color: color-mix(in srgb, var(--accent) 55%, var(--line)); }
.mc-tools, .mc-voice { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.mc-voice { min-height: 44px; }
.mc-voice [role="status"] { flex: 1; color: var(--ink); }
.mc-tool, .mc-send { min-width: 44px; height: 44px; padding: 0 8px; border: 0; border-radius: 10px; background: none; color: var(--ink); display: grid; place-items: center; cursor: pointer; }
.mc-tool:hover, .mc-send:hover { background: var(--hover); }
.mc-tool:focus-visible, .mc-send:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
/* Send and the mic sit inside the input, bottom right. */
.mc-field-actions { position: absolute; right: 2px; bottom: 2px; display: flex; }
.mc-field-actions .mc-tool, .mc-field-actions .mc-send { min-width: 40px; height: 40px; padding: 0; color: var(--muted, var(--ink)); }
.mc-send:disabled { opacity: 0.5; cursor: progress; }
.mc-tools .mc-undo, .mc-voice .mc-undo { min-height: 44px; }
.mc-heard-text { margin: 4px 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.mc-history { max-height: 35vh; overflow-y: auto; scrollbar-gutter: stable; touch-action: pan-y; cursor: auto; }
.mc-exchange { margin: 8px 0; }
.mc-exchange p { margin: 4px 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.mc-mic:hover, .mc-mic:focus-visible { background: var(--hover); color: var(--ink); outline: none; }
.mc-mic[data-state="listening"] { color: var(--warn); background: color-mix(in srgb, var(--warn) 12%, transparent); }
.mc-mic[data-state="listening"] svg { animation: mc-pulse 1.2s ease-in-out infinite; }
.mc-mic:disabled { opacity: 0.5; cursor: progress; }
.mana-companion-pointed.mana-companion-pointed, .mana-companion-pointed.mana-companion-pointed * { font-weight: 650; }
.mana-companion-pointed { outline: 2px solid color-mix(in srgb, var(--accent) 40%, transparent); outline-offset: 2px; border-radius: 8px; }
@keyframes mc-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes mc-land { from { outline: 2px solid color-mix(in srgb, var(--accent) 45%, transparent); outline-offset: 2px; } to { outline: 2px solid transparent; outline-offset: 2px; } }
@keyframes mc-flash { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--nsc-green) 55%, transparent); } 100% { box-shadow: 0 0 0 12px transparent; } }
@keyframes mc-dots { from { width: 0; } to { width: 1.2em; } }
@keyframes mc-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
@media (prefers-reduced-motion: reduce) {
  .mc-avatar[data-voice]::before { box-shadow: 0 0 0 2px var(--accent); }
  .mc-avatar[data-voice="off"]::before, .mc-avatar[data-voice="writing"]::before { display: none; }
  .mc-avatar { transition: none; }
  .mana-companion-focus { animation: none; }
  .mc-avatar[data-state="thinking"] img, .mc-avatar[data-state="done"], .mc-dots::after, .mc-mic[data-state="listening"] svg { animation: none; }
}
`;function Tb(t=document){if(t.getElementById("mana-companion-styles"))return;const e=t.createElement("style");e.id="mana-companion-styles",e.textContent=Sb,t.head.appendChild(e)}const Cb=["hop","nod","tilt","squint","ruffle","happy","surprised","sleepy","proud","confused","sad","fly","come"],Eb=["happy","calm","surprised","sleepy","proud","confused","sad"],be="Can't reach Mana right now.";function Db(t){let e="message";const i=[];for(const n of t.split(`
`))!n||n.startsWith(":")||(n.startsWith("event:")?e=n.slice(6).trim():n.startsWith("data:")&&i.push(n.slice(5).trimStart()));if(!i.length)return null;let s;try{s=JSON.parse(i.join(`
`))}catch{return null}switch(e){case"text":return{type:"text",text:String(s.text??"")};case"action":return{type:"action",action:s};case"draft":return typeof s.id=="string"&&Array.isArray(s.lines)?{type:"draft",draft:s}:null;case"notes":return typeof s.query=="string"&&Array.isArray(s.hits)&&s.hits.length?{type:"notes",found:s}:null;case"confirm":return typeof s.id=="string"&&typeof s.noteFile=="string"&&(s.kind==="publish"||s.kind==="unpublish")?{type:"confirm",confirm:s}:null;case"point":return s.ref?{type:"point",ref:s.ref,title:String(s.title??"")}:null;case"mood":return Eb.includes(s.mood)?{type:"mood",mood:s.mood}:null;case"move":return Cb.includes(s.move)?{type:"move",move:s.move}:null;case"notice":return{type:"notice",text:String(s.text??"")};case"error":return{type:"error",error:String(s.error??be)};case"done":return{type:"done",firstTokenMs:typeof s.firstTokenMs=="number"?s.firstTokenMs:null,ms:Number(s.ms)||0};default:return null}}async function*Mb(t,e){let i;try{i=await fetch("/api/companion/turn",{method:"POST",headers:{"content-type":"application/json",accept:"text/event-stream"},body:JSON.stringify(t),signal:e})}catch{e?.aborted||(yield{type:"error",error:be});return}if(!i.ok||!i.body){yield{type:"error",error:be};return}const s=i.body.getReader(),n=new TextDecoder;let o="";try{for(;;){const{done:a,value:l}=await s.read();if(a)break;o+=n.decode(l,{stream:!0});for(let c;(c=o.indexOf(`

`))!==-1;){const u=Db(o.slice(0,c));o=o.slice(c+2),u&&(yield u)}}}catch{e?.aborted||(yield{type:"error",error:be})}finally{try{s.releaseLock()}catch{}}}async function ge(t,e){try{const i=await fetch(t,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)});return i.ok?await i.json():null}catch{return null}}function Pb(t,e,i){const s=document.createElement("div");s.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",s.style.fontFamily=getComputedStyle(e).fontFamily,s.style.width=`${Math.min(200,window.innerWidth-16)}px`,s.setAttribute("role","menu"),s.setAttribute("aria-label","Owl options"),document.body.appendChild(s);const n=()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",a,!0),window.removeEventListener("resize",n),at(d,s),s.remove()},o=c=>{c.composedPath().includes(s)||n()},a=c=>{(c.key==="Escape"||c.key==="Tab")&&(c.preventDefault(),c.stopPropagation(),n())};at(r`${i.map(c=>r`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
    @click=${()=>{n(),c.run()}}>${c.label}</button>`)}`,s);const l=s.getBoundingClientRect();s.style.left=`${Math.max(8,Math.min(t.x,window.innerWidth-l.width-8))}px`,s.style.top=`${Math.max(8,Math.min(t.y,window.innerHeight-l.height-8))}px`,document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",a,!0),window.addEventListener("resize",n),s.querySelector("button")?.focus({preventScroll:!0})}const Ab=200,Ib=[{names:["goals"],pane:"goals",tab:"goals",label:"Goals"},{names:["weekly","this week","week"],pane:"goals",tab:"week",label:"Weekly"},{names:["parked","parked ideas","ideas"],pane:"goals",tab:"ideas",label:"Parked"},{names:["shopping","shopping list","grocery","grocery list","groceries"],pane:"grocery",label:"Shopping"},{names:["finance","finances","money","budget"],pane:"finance",label:"Finance"},{names:["circles","circle","people"],pane:"circle",label:"Circles"},{names:["learn","learning"],pane:"learn",label:"Learn"},{names:["been to","travel","travels"],pane:"been-to",label:"Been to"},{names:["quran","the quran","qur'an","kuran","koran","mushaf"],pane:"quran",label:"Quran"},{names:["projects","my projects","project list","apps","app catalogue"],pane:"office",label:"Projects",ownerOnly:!0},{names:["publisher"],pane:"publisher",label:"Publisher",ownerOnly:!0},{names:["notes","note"],pane:"canvas",label:"Notes"},{names:["members","guests"],pane:"members",label:"Members",ownerOnly:!0},{names:["notifications","notification","notifs","bell"],pane:"notify",label:"Notifications"},{names:["tools"],pane:"tools",label:"Tools"},...ns.filter(t=>t.spokenNames?.length).map(t=>({names:t.spokenNames,pane:t.key,label:t.label,...t.ownerOnly?{ownerOnly:!0}:{}}))],Td=new Map(Ib.flatMap(t=>t.names.map(e=>[e,t]))),Ob=[...Td.keys()].sort((t,e)=>e.length-t.length).map(t=>t.replace(/ /g,"\\s+")).join("|"),_b=[{words:["come here","come over","come","move to my cursor"],move:"come",note:"Came over."},{words:["go to sleep","sleep"],move:"sleepy",note:"Got sleepy."},{words:["hop"],move:"hop",note:"Hopped."},{words:["nod"],move:"nod",note:"Nodded."},{words:["fly"],move:"fly",note:"Flew."}],Cd=new Map(_b.flatMap(t=>t.words.map(e=>[e,t]))),Lb=[...Cd.keys()].sort((t,e)=>e.length-t.length).map(t=>t.replace(/ /g,"\\s+")).join("|"),Ed=String.raw`(?:(?:can|could|would|will) you\s+)?(?:please\s+)?`,Dd=String.raw`(?:\s+for me)?(?:\s+please)?$`,Rb=new RegExp(String.raw`^${Ed}(?:open(?: up)?|show(?: me)?|go to|switch to|take me to|bring up|navigate to)\s+(?:(?:my|the)\s+)?(${Ob})(?:\s+(?:tool|app|pane|tab))?${Dd}`,"i"),Nb=new RegExp(String.raw`^${Ed}(${Lb})${Dd}`,"i"),Hs=String.raw`(?:(?:can|could|would|will) you[,\s]+)?(?:please[,\s]+)?`,sa=String.raw`(?:\s*[:,]\s*|\s+)`,Bb=[{re:new RegExp(String.raw`^${Hs}(?:add(?:\s+weekly)?\s+task|new\s+task|add\s+commitment)${sa}(.+)$`,"i"),target:"task"},{re:new RegExp(String.raw`^${Hs}task\s*:\s*(.+)$`,"i"),target:"task"},{re:new RegExp(String.raw`^${Hs}(?:park|add\s+parked|add\s+idea|add\s+to\s+parked)${sa}(.+)$`,"i"),target:"idea"}],Fb=new RegExp(String.raw`^${Hs}add${sa}(.+)$`,"i"),jb=/^(?:this|that|it|these|those|them)(?:\s+(?:one|ones|task|tasks|item|items|idea|ideas|thing|things|row))?(?:\s+(?:for now|for later|too|as well|please))?$/i,Ub=/(?:\s(?:to|into|in|on|onto|for)\s+(?:(?:the|my|our|this|next|last|that)\s+)*(?:week|weekly|parked|ideas?|shopping(?:\s+list)?|grocer(?:y|ies)(?:\s+list)?|to[-\s]?buy(?:\s+list)?|list|goals?|tasks?|planner|pantry|backlog)|\s(?:next|last)\s+week)$|^to\s/i,Hb=/^(?:the|this|that|these|those|my|our|it)\b|\b(?:one|ones|task|tasks|item|items)$/i,qb=/^(?:(?:a|an|new|weekly|my|the)\s+)*(?:tasks?|commitments?|ideas?|parked|notes?|goals?|reminders?|key results?)\b/i,Tl=t=>t.toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu," ").replace(/\s+/g," ").trim();function Cl(t,e,i){const s=t.trim().replace(/[\s.!,;:]+$/,"");if(!s||s.length>Ab||jb.test(s)||Ub.test(s)||e==="shopping"&&qb.test(s)||e!=="task"&&Hb.test(s))return null;if(e==="idea"){const n=` ${Tl(s)} `;if((i.openTasks??[]).some(o=>{const a=Tl(o);return!!a&&(` ${a} `.includes(n)||n.includes(` ${a} `))}))return null}return s}function zb(t){return t.replace(/,/g," ").replace(/\s+/g," ").trim().replace(/[.!?]+$/,"").trim()}function Kb(t,e){const i=zb(t),s=Rb.exec(i),n=s?Td.get(s[1].toLowerCase().replace(/\s+/g," ")):void 0;if(n&&(!n.ownerOnly||e.owner))return{kind:"nav",rule:`nav:${n.pane}${n.tab?`:${n.tab}`:""}`,note:`Opened ${n.label}.`,pane:n.pane,tab:n.tab??null,label:n.label};const o=Nb.exec(i),a=o?Cd.get(o[1].toLowerCase().replace(/\s+/g," ")):void 0;if(a)return{kind:"move",rule:`move:${a.move}`,note:a.note,move:a.move};const l=t.replace(/\s+/g," ").trim();if(l.includes("?"))return null;for(const p of Bb){const g=p.re.exec(l);if(!g)continue;const f=Cl(g[1],p.target,e);return f?{kind:"add",rule:`add:${p.target}`,target:p.target,text:f}:null}const c=e.pane==="grocery"?Fb.exec(l):null,u=c?Cl(c[1],"shopping",e):null;return u?{kind:"add",rule:"add:shopping",target:"shopping",text:u}:null}function Wb(t){const e=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()));e.setUTCDate(e.getUTCDate()+4-(e.getUTCDay()||7));const i=Math.ceil(((e.getTime()-Date.UTC(e.getUTCFullYear(),0,1))/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(i).padStart(2,"0")}`}function Gb(t,e,i={}){if(t==="task"){const n=i.week&&i.current&&i.week!==i.current?`week ${Number(i.week.split("-W")[1])}${i.week.slice(0,4)===i.current.slice(0,4)?"":` of ${i.week.slice(0,4)}`}`:null;return n?{shown:`Added to ${n}: ${e}`,did:`Added task to ${n}: ${e}`}:{shown:`Added: ${e}`,did:`Added task: ${e}`}}const s=t==="idea"?"Parked":i.list==="buy"?"To buy":"Shopping";return{shown:`Added to ${s}: ${e}`,did:`Added to ${s}: ${e}`}}const Vb=["idle","listening","curious","thinking","happy","surprised","sleepy","sleeping","waking","flying","proud","confused","sad"],El={happy:6800,surprised:4800,waking:6200,flying:8600,proud:5800,confused:5e3,sad:7200},Yb=2e4,Qb=3e4,Xb=1e4,Jb=2e4;function gn(t){return typeof t=="string"&&Vb.includes(t)}function Zb(t){return t>=23||t<5}function tv(t,e=!1){return t>=(e?Jb:Qb)?"sleeping":t>=(e?Xb:Yb)?"sleepy":"idle"}function ev(t){return gn(t.override)?t.override:t.dictation==="listening"?"listening":t.reaction==="surprised"?"surprised":t.sending||t.dictation==="writing"?"thinking":t.reaction?t.reaction:t.curious?"curious":t.open?"listening":t.rest}var iv=Object.defineProperty,sv=Object.getOwnPropertyDescriptor,gi=(t,e,i,s)=>{for(var n=s>1?void 0:s?sv(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&iv(e,i,n),n};let Se=class extends je{constructor(){super(...arguments),this.state="idle",this.trigger=0,this.ready=!1,this.generation=0,this.canvases=0,this.restarts=0,this.startedAt=0,this.onLost=()=>{if(this.ready=!1,Date.now()-this.startedAt>6e4&&(this.restarts=0),this.restarts>=3)return;const t=[1e3,5e3,3e4][this.restarts++];clearTimeout(this.restartTimer),this.restartTimer=setTimeout(()=>{this.canvases++,this.updateComplete.then(()=>this.start())},t)}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.start()}firstUpdated(){this.start()}updated(t){(t.has("state")||t.has("trigger"))&&this.renderer?.setState(gn(this.state)?this.state:"idle",{restart:t.has("trigger")})}disconnectedCallback(){super.disconnectedCallback(),this.generation++,clearTimeout(this.preloadTimer),clearTimeout(this.restartTimer),this.abort?.abort(),this.renderer?.destroy(),this.renderer=void 0,this.ready=!1}async start(){const t=++this.generation;this.abort?.abort(),this.abort=new AbortController,this.renderer?.destroy(),this.renderer=void 0;try{const{createOwlRenderer:e}=await It(async()=>{const{createOwlRenderer:s}=await import("./owl-renderer-DPEf0jy5.js");return{createOwlRenderer:s}},[]);if(t!==this.generation||!this.isConnected)return;const i=await e(this.art,this.effects,{signal:this.abort.signal,onUnavailable:()=>{this.ready=!1},onLost:this.onLost});if(t!==this.generation||!this.isConnected){i.destroy();return}this.renderer=i,await i.setState(gn(this.state)?this.state:"idle"),this.ready=!0,this.startedAt=Date.now(),this.preloadTimer=setTimeout(()=>this.preload(),6e3)}catch(e){e.name!=="AbortError"&&(this.ready=!1)}}hold(t,e=!1){this.renderer?.hold(t,e)}canFly(){return this.renderer?.canFly()??!1}airborne(){return this.renderer?.airborne()??!1}carry(t,e){this.renderer?.carry(t,e)}preload(){this.renderer?.preload()}lookAt(t){this.renderer?.lookAt(t)}gesture(t,e=!1){return this.renderer?.gesture(t,e)??!1}talk(t){this.renderer?.talk(t)}render(){return r`<div class="sprite" data-renderer=${this.ready?"animated":"static"} aria-hidden="true">
      <img src=${new URL("/assets/original-DQyfsRdb.webp",import.meta.url).href} alt="" draggable="false" ?hidden=${this.ready}>
      ${ca(this.canvases,r`<canvas class="art" width="256" height="256" ?hidden=${!this.ready}></canvas>
      <canvas class="effects" width="256" height="256" ?hidden=${!this.ready}></canvas>`)}
    </div>`}};Se.styles=Fe`
    :host{display:block;width:100%;height:100%;pointer-events:none;color:inherit}
    .sprite{position:relative;width:100%;height:100%}
    img,canvas{display:block;position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;user-select:none;-webkit-user-drag:none}
    canvas{inset:auto;left:-75%;top:-100%;width:250%;height:225%}
    img{object-fit:contain} [hidden]{display:none!important}
  `;gi([v()],Se.prototype,"state",2);gi([v({type:Number})],Se.prototype,"trigger",2);gi([h()],Se.prototype,"ready",2);gi([Q("canvas.art")],Se.prototype,"art",2);gi([Q("canvas.effects")],Se.prototype,"effects",2);gi([h()],Se.prototype,"canvases",2);Se=gi([T("mana-owl")],Se);var nv=Object.defineProperty,ov=Object.getOwnPropertyDescriptor,N=(t,e,i,s)=>{for(var n=s>1?void 0:s?ov(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&nv(e,i,n),n};const Md=1e4,yo=3e4,av=9e4,rv=6,lv=1500,Dl=450,Ml=320,cv=900,dv=.45,hv=450,uv=4,pv=1200,mv=600,fv=1600,gv=2e3,xo=2400,bv=90,vv=700,yv=700,Pl=[450,1100],xv=1300,wv=8e3,kv=1e4,wo=24,$v=1100,Sv=6e3,Al=45,Il=1200,Tv=260,Cv=110,Ol=5*6e4,Ev=2*6e4,Dv=150,Mv=4e3,ko=[5e3,9e3],Pv=1200,Av=25e3,Iv=8e3,Ov=["hop","nod","tilt","squint","ruffle"],_v=4*6e4,_l=["squint","hop","nod"],$o=[6e4,12e4],Lv=2e4,Rv=4e4,Nv=["preen","look","shift","stretch"],Bv=["yawn","preen","yawn","shift"],Fv="p, li, h1, h2, h3, h4, h5, h6, td, th, dt, dd, blockquote, pre, label, figcaption, [contenteditable='true']",jv=15e3,Uv=250,Ll=148,Hv=r`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 10 4 15 9 20"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>`,qv=r`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,Pd="mana.cockpit.plannerTab",Ad="mana.companion.spot";let _=class extends D{constructor(){super(...arguments),this.owner=!1,this.avatar="/office-avatars/mana.svg",this.animationState="auto",this.reaction=null,this.reactionTrigger=0,this.rest="idle",this.lastActivity=Date.now(),this.lastTouched=Date.now(),this.nextFidget=0,this.lastFidget=null,this.restTimer=null,this.reactionTimer=null,this.doneTimer=null,this.open=!1,this.sending=!1,this.mine="",this.spoken=!1,this.typing=!1,this.owlHidden=Jm(),this.reviewTake="",this.historyOpen=!1,this.exchanges=[],this.reply="",this.lines=[],this.slow=!1,this.status="Thinking",this.pointing=null,this.pos={x:-100,y:-100},this.bubble={x:-1e3,y:-1e3},this.justActed=!1,this.spots=zv(),this.pane=m.getState().rightPaneMode,this.spot=zl(this.spots,this.pane),this.unsubscribe=null,this.dragging=!1,this.visiting=null,this.sitting=null,this.focusView=null,this.returnSpot=null,this.typingTimer=null,this.lastConversationGesture=0,this.readingReply=!1,this.replyGestures=0,this.shown=0,this.revealFrame=0,this.revealAt=0,this.revealCarry=0,this.pauseUntil=0,this.talking=!1,this.highlight=null,this.touched=null,this.abort=null,this.slowTimer=null,this.idleTimer=null,this.chipTimer=null,this.dictation="off",this.micOpening=!1,this.takeGeneration=0,this.sttAbort=null,this.recorder=new Lc,this.takeTimer=null,this.typeArmedUntil=0,this.frame=0,this.drag=null,this.lastTap=null,this.tapTimer=null,this.pointerType="mouse",this.stroke=null,this.lastPetBuzz=0,this.glanceTimer=null,this.dragged=!1,this.visitTimer=null,this.coming=null,this.comeTimer=null,this.cursor=null,this.trip=null,this.flyNext=!1,this.arrivedAt=0,this.watching=null,this.boredUntil=0,this.stareTimer=null,this.lingerTimer=null,this.lastTilt=0,this.lastGreeting=0,this.lastGreetingKind=null,this.lastReaction=null,this.onWatch=t=>{if(t.pointerType==="mouse"&&(this.cursor={x:t.clientX,y:t.clientY,at:Date.now()}),t.pointerType==="touch"||!this.owner||!this.owl||this.rest!=="idle"||this.typingTimer||this.sending)return;const e=Date.now();if(!(!this.dragging&&!this.pointing&&Math.hypot(t.clientX-(this.pos.x+this.size/2),t.clientY-(this.pos.y+this.size/2))<=Dv)){this.stopWatching();return}e<this.boredUntil||(this.watching===null&&(this.watching=e,this.stareTimer=setTimeout(this.loseInterest,Mv)),this.owl.lookAt({x:t.clientX,y:t.clientY}),this.lingerTimer&&clearTimeout(this.lingerTimer),this.lingerTimer=setTimeout(this.onLinger,Pv))},this.loseInterest=()=>{this.stopWatching(),this.boredUntil=Date.now()+ko[0]+Math.random()*(ko[1]-ko[0])},this.onLinger=()=>{this.lingerTimer=null,!(this.watching===null||Date.now()-this.lastTilt<Av||Math.random()>.6)&&this.owl?.gesture("tilt")&&(this.lastTilt=Date.now())},this.onPointerOut=t=>{t.relatedTarget||this.stopWatching()},this.onHover=t=>{this.onActivity(),this.owl?.preload();const e=document.activeElement===this.input&&!!this.input?.value.trim();if(t.pointerType==="touch"||this.dragging||this.reaction||this.sending||this.typingTimer||e||this.rest!=="idle")return;const i=Date.now();if(i-this.lastGreeting<Iv)return;const s=Ov.filter(o=>o!==this.lastGreetingKind),n=s[Math.floor(Math.random()*s.length)];this.owl?.gesture(n)&&(this.lastGreeting=i,this.lastGreetingKind=n)},this.onActivity=t=>{if(t&&!t.composedPath().includes(this)||(this.lastActivity=this.lastTouched=Date.now(),this.rest==="idle"))return;const e=this.rest==="sleeping";this.rest="idle",e&&this.playAnimation("waking")},this.updateRest=()=>{if(!this.owner)return;const t=Date.now(),e=Zb(new Date(t).getHours());if(this.open||this.sending||this.dictation!=="off"||this.dragging){this.lastActivity=t,this.rest="idle",this.maybeFidget(t,e);return}this.nextFidget=0,this.rest=tv(t-this.lastActivity,e),this.rest!=="idle"&&this.stopWatching()},this.onResize=()=>{this.obstacleCache=null,this.schedulePlace()},this.obstacleCache=null,this.schedulePlace=()=>{this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.place()}))},this.onStore=t=>{if(t.rightPaneMode===this.pane)return;this.pane=t.rightPaneMode;const e=zl(this.spots,this.pane);if(this.sitting){this.returnSpot=e;return}this.spot=e,this.flyNext=!0,this.schedulePlace()},this.onPageHide=()=>{this.cancelDictation()},this.onVisibility=()=>{document.hidden&&this.onPageHide()},this.toggle=t=>{if(this.dragged){this.dragged=!1;return}const e=performance.now(),i=this.lastTap;if(this.lastTap=null,i&&t.detail&&e-i.at<Ml&&Math.hypot(t.clientX-i.x,t.clientY-i.y)<24){this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.onActivity(),!kt()&&this.owl?.gesture("hop",!0)&&this.pointerType!=="mouse"&&wi(10);return}if(this.lastTap={at:e,x:t.clientX,y:t.clientY},this.tapTimer&&clearTimeout(this.tapTimer),!t.detail){this.tapOwl();return}this.tapTimer=setTimeout(()=>{this.tapTimer=null,this.lastTap=null,this.tapOwl()},Ml)},this.onVisibilityChange=t=>{this.owlHidden=!!t.detail?.hidden,this.owlHidden&&this.collapse()},this.typeToMana=()=>{this.cancelDictation(),this.typing=!0,this.historyOpen=!1,this.show(),this.updateComplete.then(()=>{this.input?.focus(),this.grow()})},this.onOutside=t=>{if(t.composedPath().includes(this))return;const e=t.target?.closest?.("[data-row-key]");e?.dataset.rowKey&&(this.touched={key:e.dataset.rowKey,text:So(e,200),at:Date.now(),...Number(e.dataset.manaThread)>0?{thread:Number(e.dataset.manaThread)}:{}}),(this.open||this.tapTimer)&&this.collapse(!1)},this.onSelection=()=>{const t=document.getSelection();if(!t||t.isCollapsed||!t.rangeCount)return;const e=t.anchorNode,i=e instanceof Element?e:e?.parentElement??null;if(!i||this.contains(i)||this.sitting&&!this.sitting.el?.contains(i))return;const s=t.toString().replace(/\s+/g," ").trim().slice(0,1e3);s.length<2||s===this.highlight?.text||(this.highlight={key:i.closest("[data-row-key]")?.dataset.rowKey??null,text:s,at:Date.now()})},this.onKey=t=>{const e=m.getState().settings,i=Oe(e?.[Gs])??Oe(Ws);if(!t.repeat&&ha(i,t)){t.preventDefault(),this.owlHidden&&jr(!1),this.toggleDictation();return}if(t.key==="Escape"&&(this.dictation!=="off"||this.micOpening)){t.preventDefault(),this.cancelDictation();return}if(t.key==="Escape"&&(this.open||this.pointing||this.sitting||this.highlight)){t.preventDefault(),this.collapse();return}!this.open&&Date.now()<this.typeArmedUntil&&t.key.length===1&&!t.metaKey&&!t.ctrlKey&&!t.altKey&&!ql(document.activeElement)&&(t.preventDefault(),this.typeArmedUntil=0,this.typeToMana(),this.updateComplete.then(()=>{this.input&&(this.input.value+=t.key,this.grow())}))},this.onInputKey=t=>{t.key==="Enter"&&!t.shiftKey&&!t.isComposing&&(t.preventDefault(),this.send(this.input?.value??""))},this.onInput=()=>{if(this.touch(),this.grow(),!this.input?.value.trim()||this.sending||this.dictation!=="off"){this.stopConversation();return}this.stopWatching(),this.lookAtInput(),this.typingTimer&&clearTimeout(this.typingTimer),this.typingTimer=setTimeout(()=>{this.typingTimer=null,this.open&&this.input?.value.trim()&&document.activeElement===this.input&&!this.sending&&this.conversationGesture("tilt")},$v)},this.revealStep=t=>{this.revealFrame=0;const e=this.reply,i=this.shown;if(i>=e.length){this.revealAt=0,this.setTalking(!1);return}const s=this.revealAt?Math.min(100,t-this.revealAt):16;this.revealAt=t;const n=e.length-i,o=n>Al*Il/1e3;if(t<this.pauseUntil&&!o){this.setTalking(!1),this.revealFrame=requestAnimationFrame(this.revealStep);return}this.revealCarry+=Math.max(Al,n*1e3/Il)*s/1e3;let a=i;for(;this.revealCarry>=1&&a<e.length;){this.revealCarry--;const l=e[a++],c=!/\S/.test(e[a]??" ");if(!(o||!c||!/[.!?,;:]/.test(l))){this.pauseUntil=t+(/[.!?]/.test(l)?Tv:Cv),this.revealCarry=0;break}}this.shown=a,this.setTalking(a<e.length&&t>=this.pauseUntil),this.sentenceBeat(e.slice(0,i),e.slice(0,a)),this.revealFrame=requestAnimationFrame(this.revealStep)},this.grow=()=>{const t=this.input;t&&(t.style.height="auto",t.style.height=`${Math.min(t.scrollHeight,Ll)}px`,t.style.overflowY=t.scrollHeight>Ll?"auto":"hidden",this.schedulePlace())},this.touch=()=>{this.onActivity(),this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{if(this.sending||this.dictation!=="off"||document.activeElement===this.input&&this.input?.value)return this.touch();this.collapse()},av)},this.onSubmit=t=>{t.preventDefault(),this.send(this.input?.value??"")},this.onPointerDown=t=>{if(this.pointerType=t.pointerType,t.button!==0)return;const e=!this.pointing&&!this.sending,i=t.pointerType!=="mouse"&&!kt()&&this.onHead(t);(e||i)&&this.startDrag(t,!0,e,i)},this.onBubbleDown=t=>{this.touch(),!(t.button!==0||this.pointing||this.sending)&&(t.target?.closest("input, textarea, button, a, select, [contenteditable], .mc-diff, .mc-reply, .mc-history, .mc-take-review")||this.startDrag(t,!1,!0,!1))},this.onPointerMove=t=>{const e=this.drag;if(!e||t.pointerId!==e.id){!e&&t.pointerType==="mouse"&&this.petMove(t,!1);return}if(e.talk||!e.slid&&Math.hypot(t.clientX-e.x0,t.clientY-e.y0)<rv)return;if(e.slid=!0,e.long&&(clearTimeout(e.long),e.long=null),e.pet){if(this.petMove(t,!0))return;e.pet=!1,this.owl?.lookAt(null),e.dx=t.clientX-this.pos.x,e.dy=t.clientY-this.pos.y}if(!e.canMove)return;e.moved||window.getSelection()?.removeAllRanges(),!e.moved&&e.branch&&!e.flying&&(e.fly=setTimeout(()=>{this.drag===e&&(e.flying=!0,this.owl?.hold(!0))},lv)),e.moved=!0,this.dragging=!0,this.endVisit(),this.endCome(!1);const i=this.viewport(),s=this.pos;this.pos=ia({x:t.clientX-e.dx,y:t.clientY-e.dy},i,xi(i)),e.branch&&(this.owl?.carry(this.pos.x-s.x,this.pos.y-s.y),this.shakeStep(e,t)),e.bo&&(this.bubble=$d({x:this.pos.x+e.bo.x,y:this.pos.y+e.bo.y},i,{width:vo(i),height:this.bubbleEl?.offsetHeight??120}))},this.onGlance=t=>{t.pointerType!=="touch"||!this.owner||this.rest!=="idle"||this.drag||this.sending||kt()||t.composedPath().includes(this)||(this.owl?.lookAt({x:t.clientX,y:t.clientY}),this.glanceTimer&&clearTimeout(this.glanceTimer),this.glanceTimer=setTimeout(()=>{this.glanceTimer=null,!this.typingTimer&&!this.drag&&this.owl?.lookAt(null)},fv))},this.onContextMenu=t=>{if(t.preventDefault(),this.pointerType!=="mouse"||!this.avatarEl)return;const e=t;Pb({x:e.clientX,y:e.clientY},this.avatarEl,[{label:"Type to Mana",run:()=>this.typeToMana()},{label:"Talk to Mana",run:()=>void this.toggleDictation()},...this.exchanges.length||this.mine?[{label:this.historyOpen&&this.open?"Hide chat history":"Chat history",run:()=>this.toggleHistory()}]:[],{label:"Hide owl",run:()=>jr(!0)}])},this.onPointerUp=t=>{const e=this.drag;if(!e||t.pointerId!==e.id)return;if(this.drag=null,this.stroke=null,e.fly&&clearTimeout(e.fly),e.long&&clearTimeout(e.long),e.talk){this.dragged=!0,setTimeout(()=>{this.dragged=!1},0),this.dictation==="listening"?this.finishDictation(!0):this.micOpening&&this.cancelDictation();return}if(e.touch&&e.slid&&this.owl?.lookAt(null),!e.moved){e.picked&&(this.owl?.hold(!1),this.dragging=!1),(e.picked||e.slid)&&(this.dragged=!0,setTimeout(()=>{this.dragged=!1},0));return}e.flying&&this.owl?.hold(!1),e.shaken&&this.owl?.gesture("dizzy",!0),this.dragging=!1,this.dragged=!0,setTimeout(()=>{this.dragged=!1},0);const i=this.viewport(),s=this.spot,n=xi(i);this.spot=kb(this.pos,wl(i,this.obstacles(),n))?null:yb(this.pos,i,n);const o=this.spot?this.underAvatar():null;o&&this.highlight&&!o.text.includes(this.highlight.text)&&(this.highlight=null),o&&!this.sitting&&(this.returnSpot=s),this.setFocus(o),o?(this.reactionTimer&&clearTimeout(this.reactionTimer),this.reaction=null,this.updateComplete.then(()=>{this.owl?.gesture("nod"),this.lookAtInput()})):(this.spots={...this.spots,[this.pane]:this.spot??"home"},Kv(this.spots)),o&&!this.open?this.show():this.open||(this.typeArmedUntil=Date.now()+jv),this.schedulePlace()},this.endVisitLater=()=>{const t=this.trip?xo:this.arrivedAt+xv+xo-performance.now();t>50?this.visitTimer=setTimeout(this.endVisitLater,t):this.endVisit()},this.endComeLater=()=>{if(this.trip){this.comeTimer=setTimeout(this.endComeLater,500);return}this.endCome()},this.tripStep=t=>{const e=this.trip;if(e){if(e.raf=0,t>=e.go){const i=Math.min(1,(t-e.go)/e.ms),s=.5-.5*Math.cos(Math.PI*i),n=e.off;if(e.off={x:e.from.x*(1-s),y:e.from.y*(1-s)-e.lift*Math.sin(Math.PI*s)},this.owl?.carry(e.off.x-n.x,e.off.y-n.y),this.applyTrip(),i>=1){this.endTrip();return}}e.raf=requestAnimationFrame(this.tripStep)}}}connectedCallback(){super.connectedCallback(),Tb(),window.addEventListener("resize",this.onResize),window.addEventListener("scroll",this.schedulePlace,!0),window.addEventListener(Vo,this.onVisibilityChange),window.visualViewport?.addEventListener("resize",this.onResize),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("pagehide",this.onPageHide),document.addEventListener("selectionchange",this.onSelection),document.addEventListener("pointermove",this.onActivity,{passive:!0}),document.addEventListener("pointermove",this.onWatch,{passive:!0}),document.addEventListener("pointerout",this.onPointerOut,{passive:!0}),document.addEventListener("pointerdown",this.onActivity,!0),document.addEventListener("pointerdown",this.onGlance,{capture:!0,passive:!0}),document.addEventListener("keydown",this.onActivity,!0),this.restTimer=setInterval(this.updateRest,1e3);const t=m.subscribe(this.onStore);this.unsubscribe=typeof t=="function"?()=>{t()}:null,this.schedulePlace()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.onResize),window.removeEventListener("scroll",this.schedulePlace,!0),window.removeEventListener(Vo,this.onVisibilityChange),window.visualViewport?.removeEventListener("resize",this.onResize),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("pagehide",this.onPageHide),document.removeEventListener("selectionchange",this.onSelection),document.removeEventListener("pointermove",this.onActivity),document.removeEventListener("pointermove",this.onWatch),document.removeEventListener("pointerout",this.onPointerOut),document.removeEventListener("pointerdown",this.onActivity,!0),document.removeEventListener("pointerdown",this.onGlance,!0),document.removeEventListener("keydown",this.onActivity,!0),this.restTimer&&clearInterval(this.restTimer),this.unsubscribe?.(),this.unsubscribe=null,this.glanceTimer&&clearTimeout(this.glanceTimer),this.drag?.long&&clearTimeout(this.drag.long),this.drag?.fly&&clearTimeout(this.drag.fly),this.stopConversation();for(const t of[this.reactionTimer,this.doneTimer])t&&clearTimeout(t);this.frame&&cancelAnimationFrame(this.frame),this.trip?.raf&&cancelAnimationFrame(this.trip.raf),this.trip=null,this.stopReveal(),this.sitting?.el?.classList.remove("mana-companion-focus"),this.takeTimer&&clearTimeout(this.takeTimer),this.tapTimer&&clearTimeout(this.tapTimer),this.cancelDictation(),this.abort?.abort();for(const t of[this.slowTimer,this.idleTimer,this.chipTimer,this.visitTimer,this.comeTimer,this.stareTimer,this.lingerTimer])t&&clearTimeout(t);this.clearPointed()}playAnimation(t){if(!gn(t))return;this.reactionTimer&&clearTimeout(this.reactionTimer),this.reaction=t,this.reactionTrigger++;const e=t in El?El[t]:8e3;this.reactionTimer=setTimeout(()=>{this.reaction=null,this.reactionTimer=null},e)}react(t,e=_v){const i=Date.now();if(this.lastReaction?.state===t&&i-this.lastReaction.at<e){t==="happy"&&this.owl?.gesture(_l[Math.floor(Math.random()*_l.length)]);return}this.lastReaction={state:t,at:i},this.playAnimation(t)}doMove(t){if(t==="hop"||t==="nod"||t==="tilt"||t==="squint"||t==="ruffle"){this.owl?.gesture(t);return}if(t==="come"){this.comeOver();return}const e=t==="fly"?"flying":t;this.lastReaction={state:e,at:Date.now()},this.playAnimation(e)}stopWatching(){for(const t of[this.stareTimer,this.lingerTimer])t&&clearTimeout(t);this.stareTimer=this.lingerTimer=null,this.watching!==null&&this.owl?.lookAt(null),this.watching=null}maybeFidget(t,e){if(!this.open||this.sending||this.dictation!=="off"||this.dragging||this.reaction||this.trip||this.pointing||this.visiting||this.typingTimer||this.talking||t-this.lastTouched<Lv){this.nextFidget=0;return}if(!this.nextFidget){this.nextFidget=t+Math.random()*Rv;return}if(t<this.nextFidget||(this.nextFidget=t+$o[0]+Math.random()*($o[1]-$o[0]),kt()))return;const i=(e?Bv:Nv).filter(n=>n!==this.lastFidget),s=i[Math.floor(Math.random()*i.length)];this.owl?.gesture(s)&&(this.lastFidget=s)}viewport(){const t=window.visualViewport;return{width:document.documentElement.clientWidth||window.innerWidth,height:t?t.height+t.offsetTop:window.innerHeight}}obstacles(){const t=performance.now();if(this.obstacleCache&&t-this.obstacleCache.at<Uv)return this.obstacleCache.rects;const e=[];for(const i of document.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea, [contenteditable='true']")){if(this.contains(i))continue;const s=i.getBoundingClientRect();s.width>0&&s.height>0&&vb(s)&&s.bottom>0&&s.top<window.innerHeight&&e.push(s)}return this.obstacleCache={at:t,rects:e},e}place(){if(this.dragging)return;const t=this.viewport();if(this.sitting?.key&&(!this.sitting.el?.isConnected||this.sitting.el.dataset.rowKey!==this.sitting.key)){this.sitting.el?.classList.remove("mana-companion-focus");const c=document.querySelector(`[data-row-key="${CSS.escape(this.sitting.key)}"]`);this.sitting.el=c,c?.classList.add("mana-companion-focus")}this.sitting&&this.focusView?.note&&m.getState().viewContext?.note!==this.focusView.note&&(this.sitting.el?.classList.remove("mana-companion-focus"),this.sitting.el=null);const e=this.coming?this.comeTarget(t):null,i=e?null:Ui(this.pointing?.el,t)??Ui(this.sitting?.el,t),s=i||e?null:Ui(this.visiting,t),n=this.restingPlace(t),o=xi(t),a=e??(i?$l(i,t,o):s?$l(s,t,o):n),l=this.flyNext||!!this.trip;if(this.flyNext=!1,(a.x!==this.pos.x||a.y!==this.pos.y)&&!(l&&this.flyTo(a))&&(this.cancelTrip(),this.pos={x:a.x,y:a.y}),this.open){const c=s?n:this.pos,u=this.bubbleEl?.offsetHeight??120,p=$b(c,t,{width:vo(t),height:u},i??void 0,o);(p.x!==this.bubble.x||p.y!==this.bubble.y)&&(this.bubble=p)}}comeTarget(t){const e=xi(t),i=this.coming?.near,s=window.visualViewport,n=i&&i.x+wo+e<=t.width-H,o=i?{x:n?i.x+wo:i.x-wo-e,y:i.y-e/2}:{x:(t.width-e)/2,y:(s?.offsetTop??0)+((s?.height??t.height)-e)/2},a=kl({x:Math.round(o.x),y:Math.round(o.y)},t,this.obstacles(),e);return{x:Math.round(a.x),y:Math.round(a.y)}}restingPlace(t){const e=this.obstacles(),i=xi(t),s=this.sitting&&!Ui(this.sitting.el,t)?this.returnSpot:this.spot;return s?kl(xb(s,t,i),t,e,i):wl(t,e,i)}updated(){!this.owner&&(this.micOpening||this.dictation!=="off")&&this.cancelDictation(),this.open&&this.place()}toggleHistory(){this.historyOpen=!(this.historyOpen&&this.open),this.historyOpen&&!this.open&&this.show()}tapOwl(){this.micOpening||this.dictation!=="off"||this.reviewTake?this.toggleDictation():this.open&&this.typing?this.collapse():this.typeToMana()}show(){this.open=!0,this.touch(),this.updateComplete.then(()=>(this.place(),this.updateComplete)).then(()=>this.springBubble())}springBubble(){const t=this.bubbleEl;!this.open||!t?.animate||kt()||(t.style.transformOrigin=`${this.pos.x+this.size/2-this.bubble.x}px ${this.pos.y+this.size/2-this.bubble.y}px`,t.animate([{transform:"scale(0.4)",opacity:0},{transform:"scale(1.05)",opacity:1,offset:.6},{transform:"scale(0.98)",offset:.82},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(0.25, 0.8, 0.35, 1)"}))}openFromKeyboard(){!this.open||!this.typing||document.activeElement!==this.input?this.typeToMana():this.collapse()}collapse(t=!0){this.lastTap=null,this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.endCome(),this.pointing&&this.dismissPoint(),this.cancelDictation(),this.open=!1,this.typing=!1,this.historyOpen=!1,this.reviewTake="",this.input?.blur(),this.stopConversation(),this.revealAll(),t&&(this.highlight=null,this.touched=null,this.typeArmedUntil=0,document.getSelection()?.removeAllRanges()),t&&this.sitting&&(this.spot=this.returnSpot,this.setFocus(null),this.flyNext=!0,this.schedulePlace())}lookAtInput(){if(kt())return;const t=this.input?.getBoundingClientRect();t&&this.owl?.lookAt({x:t.left+t.width/2,y:t.top+t.height/2})}conversationGesture(t){return kt()||this.dragging||this.reaction||Date.now()-this.lastConversationGesture<Sv||!this.owl?.gesture(t)?!1:(this.lastConversationGesture=Date.now(),!0)}stopConversation(){this.typingTimer&&clearTimeout(this.typingTimer),this.typingTimer=null,this.readingReply=!1,this.owl?.lookAt(null)}onReplyText(){if(this.readingReply||(this.readingReply=!0,this.requestUpdate()),!kt()){this.revealFrame||(this.revealFrame=requestAnimationFrame(this.revealStep));return}const t=this.reply.slice(0,this.shown);this.shown=this.reply.length,this.sentenceBeat(t,this.reply)}setTalking(t){t!==this.talking&&(this.talking=t,this.owl?.talk(t))}revealAll(){this.stopReveal(),this.shown=this.reply.length}stopReveal(){this.revealFrame&&cancelAnimationFrame(this.revealFrame),this.revealFrame=0,this.revealAt=0,this.revealCarry=0,this.pauseUntil=0,this.setTalking(!1)}clearReply(){this.stopReveal(),this.reply="",this.shown=0}sentenceBeat(t,e){const i=(e.match(/[.!?](?:\s|$)/g)??[]).length,s=(t.match(/[.!?](?:\s|$)/g)??[]).length;i>s&&this.replyGestures<2&&this.conversationGesture(this.replyGestures===0?"nod":"ruffle")&&this.replyGestures++}view(){const t=m.getState(),e=t.rightPaneMode,i=e==="goals"?Bl():null,s=Date.now(),n={pane:e,...e==="grocery"?{shoppingList:Fl()}:{},tab:i,week:t.currentWeek??null,summary:t.viewContext?.summary??null,note:t.viewContext?.note??null,focus:this.sitting?{key:this.sitting.key,text:this.sitting.text,...this.sitting.thread?{thread:this.sitting.thread}:{}}:null,highlight:this.highlight&&s-this.highlight.at<Ol?{key:this.highlight.key,text:this.highlight.text}:null,touched:this.touched&&s-this.touched.at<Ev?{key:this.touched.key,text:this.touched.text,...this.touched.thread?{thread:this.touched.thread}:{}}:null};return this.sitting&&this.focusView?{...n,...this.focusView,focus:n.focus,highlight:n.highlight,touched:null}:n}async send(t,e=!1){const i=performance.now(),s=t.replace(/\s+/g," ").trim();if(!s||this.sending)return;this.mine&&this.reply&&(this.exchanges=[...this.exchanges.slice(-19),{mine:this.mine,reply:this.reply}]),this.spoken=e,this.reviewTake="",this.historyOpen=!1,this.stopConversation(),this.replyGestures=0,this.input&&!e&&(this.input.value="",this.grow());const n=this.focusView?.note&&m.getState().viewContext?.note===this.focusView.note;(m.getState().rightPaneMode==="canvas"||n||this.lines.some(w=>w.kind==="draft"&&w.draft.noteFile))&&await Os();const o=this.pointing;this.abort?.abort();const a=this.abort=new AbortController;this.mine=s,this.clearReply(),this.lines=[],this.slow=!1,this.status="Thinking",this.sending=!0,this.touch();const l=m.getState(),c=Kb(s,{owner:this.owner,pane:l.rightPaneMode,openTasks:l.commitments.filter(w=>!w.done).map(w=>w.title)});if(c){await this.runFast(c,s,i);return}this.slowTimer=setTimeout(()=>{this.reply||(this.slow=!0)},Md);let u=!1,p=null,g=null,f=!1;const b=this.view();this.highlight=null;let y=!1;const x=()=>{if(y||this.abort!==a)return;y=!0,this.sending=!1,this.stopConversation(),this.abort=null,this.slowTimer&&clearTimeout(this.slowTimer),this.slowTimer=null,this.slow&&!this.reply&&!this.lines.length&&(this.lines=[{kind:"error",text:be}]),this.slow=!1,this.lines.some(S=>S.kind==="error"||S.kind==="action"&&!S.action.ok)?this.react("surprised",2e4):!f&&g?this.doMove(g):!f&&p&&p!=="calm"&&!u&&this.react(p),o&&!u&&this.pointing===o&&this.endPointing(),this.touch()};try{for await(const w of Mb({message:s,view:b},a.signal)){if(a.signal.aborted)return;w.type==="text"?(this.reply+=w.text,this.slow=!1,this.onReplyText()):w.type==="action"?(this.lines=[...this.lines,{kind:"action",action:w.action,until:Date.now()+yo}],w.action.ok?(this.flashDone(),this.visit(w.action.refs),w.action.noteFile&&_s(w.action.noteFile,w.action.noteChange),w.action.openNote&&Hl(w.action.openNote,this),w.action.shopping&&Ls(w.action.shopping,this)):this.playAnimation("surprised"),this.armChips()):w.type==="draft"?this.lines=[...this.lines,{kind:"draft",draft:w.draft}]:w.type==="notes"?this.lines=[...this.lines,{kind:"notes",found:w.found}]:w.type==="confirm"?this.lines=[...this.lines.filter(S=>!(S.kind==="confirm"&&S.confirm.id===w.confirm.id)),{kind:"confirm",confirm:w.confirm}]:w.type==="notice"?this.lines=[...this.lines,{kind:"notice",text:w.text}]:w.type==="error"?(this.lines=[...this.lines,{kind:"error",text:w.error||be}],this.slow=!1,this.playAnimation("surprised")):w.type==="point"?(u=!0,this.startPointing(w.ref,w.title)):w.type==="mood"?(p=w.mood,!g&&p!=="calm"&&!this.pointing&&(this.react(p),f=!0,this.slow=!1)):w.type==="move"?(g=w.move,this.doMove(g),f=!0,this.slow=!1):w.type==="done"&&x()}}finally{x()}}async runFast(t,e,i){this.highlight=null;let s;t.kind==="nav"?(Id(this,t.pane,t.tab),this.reply=t.note,this.onReplyText(),s=t.note):t.kind==="move"?(this.doMove(t.move),s=kt()&&t.move!=="sleepy"?"Stayed still: reduced motion is on.":t.note):s=await this.fastAdd(t),this.sending=!1,this.abort=null,this.touch(),s&&jl({kind:t.kind,note:s,matched:t.rule,ms:performance.now()-i,message:e})}async fastAdd(t){this.status="Adding";const e=m.getState(),i=Fl(),s=t.target==="task"&&e.rightPaneMode==="goals"&&Bl()==="week"?e.currentWeek:null,[n,o]=t.target==="task"?["/api/commitments",{title:t.text,goalId:null,keyResultId:null,...s?{week:s}:{}}]:t.target==="idea"?["/api/ideas",{text:t.text}]:["/api/grocery",{name:t.text,list:i}],a=await Ul("POST",n,o),l=typeof a?.id=="number"&&a.id>0?a.id:null;if(!l)return this.lines=[{kind:"error",text:"Couldn't add that: can't reach Mana right now."}],this.react("surprised",2e4),null;const c=Gb(t.target,t.text,{week:s,current:Wb(new Date),list:i}),u=t.target==="task"?[{kind:"commitment",id:l}]:t.target==="idea"?[{kind:"idea",id:l}]:[],p=`${n}/${l}`,g=async()=>{const f=performance.now();return await Ul("DELETE",p)?(t.target==="shopping"&&Ls({list:i},this),jl({kind:"undo",note:`Undone: ${c.did}`,matched:t.rule,ms:performance.now()-f}),`Undone: ${c.shown}`):"Couldn't undo: can't reach Mana right now."};return this.lines=[{kind:"action",action:{id:`fast-${t.target}-${l}`,ok:!0,note:c.shown,undoable:!0,refs:u},until:Date.now()+yo,undoFast:g}],this.flashDone(),this.visit(u),t.target==="shopping"&&Ls({list:i},this),this.armChips(),c.did}flashDone(){this.justActed=!0,this.react("happy"),this.doneTimer&&clearTimeout(this.doneTimer),this.doneTimer=setTimeout(()=>{this.justActed=!1,this.doneTimer=null},1200)}armChips(){this.chipTimer&&clearTimeout(this.chipTimer);const t=Math.min(...this.lines.filter(e=>e.kind==="action"&&e.until>Date.now()).map(e=>e.until));Number.isFinite(t)&&(this.chipTimer=setTimeout(()=>{this.lines=[...this.lines],this.armChips()},Math.max(50,t-Date.now()+20)))}async undo(t){if(this.touch(),t.undoFast){const s=t.undoFast,n=t.action.id;this.lines=this.lines.map(a=>a===t?{...t,undone:"Undoing…"}:a);const o=await s();this.lines=this.lines.map(a=>a.kind==="action"&&a.action.id===n?{...a,undone:o}:a);return}const e=t.action.noteFile;e&&await Os();const i=await ge("/api/companion/undo",{id:t.action.id});this.lines=this.lines.map(s=>s===t?{...t,undone:i?.note??"Couldn't undo: can't reach Mana right now."}:s),i?.ok&&e&&_s(e,i.noteChange),i?.ok&&i.shopping&&Ls(i.shopping,this)}async applyDraft(t){if(this.touch(),this.lines.some(n=>n.kind==="draft"&&n.draft.id===t&&n.busy))return;const e=this.lines.find(n=>n.kind==="draft"&&n.draft.id===t)?.draft.noteFile;this.lines=this.lines.map(n=>n.kind==="draft"&&n.draft.id===t?{...n,busy:!0}:n),e&&await Os();const i=await ge("/api/companion/draft/apply",{id:t}),s=i?.action??{id:"",ok:!1,note:i?.note??"Couldn't apply: can't reach Mana right now.",undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="draft"&&n.draft.id===t?{kind:"action",action:s,until:Date.now()+yo}:n),s.ok&&this.flashDone(),s.ok&&s.noteFile&&_s(s.noteFile),this.armChips()}async discardDraft(t){this.touch(),this.lines=this.lines.map(i=>i.kind==="draft"&&i.draft.id===t?{...i,busy:!0}:i);const e=await ge("/api/companion/draft/discard",{id:t});this.lines=this.lines.map(i=>i.kind==="draft"&&i.draft.id===t?{kind:"notice",text:e?.note??be}:i)}async pickNote(t,e){if(this.touch(),this.lines.some(n=>n.kind==="notes"&&n.found===t&&n.busy))return;this.lines=this.lines.map(n=>n.kind==="notes"&&n.found===t?{...n,busy:!0}:n);const i=await Hl(e.file,this),s={id:"",ok:i,note:i?`Opened: ${e.title}`:`Couldn't open ${e.title}: the notes pane didn't answer.`,undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="notes"&&n.found===t?{kind:"action",action:s,until:0}:n)}async confirmNote(t){this.touch();const e=this.lines.find(n=>n.kind==="confirm"&&n.confirm.id===t);if(!e||e.busy)return;this.lines=this.lines.map(n=>n===e?{...e,busy:!0}:n),await Os();const i=await ge("/api/companion/confirm/apply",{id:t}),s=i?.action??{id:"",ok:!1,note:i?.note??"Couldn't do that: can't reach Mana right now.",undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="confirm"&&n.confirm.id===t?{kind:"action",action:s,until:0}:n),s.ok?(this.flashDone(),_s(e.confirm.noteFile)):this.react("surprised",2e4)}async discardConfirm(t){this.touch(),this.lines=this.lines.map(i=>i.kind==="confirm"&&i.confirm.id===t?{...i,busy:!0}:i);const e=await ge("/api/companion/confirm/discard",{id:t});this.lines=this.lines.map(i=>i.kind==="confirm"&&i.confirm.id===t?{kind:"notice",text:e?.note??be}:i)}async startPointing(t,e){this.endVisit(),this.endCome(!1),this.clearPointed();const i=m.getState();i.rightPaneMode!=="goals"&&i.setRightPaneMode("goals");const s=await Nl(Sl(t),2500);if(this.pointing={ref:t,title:e,el:s},!s)return;s.classList.add("mana-companion-pointed");const n=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;s.scrollIntoView({block:"center",behavior:n?"auto":"smooth"}),setTimeout(this.schedulePlace,n?0:350),this.flyNext=!0,this.schedulePlace()}clearPointed(){this.pointing?.el?.classList.remove("mana-companion-pointed")}endPointing(){this.clearPointed(),this.pointing=null,this.flyNext=!0,this.schedulePlace()}async dismissPoint(){const t=this.pointing;t&&(this.endPointing(),await ge("/api/companion/point/dismiss",t.ref))}startDrag(t,e,i,s){i&&this.cancelTrip();const n=this.open?{x:this.bubble.x-this.pos.x,y:this.bubble.y-this.pos.y}:null,o=this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,dx:t.clientX-this.pos.x,dy:t.clientY-this.pos.y,bo:n,moved:!1,branch:e,fly:null,flying:!1,canMove:i,touch:t.pointerType!=="mouse",pet:s,slid:!1,long:null,picked:!1,shaken:!1,talk:!1,shake:{x:t.clientX,y:t.clientY,at:performance.now(),sign:0,turns:[]}};e&&this.owl?.preload(),e&&o.touch?o.long=setTimeout(()=>this.holdToTalk(o),Dl):e&&i&&!kt()&&(o.long=setTimeout(()=>this.pickUp(o),Dl)),t.currentTarget.setPointerCapture?.(t.pointerId)}holdToTalk(t){t.long=null,!(this.drag!==t||t.moved||t.slid||this.sending||this.micOpening||this.dictation!=="off"||this.reviewTake)&&(t.talk=!0,t.pet=!1,wi(12),this.toggleDictation())}pickUp(t){t.long=null,!(this.drag!==t||t.moved||t.slid)&&(t.picked=t.flying=!0,t.pet=!1,this.dragging=!0,this.endVisit(),this.stopWatching(),this.owl?.hold(!0),t.touch&&wi(12))}shakeStep(t,e){const i=t.shake,s=performance.now(),n=e.clientX-i.x,o=e.clientY-i.y,a=Math.max(1,s-i.at);if(i.x=e.clientX,i.y=e.clientY,i.at=s,t.shaken||Math.hypot(n,o)/a*1e3<mv)return;const l=Math.abs(n)>=Math.abs(o)?Math.sign(n):2*Math.sign(o);i.sign&&l===-i.sign&&i.turns.push(s),i.sign=l,i.turns=i.turns.filter(c=>s-c<pv),!(i.turns.length<uv||kt())&&(t.shaken=!0,t.touch&&wi([18,40,18]))}petMove(t,e){if(!this.owl||kt())return!1;const i=(t.clientX-this.pos.x)/this.size,s=(t.clientY-this.pos.y)/this.size;if(!this.onHead(t))return this.stroke=null,e&&i>-.05&&i<1.05&&s>-.05&&s<1.05;const n=performance.now(),o=this.stroke;if(e&&this.owl.lookAt({x:t.clientX,y:t.clientY}),!o||n-o.at>400)return this.stroke={x:t.clientX,y:t.clientY,at:n,path:0,turns:0,sign:0},!0;const a=t.clientX-o.x,l=t.clientY-o.y,c=Math.hypot(a,l);if(c<1)return!0;if(c/Math.max(1,n-o.at)*1e3>cv)return this.stroke=null,!1;const u=Math.abs(a)>=Math.abs(l)?Math.sign(a):2*Math.sign(l);return o.sign&&u===-o.sign&&o.turns++,Object.assign(o,{x:t.clientX,y:t.clientY,at:n,path:o.path+c,sign:u}),o.path<this.size*dv||!(e||o.turns>0)||(o.path=0,this.owl.gesture("pet",!0)&&(this.onActivity(),e&&n-this.lastPetBuzz>hv&&(this.lastPetBuzz=n,wi(8)))),!0}onHead(t){const e=(t.clientX-this.pos.x)/this.size,i=(t.clientY-this.pos.y)/this.size;return e>.15&&e<.85&&i>.04&&i<.52}get size(){return xi(this.viewport())}underAvatar(){const t=this.pos.x+this.size/2,e=this.pos.y+this.size/2;for(const i of document.elementsFromPoint(t,e)){if(!(i instanceof HTMLElement)||this.contains(i))continue;const s=i.closest("[data-row-key]");if(s)return{key:s.dataset.rowKey??null,text:So(s,400),el:s,...Number(s.dataset.manaThread)>0?{thread:Number(s.dataset.manaThread)}:{}};const n=i.closest(Fv),o=n?So(n,gv):"";return n&&o.length>=2?{key:null,text:o,el:n}:null}return null}setFocus(t){const e=i=>i?`${i.key??i.text}:${i.thread??""}`:"";if(t&&e(t)!==e(this.sitting)){for(const i of this.lines)i.kind==="draft"&&ge("/api/companion/draft/discard",{id:i.draft.id}),i.kind==="confirm"&&ge("/api/companion/confirm/discard",{id:i.confirm.id});this.mine="",this.clearReply(),this.lines=[],this.stopConversation()}if(this.sitting?.el?.classList.remove("mana-companion-focus"),this.focusView=null,t){const{pane:i,tab:s,week:n,summary:o,note:a}=this.view();this.focusView={pane:i,tab:s,week:n,summary:o,note:a},t.key?.startsWith("message:")&&(this.focusView={pane:"inbox",summary:"Inbox message",note:null}),t.key?.startsWith("chat:")&&(this.focusView={pane:"workshop",summary:"Workshop conversation",note:null})}this.sitting=t,t?.el.classList.add("mana-companion-focus")}async visit(t){const e=t?.[0];if(!e||this.pointing||this.dragging||kt())return;const i=await Nl(Sl(e),1500);!i||this.pointing||this.dragging||!Ui(i,this.viewport())||(this.endCome(!1),this.visiting=i,this.visitTimer&&clearTimeout(this.visitTimer),this.visitTimer=setTimeout(this.endVisitLater,xo),this.flyNext=!0,this.schedulePlace())}endVisit(){this.visitTimer&&clearTimeout(this.visitTimer),this.visitTimer=null,this.visiting&&(this.visiting=null,this.flyNext=!0,this.schedulePlace())}comeOver(){if(kt()||this.dragging||this.pointing)return;const t=this.cursor;this.endVisit(),this.coming={near:t&&Date.now()-t.at<kv?{x:t.x,y:t.y}:null},this.comeTimer&&clearTimeout(this.comeTimer),this.comeTimer=setTimeout(this.endComeLater,wv),this.owl?.preload(),this.flyNext=!0,this.schedulePlace()}endCome(t=!0){this.comeTimer&&clearTimeout(this.comeTimer),this.comeTimer=null,this.coming&&(this.coming=null,t&&(this.flyNext=!0,this.schedulePlace()))}flyTo(t){const e=this.owl,i=this.trip;if(kt()||!e?.canFly())return!1;if(i&&i.to.x===t.x&&i.to.y===t.y)return!0;const s={x:this.pos.x+(i?.off.x??0),y:this.pos.y+(i?.off.y??0)},n=Math.hypot(t.x-s.x,t.y-s.y),o=performance.now();if(!i&&n<bv)return!1;const a={x:s.x-t.x,y:s.y-t.y},l=i?Math.max(o,i.go):o+(e.airborne()?0:vv);return this.trip={to:t,from:a,off:a,lift:Math.min(140,n*.35),go:l,ms:Math.max(Pl[0],Math.min(Pl[1],n/yv*1e3)),raf:i?.raf??0},i||(e.hold(!0,!0),this.avatarEl?.setAttribute("data-flying","")),this.pos={x:t.x,y:t.y},this.applyTrip(),this.trip.raf||(this.trip.raf=requestAnimationFrame(this.tripStep)),!0}applyTrip(){const t=this.trip;t&&this.avatarEl&&(this.avatarEl.style.transform=`translate(${t.off.x}px, ${t.off.y}px)`)}endTrip(){const t=this.trip;t&&(t.raf&&cancelAnimationFrame(t.raf),this.trip=null,this.arrivedAt=performance.now(),this.avatarEl?.style.removeProperty("transform"),this.avatarEl?.removeAttribute("data-flying"),this.owl?.hold(!1))}cancelTrip(){const t=this.trip;t&&(this.pos={x:this.pos.x+t.off.x,y:this.pos.y+t.off.y},this.endTrip())}async toggleDictation(){if(this.reviewTake){await this.send(this.reviewTake,!0);return}if(this.dictation==="writing")return;if(this.dictation==="listening")return this.finishDictation(!0);if(this.micOpening)return this.cancelDictation();if(this.sending)return;const t=++this.takeGeneration;this.typing=!1,this.historyOpen=!1,this.input?.blur(),ql(document.activeElement)&&document.activeElement.blur(),this.revealAll(),this.stopConversation(),this.lines=this.lines.filter(e=>e.kind!=="error"),this.micOpening=!0,this.open||this.show();try{await this.recorder.start({level:e=>this.avatarEl?.style.setProperty("--mc-level",String(e)),pause:()=>{t===this.takeGeneration&&this.finishDictation(!0)}})}catch{t===this.takeGeneration&&(this.lines=[...this.lines,{kind:"error",text:"I can't hear you: the mic is blocked or unavailable. You can type instead."}],this.playAnimation("surprised"));return}finally{t===this.takeGeneration&&(this.micOpening=!1)}t!==this.takeGeneration||!this.recorder.active||(this.dictation="listening",this.pointerType!=="mouse"&&wi(10),this.touch(),this.takeTimer=setTimeout(()=>void this.finishDictation(),rc))}async finishDictation(t=!1){if(this.dictation!=="listening")return;const e=this.takeGeneration;this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="writing",this.avatarEl?.style.removeProperty("--mc-level");const i=this.sttAbort=new AbortController;let s="";try{const n=await this.recorder.stop();if(e!==this.takeGeneration)return;if(n&&"silent"in n){this.lines=[...this.lines,{kind:"error",text:cc(n.mic)}],this.playAnimation("surprised");return}if(s=n?await dc(n.wav,i.signal):"",e!==this.takeGeneration)return;s?t||(this.reviewTake=s):this.lines=[...this.lines,{kind:"notice",text:"I didn't catch that. Tap to try again."}]}catch{e===this.takeGeneration&&(this.lines=[...this.lines,{kind:"error",text:"Couldn't hear that clearly. Try again."}],this.playAnimation("surprised"))}finally{e===this.takeGeneration&&(this.sttAbort=null,this.dictation="off",this.touch())}e===this.takeGeneration&&t&&s&&this.send(s,!0)}async cancelDictation(){this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.lastTap=null,this.takeGeneration++,this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.sttAbort?.abort(),this.sttAbort=null,this.micOpening=!1,this.dictation="off",this.avatarEl?.style.removeProperty("--mc-level"),await this.recorder.cancel()}renderDraft(t){const e={del:"Removed: ",add:"Added: ",same:"",gap:""};return r`<div class="mc-draft">
      <p class="mc-draft-label">${t.draft.label}</p>
      <div class="mc-diff">${t.draft.lines.map(i=>i.kind==="gap"?r`<p class="mc-diff-gap" aria-hidden="true">…</p>`:r`<p class="mc-diff-line" data-kind=${i.kind}><span class="mc-sr">${e[i.kind]}</span>${i.text||" "}</p>`)}</div>
      <p class="mc-draft-actions">
        <button type="button" class="mc-apply" ?disabled=${!!t.busy} @click=${()=>void this.applyDraft(t.draft.id)}>Apply</button>
        <button type="button" class="mc-undo" ?disabled=${!!t.busy} @click=${()=>void this.discardDraft(t.draft.id)}>Not now</button>
      </p>
    </div>`}renderNotes(t){const e=t.found.query;return r`<div class="mc-draft" data-kind="notes">
      <p class="mc-draft-label">${t.found.partial?`Nothing has all of “${e}”. These come close:`:`Notes for “${e}”:`}</p>
      <div class="mc-picks">${t.found.hits.map(i=>r`<button type="button" class="mc-pick" ?disabled=${!!t.busy} @click=${()=>void this.pickNote(t.found,i)}>${i.title}</button>`)}</div>
    </div>`}renderConfirm(t){const e=t.confirm;return r`<div class="mc-draft" data-kind="confirm">
      <p class="mc-draft-label">${e.label}</p>
      <p class="mc-confirm-text">${e.text}</p>
      <p class="mc-draft-actions">
        <button type="button" class="mc-apply" ?disabled=${!!t.busy} @click=${()=>void this.confirmNote(e.id)}>${t.busy?e.kind==="publish"?"Publishing…":"Unpublishing…":e.button}</button>
        <button type="button" class="mc-undo" ?disabled=${!!t.busy} @click=${()=>void this.discardConfirm(e.id)}>Not now</button>
      </p>
    </div>`}renderLine(t){if(t.kind==="draft")return this.renderDraft(t);if(t.kind==="notes")return this.renderNotes(t);if(t.kind==="confirm")return this.renderConfirm(t);if(t.kind!=="action")return r`<p class="mc-line" data-kind=${t.kind}><span>${Rl(t.text)}</span></p>`;const e=t.action.ok&&t.action.undoable&&!t.undone&&t.until>Date.now(),i=t.action.ok&&!t.undone&&t.action.url&&/^https:\/\//.test(t.action.url)?t.action.url:null;return r`<p class="mc-line" data-kind=${t.action.ok?"action":"error"}>
      <span>${t.undone??t.action.note}${i?r` <a class="mc-link" href=${i} target="_blank" rel="noopener noreferrer">View post</a>`:d}</span>
      ${e?r`<button type="button" class="mc-undo" @click=${()=>void this.undo(t)}>Undo</button>`:d}
    </p>`}render(){if(!this.owner||this.owlHidden)return d;const t=this.sending?"thinking":this.justActed?"done":this.pointing?"pointing":"idle",e=this.highlight&&Date.now()-this.highlight.at<Ol?this.highlight:null,i=ev({override:this.animationState,dictation:this.dictation,sending:this.sending&&!this.readingReply,reaction:this.reaction,curious:this.rest==="idle"&&!!(this.pointing||this.visiting||this.sitting||e||this.dragging),open:this.open,rest:this.rest}),s=this.pointing&&!this.pointing.el?r`<p class="mc-source">${this.pointing.title}</p>`:d;return r`
      ${this.open||this.pointing?r`
        <div class="mc-bubble" role="dialog" aria-label="Mana" ?data-dragging=${this.dragging} style="left:${this.bubble.x}px;top:${this.bubble.y}px;width:${vo(this.viewport())}px;max-height:${Math.max(80,this.viewport().height-2*H)}px;${this.open?"":"display:none"}"
          @pointerdown=${this.onBubbleDown} @pointermove=${this.onPointerMove} @pointerup=${this.onPointerUp} @pointercancel=${this.onPointerUp} @keydown=${this.touch}>
          ${this.mine&&!this.spoken&&!this.historyOpen?r`<p class="mc-mine">${this.mine}</p>`:d}
          ${s}
          ${this.shown&&!this.historyOpen?r`<p class="mc-reply" aria-live="polite">${Rl(this.reply.slice(0,this.shown).trim(),this.shown<this.reply.length)}</p>`:d}
          ${this.sending&&!this.reply&&!this.slow?r`<p class="mc-status" role="status">${this.status}<span class="mc-dots"></span></p>`:d}
          ${this.slow?r`<p class="mc-line" data-kind="error"><span>${be}</span></p>`:d}
          ${this.lines.map(n=>this.renderLine(n))}
          ${this.micOpening||this.dictation!=="off"||this.reviewTake?r`<div class="mc-voice">
            <span role="status">${this.micOpening?"Opening mic…":this.dictation==="listening"?"Listening…":this.reviewTake?"Ready to send":"Thinking…"}</span>
          </div>`:d}
          ${this.historyOpen?r`<section class="mc-history" aria-label="Chat history">
            ${[...this.exchanges,...this.mine?[{mine:this.mine,reply:this.reply}]:[]].map(n=>r`<div class="mc-exchange"><p class="mc-mine">${n.mine}</p><p>${n.reply}</p></div>`)}
          </section>`:d}
          <form class="mc-form" @submit=${this.onSubmit}>
            <textarea class="mc-input" rows="1" enterkeyhint="send" autocomplete="off" maxlength="2000" aria-label="Say something to Mana"
              placeholder="Say something to Mana"
              @input=${this.onInput} @keydown=${this.onInputKey}></textarea>
            <div class="mc-field-actions">
              <button type="submit" class="mc-send" aria-label="Send message" ?disabled=${this.sending}>${Hv}</button>
              <button type="button" class="mc-tool mc-mic" data-state=${this.dictation} aria-label=${this.dictation==="listening"?"Stop and send":this.reviewTake?"Send recording":"Talk to Mana"}
              ?disabled=${this.dictation==="writing"||this.micOpening||this.sending} @click=${()=>void this.toggleDictation()}>${qv}</button>
            </div>
          </form>
        </div>`:d}
      <button type="button" class="mc-avatar" data-state=${t} data-animation=${i} data-voice=${this.micOpening?"opening":this.dictation} ?data-dragging=${this.dragging} aria-label=${this.dictation==="listening"?"Stop and send":this.micOpening?"Cancel recording":"Type to Mana"} aria-expanded=${this.open?"true":"false"}
        style=${mb({left:`${this.pos.x}px`,top:`${this.pos.y}px`,"--mc-size":`${this.size}px`})} @click=${this.toggle} @contextmenu=${this.onContextMenu}
        @pointerdown=${this.onPointerDown} @pointermove=${this.onPointerMove} @pointerup=${this.onPointerUp} @pointercancel=${this.onPointerUp}
        @pointerenter=${this.onHover}>
        <mana-owl .state=${i} .trigger=${this.reactionTrigger}></mana-owl>
      </button>
    `}};N([v({type:Boolean})],_.prototype,"owner",2);N([v()],_.prototype,"avatar",2);N([v({attribute:"animation-state"})],_.prototype,"animationState",2);N([h()],_.prototype,"reaction",2);N([h()],_.prototype,"reactionTrigger",2);N([h()],_.prototype,"rest",2);N([h()],_.prototype,"open",2);N([h()],_.prototype,"sending",2);N([h()],_.prototype,"mine",2);N([h()],_.prototype,"spoken",2);N([h()],_.prototype,"typing",2);N([h()],_.prototype,"owlHidden",2);N([h()],_.prototype,"reviewTake",2);N([h()],_.prototype,"historyOpen",2);N([h()],_.prototype,"exchanges",2);N([h()],_.prototype,"reply",2);N([h()],_.prototype,"lines",2);N([h()],_.prototype,"slow",2);N([h()],_.prototype,"status",2);N([h()],_.prototype,"pointing",2);N([h()],_.prototype,"pos",2);N([h()],_.prototype,"bubble",2);N([h()],_.prototype,"justActed",2);N([h()],_.prototype,"spot",2);N([h()],_.prototype,"dragging",2);N([h()],_.prototype,"visiting",2);N([h()],_.prototype,"sitting",2);N([h()],_.prototype,"shown",2);N([h()],_.prototype,"highlight",2);N([Q(".mc-input")],_.prototype,"input",2);N([Q(".mc-bubble")],_.prototype,"bubbleEl",2);N([Q("mana-owl")],_.prototype,"owl",2);N([h()],_.prototype,"dictation",2);N([h()],_.prototype,"micOpening",2);N([Q(".mc-avatar")],_.prototype,"avatarEl",2);_=N([T("mana-companion")],_);function Rl(t,e=!1){return(e&&(t.match(/\*/g)?.length??0)%2?`${t}*`:t).split(/\*([^*\n]+)\*/g).map((s,n)=>n%2?r`<em>${s}</em>`:s)}function Nl(t,e){const i=()=>{const s=document.querySelector(`[data-row-key="${CSS.escape(t)}"]`);return s&&s.getClientRects().length?s:null};return new Promise(s=>{const n=performance.now(),o=()=>{const a=i();a||performance.now()-n>e?s(a):requestAnimationFrame(o)};o()})}function Bl(){try{const t=localStorage.getItem(Pd);return t==="ideas"||t==="goals"?t:"week"}catch{return"week"}}function Fl(){try{return localStorage.getItem("cockpit.shopping_tab")==="buy"?"buy":"grocery"}catch{return"grocery"}}function jl(t){ge("/api/companion/fast",{...t,ms:Math.round(t.ms)})}async function Ul(t,e,i){try{const s=await fetch(e,{method:t,...i===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(i)},signal:AbortSignal.timeout?.(Md)});return s.ok?await s.json().catch(()=>({})):null}catch{return null}}async function Os(){const t=[];window.dispatchEvent(new CustomEvent("mana:notes-settle",{detail:{wait:e=>{t.push(e)}}})),t.length&&await Promise.race([Promise.allSettled(t),new Promise(e=>setTimeout(e,3e3))])}function Id(t,e,i=null){if(i){try{localStorage.setItem(Pd,i)}catch{}document.querySelector(`planner-tabs [data-planner-tab="${i}"]`)?.click()}t.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:e},bubbles:!0,composed:!0}));const s=m.getState();s.rightPaneMode!==e&&s.setRightPaneMode(e)}async function Hl(t,e){const i=()=>{let n=!1;return window.dispatchEvent(new CustomEvent("mana:open-note",{detail:{file:t,ack:()=>{n=!0}}})),n};if(Id(e,"canvas"),i())return!0;const s=performance.now();return new Promise(n=>{const o=()=>{i()?n(!0):performance.now()-s>4e3?n(!1):setTimeout(o,100)};setTimeout(o,50)})}function _s(t,e){window.dispatchEvent(new CustomEvent("mana:note-changed",{detail:{file:t,change:e}}))}function So(t,e){return(t.innerText||t.textContent||"").replace(/\s+/g," ").trim().slice(0,e)}function ql(t){return t?t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement?!0:t instanceof HTMLElement&&t.isContentEditable:!1}function Ui(t,e){if(!t?.isConnected||!t.getClientRects().length)return null;const i=t.getBoundingClientRect();return i.bottom>0&&i.top<e.height?i:null}function kt(){return!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}function wi(t){try{navigator.vibrate?.(t)}catch{}}function zv(){try{const t=JSON.parse(localStorage.getItem(Ad)||"null");if(!t||typeof t!="object")return{};const e=s=>!!s&&Number.isFinite(s.xr)&&Number.isFinite(s.yr);if(e(t))return{"*":{xr:t.xr,yr:t.yr}};const i={};for(const[s,n]of Object.entries(t))(n==="home"||e(n))&&(i[s]=n==="home"?n:{xr:n.xr,yr:n.yr});return i}catch{return{}}}function zl(t,e){const i=t[e]??t["*"];return i&&i!=="home"?i:null}function Kv(t){try{localStorage.setItem(Ad,JSON.stringify(t))}catch{}}async function Ls(t,e){e.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:"grocery"},bubbles:!0,composed:!0}));const i=()=>{let o=!1;return window.dispatchEvent(new CustomEvent("mana:shopping-changed",{detail:{...t,ack:()=>{o=!0}}})),o};if(i())return;const s=m.getState();s.rightPaneMode!=="grocery"&&s.setRightPaneMode("grocery");const n=performance.now();await new Promise(o=>{const a=()=>{i()||performance.now()-n>4e3?o():setTimeout(a,100)};setTimeout(a,50)})}function Wv(t){const{anchor:e}=t,i=document.createElement("div");i.className="fixed z-[1000] rounded-2xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",i.style.fontFamily=getComputedStyle(e).fontFamily,i.style.width=`${Math.min(320,window.innerWidth-16)}px`,i.setAttribute("role","menu"),i.setAttribute("aria-label","Switch app"),document.body.appendChild(i);let s=!1;const n=(b=!1)=>{s||(s=!0,document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",u,!0),window.removeEventListener("scroll",a,!0),window.removeEventListener("resize",l),at(d,i),i.remove(),t.onClose(),b&&e.isConnected&&e.focus({preventScroll:!0}))},o=b=>{!b.composedPath().includes(i)&&!b.composedPath().includes(e)&&n()},a=b=>{(!(b.target instanceof Node)||!i.contains(b.target))&&n()},l=()=>n(),c=()=>[...i.querySelectorAll("a")],u=b=>{if(b.key==="Escape")b.preventDefault(),b.stopPropagation(),n(!0);else if(b.key==="Tab")n(!0);else if(["ArrowDown","ArrowUp","Home","End"].includes(b.key)&&i.contains(document.activeElement)){b.preventDefault();const y=c(),x=y.indexOf(document.activeElement);y[b.key==="Home"?0:b.key==="End"?y.length-1:(x+(b.key==="ArrowUp"?-1:1)+y.length)%y.length]?.focus()}};at(r`${t.entries.map(b=>r`
    <a role="menuitem" href=${b.href} target=${b.external?"_blank":d} rel=${b.external?"noopener":d}
      aria-current=${b.current?"page":d}
      class="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-hover focus-visible:bg-hover outline-none ${b.current?"text-ink font-semibold bg-active":""}"
      @click=${()=>{t.onSelect(b),n()}}>
      <sc-icon name="lucide-${b.icon}" class="w-5 h-5 shrink-0"></sc-icon>
      <span class="flex-1">${b.label}</span>
      ${b.current?r`<sc-icon name="lucide-check" class="w-4 h-4"></sc-icon>`:d}
    </a>`)} `,i);const p=e.getBoundingClientRect(),g=i.getBoundingClientRect();i.style.maxHeight=`${Math.max(48,window.innerHeight-p.bottom-16)}px`,i.style.left=`${Math.max(8,Math.min(p.left,window.innerWidth-g.width-8))}px`,i.style.top=`${Math.min(p.bottom+6,window.innerHeight-56)}px`,document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",u,!0),window.addEventListener("scroll",a,!0),window.addEventListener("resize",l);const f=i.querySelector('[aria-current="page"]')||c()[0];return f&&(i.scrollTop=Math.max(0,f.offsetTop-(i.clientHeight-f.offsetHeight)/2),f.focus({preventScroll:!0})),()=>n()}var Gv=Object.defineProperty,Vv=Object.getOwnPropertyDescriptor,X=(t,e,i,s)=>{for(var n=s>1?void 0:s?Vv(e,i):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(n=(s?a(e,i,n):a(n))||n);return s&&n&&Gv(e,i,n),n};const qs=()=>location.pathname!=="/",Rs=t=>qs()?`/${t}`:t,Yv=[{key:"goals",label:"Goals",icon:"target"},{key:"grocery",label:"Shopping",icon:"shopping-cart"},{key:"finance",label:"Finance",icon:"wallet"},{key:"circle",label:"Circles",icon:"circle"},{key:"learn",label:"Learn",icon:"graduation-cap"},{key:"been-to",label:"Been to",icon:"globe"},{key:"quran",label:"Quran",icon:"book"},{key:"books",label:"Books",icon:"library"},{key:"lapbook",label:"Lap Book",icon:"baby"},{key:"office",label:"Projects",icon:"briefcase",ownerOnly:!0},{key:"publisher",label:"Publisher",icon:"megaphone",ownerOnly:!0},{key:"whatsapp",label:"ManaMeet",icon:"messages-square",ownerOnly:!0},{key:"canvas",label:"Blog",icon:"file-text"},{key:"members",label:"Members",icon:"users",ownerOnly:!0},{key:"notify",label:"Notifications",icon:"bell"},{key:"tools",label:"Tools",icon:"layout-grid"}],Ns=ns.reduce((t,e)=>{const i={key:e.key,label:e.label,icon:e.icon,...e.ownerOnly?{ownerOnly:!0}:{}},s=e.before?t.findIndex(n=>n.key===e.before):-1;return s<0?t.push(i):t.splice(s,0,i),t},[...Yv]),Ct={"been-to":"personal",quran:"personal",books:"personal",lapbook:"personal",goals:"personal",grocery:"personal",finance:"personal",circle:"personal",learn:"personal",office:"studio",publisher:"studio",canvas:"personal",whatsapp:"personal",members:"workspace",notify:"workspace",tools:"workspace",inbox:"personal",settings:"workspace",...Object.fromEntries(ns.map(t=>[t.key,t.group]))},Hi=[["auto","sunrise","Auto"],["light","sun","Light"],["dark","moon","Dark"]],Kl=new Set(["members","notify","office"]),Wl={"been-to":"var(--nsc-teal)",quran:"var(--nsc-green)",books:"var(--nsc-green)",lapbook:"var(--nsc-orange)",goals:"#3b82f6",grocery:"#3b82f6",finance:"#3b82f6",circle:"#3b82f6",learn:"#3b82f6",office:"#f43f5e",publisher:"#f43f5e",canvas:"#f43f5e",whatsapp:"#f43f5e",members:"#10b981",notify:"#10b981",inbox:"#3b82f6",tools:"var(--ink)",settings:"var(--ink)",...Object.fromEntries(ns.map(t=>[t.key,t.hue]))};let A=class extends D{constructor(){super(...arguments),this.theme="light",this.themeMode="auto",this.themeTimer=null,this.menuOpen=!1,this.toolSwitcherOpen=!1,this.accountPortal=null,this.accountAnchor=null,this.accountUp=!1,this.navTooltip=null,this.navTooltipAnchor=null,this.showNavTooltip=t=>{if(t instanceof PointerEvent&&t.pointerType!=="mouse")return;const e=t.target.closest("button");if(!e?.closest(".mana-sidebar.is-collapsed")||this.menuOpen)return;const i=e.getAttribute("aria-label");if(!i||this.navTooltipAnchor===e)return;this.hideNavTooltip();const s=document.createElement("div");s.id="mana-nav-tooltip",s.className="mana-nav-tooltip",s.setAttribute("role","tooltip"),s.textContent=i,document.body.appendChild(s),this.navTooltip=s,this.navTooltipAnchor=e,e.setAttribute("aria-describedby",`${e.getAttribute("aria-describedby")||""} ${s.id}`.trim());const n=e.getBoundingClientRect(),o=s.getBoundingClientRect();s.style.left=`${Math.max(8,Math.min(n.right+8,window.innerWidth-o.width-8))}px`,s.style.top=`${Math.max(8,Math.min(n.top+(n.height-o.height)/2,window.innerHeight-o.height-8))}px`},this.leaveNavTooltip=t=>{t.relatedTarget instanceof Node&&this.navTooltipAnchor?.contains(t.relatedTarget)||this.hideNavTooltip()},this.hideNavTooltip=()=>{if(this.navTooltipAnchor){const t=(this.navTooltipAnchor.getAttribute("aria-describedby")||"").split(/\s+/).filter(e=>e&&e!=="mana-nav-tooltip");t.length?this.navTooltipAnchor.setAttribute("aria-describedby",t.join(" ")):this.navTooltipAnchor.removeAttribute("aria-describedby")}this.navTooltip?.remove(),this.navTooltip=null,this.navTooltipAnchor=null},this.closeAccount=()=>{this.menuOpen=!1,this.accountPortal&&(at(d,this.accountPortal),this.accountPortal.remove(),this.accountPortal=null)},this.onShellKey=t=>{if((t.metaKey||t.ctrlKey)&&(t.key==="k"||t.key==="K")){t.preventDefault(),this.searchOpen=!this.searchOpen;return}const e=Oe(m.getState().settings?.[Mo])??Oe(Do);if(!t.repeat&&ha(e,t)){t.preventDefault(),this.toggleChat();return}if(t.key==="Escape"){if(this.hideNavTooltip(),this.drawerOpen){this.drawerOpen=!1;return}this.menuOpen&&(this.closeAccount(),this.accountAnchor?.focus())}},this.onAccountOutside=t=>{this.menuOpen&&!t.composedPath().includes(this.accountAnchor)&&!t.composedPath().includes(this.accountPortal)&&this.closeAccount()},this.railCollapsed=localStorage.getItem("cockpit.rail_collapsed")==="1",this.searchOpen=!1,this.drawerOpen=!1,this.sidebarWidth=A.loadSidebarWidth(),this.mobileTab="ops",this.navOrder=A.loadNavOrder(),this.navDragKey=null,this.navDragOverKey=null,this.navDragPos=null,this.navDragAxis="y",this.navPress=null,this.navLive=null,this.justNavDragged=!1,this.pinHover=null,this.orderedNavKeys=[],this.me=null,this.toolRoute=_i(location.hash),this.owlPosition=A.loadOwlPosition(),this.owlDrag=null,this.owlDragged=!1,this.chatBox=ua(window.innerHeight),this.chatQuery="",this.boxDrag=null,this.unreadReply=!1,this.openedPane=null,this.cacheOpenId=0,this.paneEpoch=0,this.onCacheStale=t=>{t.detail?.openId!==this.cacheOpenId||!this.openedPane||(this.cacheOpenId=Ga(this.openedPane),this.paneEpoch++)},this.onAgentFollow=t=>{t.detail?.stay||this.standaloneTool&&this.standaloneTool!=="goals"||m.getState().rightPaneMode!=="goals"&&this.setRightPaneMode("goals")},this.onShowApp=()=>{this.mobileTab="ops"},this.onHashChange=()=>{if(this.dismissSwitcher?.(),qs()&&location.hash&&!location.hash.startsWith("#/notes/")&&history.replaceState(history.state,"",Rs(location.hash)),this.toolRoute=_i(location.hash),this.toolRoute){const t=m.getState();t.rightPaneMode!==this.toolRoute.mode&&t.setRightPaneMode(this.toolRoute.mode),this.mobileTab="ops"}},this.rowNav=new Wd(this,{selector:"[data-row-key]",getKey:()=>m.getState().focusedRowKey,setKey:t=>m.getState().setFocusedRowKey(t),onToggle:t=>{const[e,i]=t.split(":"),s=Number(i);if(!Number.isFinite(s))return;const n=m.getState();if(e==="kr"){const o=n.goals.flatMap(a=>a.keyResults??[]).find(a=>a.id===s);o&&n.updateKeyResult(s,{done:!o.done})}else if(e==="commit"){const o=n.commitments.find(a=>a.id===s);o&&n.updateCommitment(s,{done:!o.done})}}}),this.onVisible=()=>{if(document.visibilityState==="hidden")return;const t=m.getState();t.loadThreads(),t.currentThreadId!=null&&t.loadMessages(t.currentThreadId),t.loadGoals(),t.loadCommitments(),t.loadNotifications()},this.onWindowResize=()=>{this.requestUpdate()},this.toggleChatList=()=>{this.chatBox=$h(ye(this.chatBox,window.innerWidth,window.innerHeight),window.innerWidth,window.innerHeight),this.chatBox.list||(this.chatQuery=""),this.saveBox()},this.opsScroll={},this.opsEl=null,this.onOpsScroll=()=>{this.opsEl&&this.renderedOpsMode&&(this.opsScroll[this.renderedOpsMode]=this.opsEl.scrollTop)},this.onSettingsClose=()=>{if(m.getState().rightPaneMode==="settings"){if(history.state?.settingsFrom){history.back();return}this.setRightPaneMode(this.toolRoute?.fromTools?"tools":"goals")}},this.onOpenSettings=t=>{this.openSettings(t.detail?.fromTools??!1)},this.onBoxPointerDown=(t,e)=>{if(!(t.button!==0||this.chatBox.mode!=="open")&&!(!e&&t.composedPath().some(i=>i instanceof Element&&i.matches("button, a, input, textarea, select, [role=button], [contenteditable], [role=menu]")))){t.preventDefault();try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}this.boxDrag={x:t.clientX,y:t.clientY,start:ye(this.chatBox,window.innerWidth,window.innerHeight),edge:e},window.addEventListener("pointermove",this.onBoxPointerMove),window.addEventListener("pointerup",this.onBoxPointerUp),window.addEventListener("pointercancel",this.onBoxPointerUp),document.body.classList.add("mana-dragging-chat"),document.body.style.userSelect="none"}},this.onBoxPointerMove=t=>{const e=this.boxDrag;if(!e)return;const i=t.clientX-e.x,s=t.clientY-e.y;this.chatBox=e.edge?wh(e.start,e.edge,i,s,window.innerWidth,window.innerHeight):xh(e.start,i,s,window.innerWidth,window.innerHeight)},this.onBoxPointerUp=()=>{this.boxDrag=null,window.removeEventListener("pointermove",this.onBoxPointerMove),window.removeEventListener("pointerup",this.onBoxPointerUp),window.removeEventListener("pointercancel",this.onBoxPointerUp),document.body.classList.remove("mana-dragging-chat"),document.body.style.userSelect="",this.saveBox()},this.onOwlPointerDown=t=>{if(t.button!==0||!t.isPrimary)return;const e=t.currentTarget,i=e.getBoundingClientRect();this.owlDragged=!1,this.owlDrag={id:t.pointerId,x:t.clientX,y:t.clientY,dx:t.clientX-i.left,dy:t.clientY-i.top},e.setPointerCapture(t.pointerId)},this.onOwlPointerMove=t=>{const e=this.owlDrag;if(!e||e.id!==t.pointerId||!e.position&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<5)return;const i=t.currentTarget,s=i.parentElement.getBoundingClientRect(),n=(l,c)=>Math.max(0,Math.min(1,(l-8)/Math.max(1,c-16))),o=n(t.clientX-s.left-e.dx,s.width-i.offsetWidth),a=n(t.clientY-s.top-e.dy,s.height-i.offsetHeight);e.position={x:o,y:a},i.style.setProperty("--owl-x",String(o)),i.style.setProperty("--owl-y",String(a)),i.classList.add("is-positioned","is-dragging")},this.onOwlPointerEnd=t=>{const e=this.owlDrag;if(!e||e.id!==t.pointerId)return;this.owlDrag=null;const i=t.currentTarget;if(i.classList.remove("is-dragging"),!!e.position)if(this.owlDragged=!0,t.type==="pointerup"){this.owlPosition=e.position;try{localStorage.setItem(A.OWL_KEY,JSON.stringify(e.position))}catch{}}else i.classList.toggle("is-positioned",!!this.owlPosition),i.style.cssText=this.owlPosition?`--owl-x:${this.owlPosition.x};--owl-y:${this.owlPosition.y}`:""},this.onThreadOpen=async t=>{this.drawerOpen=!1;const{id:e}=t.detail;await this.revealChat(),await m.getState().selectThread(e)},this.onRevealChat=()=>{this.revealChat()},this.onSidebarResizeDown=t=>{t.preventDefault();const e=t.clientX,i=this.sidebarWidth,s=o=>{this.sidebarWidth=Math.max(A.SIDEBAR_MIN,Math.min(A.SIDEBAR_MAX,i+o.clientX-e))},n=()=>{window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",n),window.removeEventListener("pointercancel",n),document.body.style.userSelect="",document.body.style.cursor="";try{localStorage.setItem("cockpit.sidebar_width",String(this.sidebarWidth))}catch{}};document.body.style.userSelect="none",document.body.style.cursor="col-resize",window.addEventListener("pointermove",s),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n)},this.toggleRail=()=>{this.railCollapsed=!this.railCollapsed;try{localStorage.setItem("cockpit.rail_collapsed",this.railCollapsed?"1":"0")}catch{}},this.showToolSwitcher=t=>{if(this.toolSwitcherOpen){this.dismissSwitcher?.();return}this.closeAccount();const e=m.getState().rightPaneMode;this.toolSwitcherOpen=!0,this.dismissSwitcher=Wv({anchor:t.currentTarget,entries:m.getState().tools.filter(i=>i.type!=="view"||i.panel).map(i=>{const s=tc(i);return{label:i.label||i.name,icon:i.icon||"layout-grid",href:s||i.target,external:!s,current:this.mobileTab!=="chat"&&i.name===e}}),onSelect:i=>{i.external||(this.mobileTab="ops")},onClose:()=>{this.toolSwitcherOpen=!1,this.dismissSwitcher=void 0}})},this.onNavPointerDown=(t,e,i)=>{t.pointerType==="mouse"&&t.button!==0||(this.navPress={key:e,axis:i,x:t.clientX,y:t.clientY,start:t},window.addEventListener("pointermove",this.onNavPointerMove),window.addEventListener("pointerup",this.onNavPointerUp))},this.onNavPointerMove=t=>{if(this.navPress){if(!this.navDragKey){const e=this.navPress.axis==="y"?Math.abs(t.clientY-this.navPress.y):Math.abs(t.clientX-this.navPress.x),i=this.navPress.axis==="y"?Math.abs(t.clientX-this.navPress.x):Math.abs(t.clientY-this.navPress.y);(e>6&&e>=i||t.pointerType==="mouse"&&Math.hypot(e,i)>6)&&this.startNavDrag(t);return}this.onNavDragMove(t)}},this.onNavPointerUp=()=>{window.removeEventListener("pointermove",this.onNavPointerMove),window.removeEventListener("pointerup",this.onNavPointerUp),this.navPress=null,this.navDragKey&&(this.justNavDragged=!0,this.endNavDrag(),setTimeout(()=>{this.justNavDragged=!1},50))},this.onPinHover=t=>{const e=t.detail;if(!e||!(e.name in Ct)){this.pinHover&&(this.pinHover=null);return}const i=this.pinSlot(e.name,e.y);this.pinHover?.key===e.name&&this.pinHover.over===i.over&&this.pinHover.pos===i.pos||(this.pinHover={key:e.name,...i})},this.onPinDrop=t=>{const e=t.detail;if(this.pinHover=null,!e||!(e.name in Ct))return;const{over:i,pos:s}=this.pinSlot(e.name,e.y),n=this.orderedNavKeys.filter(a=>a!==e.name),o=i?n.indexOf(i)+(s==="after"?1:0):n.length;n.splice(o<0?n.length:o,0,e.name),this.saveNavOrder(n),this.placeTool(e.name,"cockpit")}}static loadSidebarWidth(){const t=Number(localStorage.getItem("cockpit.sidebar_width"));return Number.isFinite(t)&&t>0?Math.max(A.SIDEBAR_MIN,Math.min(A.SIDEBAR_MAX,t)):240}static loadNavOrder(){try{const t=JSON.parse(localStorage.getItem("cockpit.nav_order")||"[]");return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}catch{return[]}}get standaloneTool(){return this.toolRoute?.standalone?this.toolRoute.mode:null}static loadOwlPosition(){try{const t=JSON.parse(localStorage.getItem(A.OWL_KEY)??"null");if(t&&[t.x,t.y].every(e=>Number.isFinite(e)&&e>=0&&e<=1))return t}catch{}return null}connectedCallback(){super.connectedCallback();const t=m.getState();this.toolRoute&&t.setRightPaneMode(this.toolRoute.mode),t.loadSettings().then(()=>this.applyTheme()),t.loadThreads(),t.loadTools(),t.loadNotifications(),this.notifTimer=setInterval(()=>void m.getState().loadNotifications(),6e4),this.fetchNavOrder(),fetch("/api/me").then(e=>e.ok?e.json():null).then(e=>{e&&(this.me=e),th(e?.timeZone),jd(e?.aiProviders),e?.env==="dev"&&It(()=>import("./dev-marker-JvOCqt4R.js"),[]).then(i=>i.showDevMarker())}).catch(()=>{}),this.unsubSettings=U(this,m,e=>e.settings),this.unsubRightPaneMode=m.subscribe((e,i)=>{if(e.rightPaneMode!==i.rightPaneMode){if(Je&&i.rightPaneMode==="canvas"&&(document.title=Je.title),this.toolRoute?.mode!==e.rightPaneMode){const s=fs(e.rightPaneMode);(location.hash!==s||qs())&&history.pushState(null,"",Rs(s)),this.toolRoute=_i(s)}this.requestUpdate()}}),this.unsubTools=U(this,m,e=>e.tools),this.unsubNotif=U(this,m,e=>e.notificationsUnread),this.unsubMessages=m.subscribe((e,i)=>{if(e.messages===i.messages)return;const s=e.currentThreadId===i.currentThreadId&&i.messages.length>0&&e.messages.length>i.messages.length,n=window.matchMedia("(min-width: 1024px)").matches?this.chatMinimized:this.mobileTab!=="chat";s&&n&&e.messages.at(-1)?.role==="mentor"&&(this.unreadReply=!0),this.requestUpdate()}),window.addEventListener("settings-close",this.onSettingsClose),window.addEventListener(Ks,this.onPinHover),window.addEventListener(Eo,this.onOpenSettings),window.addEventListener(Co,this.onPinDrop),document.addEventListener("keydown",this.onShellKey),document.addEventListener("mana-reveal-chat",this.onRevealChat),document.addEventListener("pointerdown",this.onAccountOutside),document.addEventListener("scroll",this.closeAccount,!0),window.addEventListener("resize",this.closeAccount),document.addEventListener("scroll",this.hideNavTooltip,!0),window.addEventListener("resize",this.hideNavTooltip),this.chatBox=this.loadBox(),window.addEventListener("resize",this.onWindowResize),document.addEventListener("visibilitychange",this.onVisible),window.addEventListener("focus",this.onVisible),window.addEventListener("hashchange",this.onHashChange),window.addEventListener("popstate",this.onHashChange),document.addEventListener("mana-show-app",this.onShowApp),document.addEventListener("mana-agent-follow",this.onAgentFollow),window.addEventListener("mana-cache-stale",this.onCacheStale)}canOpenPane(t){const e=this.me?.role==="owner";return Kl.has(t)?!1:Qd(t,e)&&(!m.getState().tools.find(i=>i.name===t)?.ownerOnly||e)}disconnectedCallback(){super.disconnectedCallback(),this.themeTimer&&clearTimeout(this.themeTimer),this.unsubSettings?.(),this.unsubRightPaneMode?.(),this.unsubTools?.(),this.unsubNotif?.(),this.unsubMessages?.(),this.notifTimer&&clearInterval(this.notifTimer),cb(),document.removeEventListener("mana-show-app",this.onShowApp),document.removeEventListener("mana-agent-follow",this.onAgentFollow),window.removeEventListener("mana-cache-stale",this.onCacheStale),window.removeEventListener("settings-close",this.onSettingsClose),window.removeEventListener(Ks,this.onPinHover),window.removeEventListener(Eo,this.onOpenSettings),window.removeEventListener(Co,this.onPinDrop),document.removeEventListener("keydown",this.onShellKey),document.removeEventListener("mana-reveal-chat",this.onRevealChat),document.removeEventListener("pointerdown",this.onAccountOutside),document.removeEventListener("scroll",this.closeAccount,!0),window.removeEventListener("resize",this.closeAccount),document.removeEventListener("scroll",this.hideNavTooltip,!0),window.removeEventListener("resize",this.hideNavTooltip),window.removeEventListener("resize",this.onWindowResize),this.hideNavTooltip(),this.closeAccount(),this.dismissSwitcher?.(),document.removeEventListener("visibilitychange",this.onVisible),window.removeEventListener("focus",this.onVisible),window.removeEventListener("hashchange",this.onHashChange),window.removeEventListener("popstate",this.onHashChange),this.boxDrag&&this.onBoxPointerUp(),this.opsEl?.removeEventListener("scroll",this.onOpsScroll)}updated(){this.applyTheme(),this.restoreOpsScroll(),this.menuOpen&&this.paintAccountMenu(),(!this.railCollapsed||!this.navTooltipAnchor?.isConnected)&&this.hideNavTooltip()}get chatMinimized(){return this.chatBox.mode==="min"}loadBox(){let t=null,e="min";try{t=localStorage.getItem(A.BOX_KEY),Number(localStorage.getItem(A.OLD_SPLIT_KEY)??"50")<=0&&(e="min")}catch{}return Sh(t,window.innerHeight,e)}saveBox(){try{localStorage.setItem(A.BOX_KEY,JSON.stringify(this.chatBox))}catch{}}willUpdate(){const t=window.matchMedia("(min-width: 1024px)").matches;this.unreadReply&&(t?!this.chatMinimized:this.mobileTab==="chat")&&(this.unreadReply=!1)}setChatMode(t){t!=="min"&&(this.unreadReply=!1),this.chatBox={...this.chatBox,mode:t},this.saveBox(),t!=="min"&&this.focusComposer()}async focusComposer(){await this.updateComplete,this.querySelector(".mana-chat-card chat-composer textarea, .wa-assistant:not([hidden]) chat-composer textarea")?.focus()}toggleChat(){if(m.getState().settings["cockpit.chat_hidden"]!=="1"){if(this.querySelector("whatsapp-loader")?.assistant){this.revealChat().then(()=>this.focusComposer());return}if(window.innerWidth<1024){this.mobileTab=this.mobileTab==="chat"?"ops":"chat",this.mobileTab==="chat"&&this.focusComposer();return}this.setChatMode(this.chatMinimized?"open":"min")}}ensureOpsListener(){const t=this.querySelector("#ops-scroll");return t===this.opsEl?!1:(this.opsEl?.removeEventListener("scroll",this.onOpsScroll),this.opsEl=t,this.opsEl?.addEventListener("scroll",this.onOpsScroll,{passive:!0}),!0)}restoreOpsScroll(){const t=this.ensureOpsListener(),e=m.getState().rightPaneMode;if(e===this.renderedOpsMode&&!t)return;this.renderedOpsMode=e;const i=this.opsEl;if(!i)return;const s=this.opsScroll[e]??0;i.scrollTop=s,requestAnimationFrame(()=>{this.opsEl===i&&(i.scrollTop=s)})}applyTheme(){const t=(()=>{try{return localStorage.getItem("cockpit.theme")}catch{return null}})(),e=m.getState().settings[ve]??t??Eh(),i=e==="dark"?"dark":e==="light"?"light":"auto",s=Nh(i),n=s?"dark":"light";i!==this.themeMode&&(this.themeMode=i),n!==this.theme&&(this.theme=n),document.documentElement.dataset.theme=n;try{localStorage.setItem(ve,i),localStorage.setItem(Th,s?"1":"0")}catch{}if(this.themeTimer&&(clearTimeout(this.themeTimer),this.themeTimer=null),i==="auto"){const o=Bh(),a=o?Math.min(Math.max(o.getTime()-Date.now()+1e3,1e3),360*60*1e3):3600*1e3;this.themeTimer=setTimeout(()=>this.applyTheme(),a)}}openSettings(t=!1){this.closeAccount(),this.dismissSwitcher?.(),this.mobileTab="ops";const e=m.getState().rightPaneMode;if(e==="settings")return;const i=t?"#/tools/settings":fs("settings");history.pushState({settingsFrom:e},"",Rs(i)),this.toolRoute=_i(i),m.getState().setRightPaneMode("settings")}onVoiceClick(){document.dispatchEvent(new CustomEvent("voice-toggle",{bubbles:!0,composed:!0}))}onChatDragOver(t){!t.dataTransfer||!Array.from(t.dataTransfer.items).some(i=>i.kind==="file")||(t.preventDefault(),t.dataTransfer.dropEffect="copy")}onChatDrop(t){const e=Array.from(t.dataTransfer?.files??[]).filter(i=>i.type.startsWith("image/")||i.type==="application/pdf"||/\.(xlsx|xls|csv|pdf|png|jpe?g|gif|webp|heic)$/i.test(i.name));e.length&&(t.preventDefault(),document.dispatchEvent(new CustomEvent("chat-attach",{detail:{files:e},bubbles:!0,composed:!0})))}setThemeMode(t){try{localStorage.setItem(ve,t)}catch{}m.getState().setSetting(ve,t),this.themeMode=t,this.applyTheme()}renderRightPaneContent(t,e=!1){switch(t){case"goals":return r`
          <div class="w-full flex flex-col flex-1">
            <div class="goals-workspace mana-card overflow-clip flex-1 flex flex-col">
              <goals-metrics></goals-metrics>
              <planner-tabs .showMeetings=${this.me?.role==="owner"}></planner-tabs>
            </div>
          </div>
        `;case"canvas":return r`<companion-workspace class="flex flex-col flex-1 min-h-0"></companion-workspace>`;case"grocery":return r`<grocery-section class="flex flex-col flex-1 min-h-0"></grocery-section>`;case"office":return r`<office-section class="flex flex-col flex-1 min-h-0"></office-section>`;case"inbox":return r`<office-section class="flex flex-col flex-1 min-h-0"></office-section>`;case"finance":case"circle":{const i=Je?.screen(t);if(i)return i}return t==="finance"?r`<finance-section class="flex flex-col flex-1 min-h-0"></finance-section>`:r`<circle-section class="flex flex-col flex-1 min-h-0"></circle-section>`;case"been-to":return r`<been-to-loader class="flex flex-col flex-1 min-h-0"></been-to-loader>`;case"books":return r`<books-loader class="flex flex-col flex-1 min-h-0"></books-loader>`;case"lapbook":return r`<lapbook-loader class="flex flex-col flex-1 min-h-0"></lapbook-loader>`;case"quran":return r`<quran-loader class="flex flex-col flex-1 min-h-0"></quran-loader>`;case"learn":return r`<learn-section class="flex flex-col flex-1 min-h-0"></learn-section>`;case"members":return r`<members-section class="flex flex-col flex-1 min-h-0"></members-section>`;case"publisher":return r`<publisher-section class="flex flex-col flex-1 min-h-0"
></publisher-section>`;case"whatsapp":return r`<whatsapp-loader class="flex flex-col flex-1 min-h-0" .assistant=${e}></whatsapp-loader>`;case"tools":return r`<tools-launcher class="flex flex-col flex-1 min-h-0"></tools-launcher>`;case"notify":return r`<notifications-section class="flex flex-col flex-1 min-h-0"></notifications-section>`;case"settings":return r`<settings-page class="flex flex-col flex-1 min-h-0"></settings-page>`}return te(t)?.render()??d}async revealChat(){const t=this.querySelector("whatsapp-loader");if(t?.assistant){this.mobileTab="ops",this.unreadReply=!1,await t.openAssistant();return}this.mobileTab="chat",await this.updateComplete,this.chatMinimized&&this.setChatMode("open"),await this.updateComplete}onNavContextMenu(t,e){const i=m.getState().tools.find(s=>s.name===e);!i||e==="tools"||(t.preventDefault(),oc({label:i.label||i.name,pinned:!0,anchor:t.currentTarget,position:{x:t.clientX,y:t.clientY},onToggle:()=>m.getState().setToolPlacement(i.name,"standalone"),onClose:()=>{}}))}toggleAccount(t,e){if(this.menuOpen){this.closeAccount();return}this.accountAnchor=t.currentTarget,this.accountUp=e,this.menuOpen=!0,this.paintAccountMenu(),this.accountPortal?.querySelector("button")?.focus()}paintAccountMenu(){if(!this.accountAnchor)return;this.accountPortal||(this.accountPortal=document.createElement("div"),this.accountPortal.className="mana-account-menu",document.body.appendChild(this.accountPortal));const t=this.accountAnchor.getBoundingClientRect(),e=Math.min(224,window.innerWidth-16);at(r`
      <button type="button" role="menuitem" class="mana-account-settings" @click=${()=>this.openSettings()}>
        <sc-icon name="lucide-settings"></sc-icon>Settings
      </button>
      <div class="mana-appearance-label">Appearance</div>
      ${this.renderAppearance()}`,this.accountPortal),this.accountPortal.setAttribute("role","menu"),this.accountPortal.setAttribute("aria-label","Account");const i=this.accountPortal.getBoundingClientRect().height;this.accountPortal.style.width=`${e}px`,this.accountPortal.style.left=`${Math.max(8,Math.min(t.left,window.innerWidth-e-8))}px`,this.accountPortal.style.top=`${Math.max(8,Math.min(this.accountUp?t.top-i-8:t.bottom+8,window.innerHeight-i-8))}px`}renderAppearance(t=""){return r`<div class="mana-appearance ${t}" role="radiogroup" aria-label="Appearance">
      ${Hi.map(([e,i,s])=>r`
        <button type="button" role="radio" aria-checked=${this.themeMode===e} aria-label=${s}
          @click=${()=>this.setThemeMode(e)}>
          <sc-icon name="lucide-${i}"></sc-icon><span>${s}</span>
        </button>`)}
    </div>`}renderAccount(t=!1,e=!1){{if(e)return this.renderAppearance("is-sidebar");const i=Hi.findIndex(([a])=>a===this.themeMode),[,s,n]=Hi[i],o=Hi[(i+1)%Hi.length];return r`<button type="button" class="mana-appearance-cycle" aria-label=${`Appearance: ${n}. Switch to ${o[2]}`} title=${`Appearance: ${n}`}
        @click=${()=>this.setThemeMode(o[0])}><sc-icon name="lucide-${s}"></sc-icon></button>`}}renderRail(t,e){const i=this.railCollapsed&&!this.drawerOpen,s=m.getState().notificationsUnread,n=this.navLive,o=n?[...t].sort((c,u)=>n.order.indexOf(c.key)-n.order.indexOf(u.key)):t,a=m.getState().tools.filter(c=>c.type==="link"&&c.placement==="cockpit"),l=n?t.find(c=>c.key===n.key):void 0;return r`
      ${this.drawerOpen?r`<div class="mana-drawer-backdrop" aria-hidden="true" @click=${()=>{this.drawerOpen=!1}}></div>`:d}
      <aside class="mana-sidebar ${i?"is-collapsed":""} ${this.drawerOpen?"is-drawer-open":""}" aria-label="Mana sidebar"
        style=${i?d:`width:${this.sidebarWidth}px`}
        @pointerover=${this.showNavTooltip} @pointerout=${this.leaveNavTooltip}
        @focusin=${this.showNavTooltip} @focusout=${this.leaveNavTooltip}
        @pointerdown=${this.hideNavTooltip} @click=${this.hideNavTooltip}>
        <div class="mana-sidebar-header">
          ${i?d:r`<button type="button" class="mana-sidebar-toggle mana-sidebar-search" aria-label="Search chats" title="Search chats (⌘K)" @click=${()=>{this.drawerOpen=!1,this.searchOpen=!0}}>
              <sc-icon name="lucide-search"></sc-icon>
            </button>
            <span class="flex-1"></span>`}
          ${this.drawerOpen?r`<button type="button" class="mana-sidebar-toggle" aria-label="Close menu" @click=${()=>{this.drawerOpen=!1}}>
                <sc-icon name="lucide-x"></sc-icon>
              </button>`:r`<button type="button" class="mana-sidebar-toggle mana-sidebar-collapse" aria-label=${i?"Expand sidebar":"Collapse sidebar"} aria-expanded=${!i} @click=${this.toggleRail}>
                <sc-icon name=${i?"lucide-chevron-right":"lucide-chevron-left"}></sc-icon>
              </button>`}
        </div>
        <div class="mana-sidebar-scroll">
        <nav class="mana-sidebar-nav ${this.pinHover?"is-pin-target":""}" aria-label="Tools">
          ${o.map((c,u)=>{const p=e===c.key,g=Ct[c.key];return r`
              ${c.key==="tools"&&a.length?r`<div class="mana-sidebar-rule" aria-hidden="true"></div>
                ${a.map(f=>r`<a class="mana-sidebar-item" href=${f.target} target="_blank" rel="noopener" aria-label=${f.label}>
                  ${ee(f.name)?r`<img class="mana-sidebar-art" src=${ee(f.name)} alt="" draggable="false" />`:r`<sc-icon name="lucide-${f.icon}"></sc-icon>`}
                  ${i?d:r`<span class="mana-sidebar-label">${f.label}</span>`}
                </a>`)}`:d}
              ${u>0&&g!==Ct[o[u-1].key]?r`<div class="mana-sidebar-rule" aria-hidden="true"></div>`:d}
              <button type="button" data-nav-item=${c.key} class="mana-sidebar-item ${p?"is-active":""} ${this.navLive?.key===c.key?"is-gap":""} ${this.navDragKey===c.key?"opacity-40":""} ${this.navDropClass(c.key)}"
                style="--nav-hue:${Wl[c.key]};touch-action:pan-y;" aria-label=${c.label} aria-current=${p?"page":d}
                @pointerdown=${f=>this.onNavPointerDown(f,c.key,"y")}
                @click=${()=>this.onNavClick(c.key)}
                @contextmenu=${f=>this.onNavContextMenu(f,c.key)}>
                ${ee(c.key)?r`<img class="mana-sidebar-art" src=${ee(c.key)} alt="" draggable="false" />`:r`<sc-icon name="lucide-${c.icon}"></sc-icon>`}
                ${i?d:r`<span class="mana-sidebar-label">${c.label}</span>`}
                ${c.key==="notify"&&s>0?r`<span class="mana-sidebar-dot" role="status" aria-label=${`${s} unread notifications`}></span>`:d}
              </button>`})}
        </nav>
        ${l?r`<div class="mana-sidebar-lifted ${i?"is-collapsed":""}" aria-hidden="true"
          style=${`left:${this.navLive.x}px;top:${this.navLive.y}px;width:${this.navLive.w}px;height:${this.navLive.h}px;--nav-hue:${Wl[l.key]}`}>
          <span class="mana-sidebar-item is-active">${ee(l.key)?r`<img class="mana-sidebar-art" src=${ee(l.key)} alt="" />`:r`<sc-icon name="lucide-${l.icon}"></sc-icon>`}
          ${i?d:r`<span class="mana-sidebar-label">${l.label}</span>`}</span></div>`:d}
        ${i?d:r`<sidebar-threads class=${m.getState().settings["cockpit.chat_hidden"]==="1"?"":"mana-rail-chats"}></sidebar-threads>`}
        </div>
        <quran-now-playing ?compact=${i}></quran-now-playing>
        <div class="mana-sidebar-account">${this.renderAccount(!0,!i)}</div>
        ${i?d:r`<div class="mana-sidebar-resize" role="separator" aria-orientation="vertical"
          aria-label="Resize sidebar" title="Drag to resize" @pointerdown=${this.onSidebarResizeDown}></div>`}
      </aside>`}setRightPaneMode(t){const e=fs(t);(location.hash!==e||qs())&&history.pushState(null,"",Rs(e)),this.toolRoute=_i(e),m.getState().setRightPaneMode(t)}renderBreadcrumb(t,e){const i=t==="settings"?"Settings":Ns.find(s=>s.key===t)?.label||"Projects";return r`<nav aria-label="Breadcrumb" class="min-w-0">
      <ol class="flex items-center gap-2 min-w-0 text-sm sm:text-base">
        ${e?r`<li class="shrink-0"><a href="#/tools" class="text-muted hover:text-ink rounded focus-visible:outline-accent">Tools</a></li>
          <li aria-hidden="true" class="shrink-0 text-muted"><sc-icon name="lucide-chevron-right" class="w-3.5 h-3.5"></sc-icon></li>`:d}
        <li class="min-w-0 truncate font-medium text-ink" aria-current="page">${i}</li>
      </ol>
    </nav>`}renderTabBar(t,e,i){const s=this.unreadReply,n=!t&&i==="about",o=!t&&!n;return r`<nav class="mana-tabbar" aria-label="Main">
      ${te("about")?r`<a href=${fs("about")} class="mana-tab ${n?"is-active":""}" aria-current=${n?"page":d}
        @click=${()=>{this.mobileTab="ops"}}>
        <img src=${ee("about")} alt="" /><span>${te("about").label}</span>
      </a>`:d}
      <a href="#/tools" class="mana-tab ${o?"is-active":""}" aria-current=${o?"page":d}
        @click=${()=>{this.mobileTab="ops"}}>
        <sc-icon name="lucide-layout-grid"></sc-icon><span>Tools</span>
      </a>
      ${e?d:r`<button type="button" class="mana-tab ${t?"is-active":""}" aria-pressed=${t?"true":"false"}
        @click=${()=>{t?this.mobileTab="ops":this.querySelector("whatsapp-loader")?.assistant?this.revealChat().then(()=>this.focusComposer()):(this.mobileTab="chat",this.unreadReply=!1,this.focusComposer())}}>
        <img src=${"/office-avatars/mana-owl.webp"} alt="" />${s&&!t?r`<i class="mana-tab-dot" aria-label="New reply"></i>`:d}<span>Chat</span>
      </button>`}
    </nav>`}renderMobileNavigation(t,e){const i=t==="tools"&&!e,s=e?"Chat":t==="settings"?"Settings":Ns.find(n=>n.key===t)?.label||"Tools";return r`<nav aria-label="App navigation" class="flex items-center min-w-0 text-sm">
      ${i?r`<span class="font-medium px-2">Tools</span>`:r`
        <button type="button" aria-label=${`Switch app, current: ${s}`} aria-haspopup="menu" aria-expanded=${this.toolSwitcherOpen}
          class="min-h-11 flex items-center gap-1 min-w-0 px-2 rounded-lg font-medium hover:bg-hover focus-visible:outline-accent" @click=${this.showToolSwitcher}>
          <span class="truncate">${s}</span><sc-icon name="lucide-chevron-down" class="w-3 h-3 shrink-0 text-muted"></sc-icon>
        </button>`}
    </nav>`}orderModes(t){const e=new Map(this.navOrder.map((s,n)=>[s,n])),i=["personal","studio","workspace"];return[...t].sort((s,n)=>{const o=i.indexOf(Ct[s.key]??"")-i.indexOf(Ct[n.key]??"");if(o)return o;const a=e.get(s.key),l=e.get(n.key);return a!==void 0&&l!==void 0?a-l:a!==void 0?-1:l!==void 0?1:0})}startNavDrag(t){const e=this.navPress;window.removeEventListener("pointermove",this.onNavPointerMove),window.removeEventListener("pointerup",this.onNavPointerUp),this.navPress=null;const i=this.renderRoot.querySelector(`[data-nav-item="${e.key}"]`);if(!i)return;const s=()=>[...this.renderRoot.querySelectorAll("[data-nav-item]")];this.navStopDrag=sc({start:e.start,key:e.key,order:[...this.orderedNavKeys],itemEl:i,items:s,keyOf:n=>n.dataset.navItem,canSwap:(n,o)=>Ct[n]===Ct[o],elsewhere:this.canUnpin(e.key)?(n,o)=>{const a=ah(n,o);return Za(a),a}:void 0,onDropElsewhere:()=>void this.placeTool(e.key,"standalone"),onChange:n=>{const o=n?.order.join()!==this.navLive?.order.join()?nc(s(),a=>a.dataset.navItem):null;this.navLive=n,n||(Za(!1),this.navStopDrag=void 0,this.justNavDragged=!0,setTimeout(()=>{this.justNavDragged=!1},50)),o&&this.updateComplete.then(()=>o(s()))},onDrop:n=>this.saveNavOrder(n)}),window.dispatchEvent(new PointerEvent("pointermove",t))}onNavDragMove(t){const e=this.renderRoot.querySelectorAll("[data-nav-item]");for(const i of e){const s=i.getBoundingClientRect();if(s.width===0&&s.height===0||!(this.navDragAxis==="y"?t.clientY>=s.top&&t.clientY<=s.bottom:t.clientX>=s.left&&t.clientX<=s.right))continue;const o=i.dataset.navItem;if(Ct[o]!==Ct[this.navDragKey])continue;const a=this.navDragAxis==="y"?t.clientY<s.top+s.height/2?"before":"after":t.clientX<s.left+s.width/2?"before":"after";(this.navDragOverKey!==o||this.navDragPos!==a)&&(this.navDragOverKey=o,this.navDragPos=a,this.requestUpdate());return}}endNavDrag(){const t=this.navDragKey,e=this.navDragOverKey,i=this.navDragPos;if(this.navDragKey=null,this.navDragOverKey=null,this.navDragPos=null,this.requestUpdate(),!t||!e||t===e||Ct[t]!==Ct[e])return;const s=[...this.orderedNavKeys],n=s.indexOf(t);if(n<0)return;s.splice(n,1);let o=s.indexOf(e);o<0||(i==="after"&&(o+=1),s.splice(o,0,t),this.saveNavOrder(s))}saveNavOrder(t){this.navOrder=t,localStorage.setItem("cockpit.nav_order",JSON.stringify(t)),fetch("/api/nav-order",{method:"PUT",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:t})}).catch(()=>{})}async fetchNavOrder(){try{const t=await fetch("/api/nav-order",{credentials:"include"});if(!t.ok)return;const e=await t.json();Array.isArray(e.order)&&e.order.length&&(this.navOrder=e.order,localStorage.setItem("cockpit.nav_order",JSON.stringify(e.order)))}catch{}}onNavClick(t){this.justNavDragged||(this.setRightPaneMode(t),this.drawerOpen=!1,this.mobileTab="ops")}canUnpin(t){return t!=="tools"&&m.getState().tools.some(e=>e.name===t)}async placeTool(t,e){if(m.getState().tools.find(i=>i.name===t)?.placement!==e)try{await m.getState().setToolPlacement(t,e)}catch{}}pinSlot(t,e){const i=[...this.renderRoot.querySelectorAll("[data-nav-item]")].filter(o=>o.dataset.navItem!==t&&Ct[o.dataset.navItem]===Ct[t]),s=i.find(o=>{const a=o.getBoundingClientRect();return e<a.top+a.height/2});return s?{over:s.dataset.navItem,pos:"before"}:{over:i.at(-1)?.dataset.navItem??null,pos:"after"}}navDropClass(t){return this.pinHover?.over===t?this.pinHover.pos==="before"?"border-t-2 border-t-accent":"border-b-2 border-b-accent":this.navDragOverKey!==t?"":this.navDragAxis==="y"?this.navDragPos==="before"?"border-t-2 border-t-accent":"border-b-2 border-b-accent":this.navDragPos==="before"?"border-l-2 border-l-accent":"border-r-2 border-r-accent"}onNotifNavigate(t){const e=t.detail,i={"goals-advisor":"goals","grocery-keeper":"grocery","office-keeper":"office","finance-keeper":"finance","circle-keeper":"circle","learn-coach":"learn",publisher:"publisher",mana:"canvas"},s=e?.mode,n=s??(e?.persona?i[e.persona]:void 0);n&&(!(n==="office"||n==="inbox"||n==="members"||n==="publisher"||n==="whatsapp")||this.me?.role==="owner")&&n!==m.getState().rightPaneMode&&this.setRightPaneMode(n),this.mobileTab=s?"ops":"chat"}render(){const t=m.getState().settings["cockpit.chat_hidden"]==="1",e=ye(this.chatBox,window.innerWidth,window.innerHeight),i=Gi(m.getState().settings?.[Mo]??Do),s=this.me?.role==="owner",n=m.getState().tools,o=M=>n.find(J=>J.name===M)?.placement==="standalone",a=this.orderModes(Ns.filter(M=>(!M.ownerOnly||s)&&!o(M.key)&&!Kl.has(M.key)));this.orderedNavKeys=a.map(M=>M.key);const l=m.getState().rightPaneMode,c=this.toolRoute?.mode??l,u=this.canOpenPane(c),p=u?c:"tools",g=p==="whatsapp"&&s&&!t&&!1,f=!t&&!g&&this.mobileTab==="chat";p!==this.openedPane&&(this.openedPane=p,this.cacheOpenId=Ga());const b=u&&this.toolRoute?.standalone?p:null,y=p!=="tools"&&!!(this.toolRoute?.fromTools||o(p)),x=["been-to","quran","books","lapbook","grocery","finance","office","circle","learn","members","publisher","whatsapp","canvas","notify","tools","settings"].includes(p)||!!te(p),S=["canvas","notify","tools","grocery","circle","been-to","quran","books","lapbook","office","settings","learn"].includes(p)||!!te(p),F=S||p==="publisher"||p==="goals"||p==="whatsapp",z=S||p==="publisher"||p==="whatsapp",K=!t&&!g&&this.chatMinimized,ct=K&&p==="whatsapp"&&!this.owlPosition,$=p==="canvas"||p==="goals"||p==="office"||p==="grocery"||p==="notify"||p==="been-to"||p==="quran"||p==="books"||p==="tools"||p==="settings"||p==="learn"||!!te(p)&&!te(p).fullWidth;return r`
      <div class="mana-shell h-[100dvh] overflow-hidden flex flex-col bg-bg text-ink font-sans" @notif-navigate=${this.onNotifNavigate}
        @thread-open=${this.onThreadOpen} @search-close=${()=>{this.searchOpen=!1}}
        @wa-assistant-history=${()=>{this.searchOpen=!0}}>
        ${this.searchOpen?r`<thread-search .tools=${Ns}></thread-search>`:d}
        <div class="flex-1 flex flex-row min-h-0">
        ${b?d:this.renderRail(a,y?"tools":p)}
        <div class="flex-1 flex flex-col min-w-0 min-h-0">
        <header
          class="flex items-center gap-2 lg:gap-0 min-h-12 shrink-0 px-3 sm:px-4 lg:px-0 py-2 lg:py-0 ${F?"lg:hidden":""} ${b?"":"max-lg:hidden"}"
        >
          <!-- Desktop: the tool's breadcrumb spans the row; the chat floats in its own box. -->
          <div class="hidden lg:flex flex-1 min-w-0 self-stretch">
            <div class="min-w-0 flex items-center ${p==="publisher"?"px-0":"px-4"} flex-1" style=${x&&p!=="publisher"?"background:var(--main-card);":""}>
              ${p==="publisher"?r`<div class="w-full max-w-[80rem] mx-auto px-3">${this.renderBreadcrumb(p,y)}</div>`:this.renderBreadcrumb(p,y)}
            </div>
          </div>
          <div class="lg:hidden min-w-0">${this.renderMobileNavigation(p,!1)}</div>
          <!-- Spacer pushes Chat/Back and the account to the right edge (phones; on desktop the split title row fills). -->
          <div class="flex-1 lg:hidden"></div>
          <div class="${b?"flex":"hidden"} items-center gap-2 shrink-0">
            ${this.renderAccount()}
          </div>
        </header>

        <main
          class="mana-main-plane relative flex-1 min-h-0 min-w-0 flex flex-col lg:flex-row gap-3 lg:gap-0 overflow-hidden ${ct?"has-sidebar-owl":""}"
        >
          ${t||g?d:r`
          <section
            class="${f?"flex is-sheet":"hidden"} ${this.chatMinimized?"lg:hidden":"lg:flex"} ${this.chatBox.mode==="max"?"is-max":"is-float"} ${this.chatBox.mode==="open"&&e.bottom===0?"is-docked":""} mana-chat-card max-lg:flex-1 flex-col min-h-0 overflow-hidden"
            style=${`--cb-right: ${e.right}px; --cb-bottom: ${e.bottom}px; --cb-w: ${e.w}px; --cb-h: ${e.h}px;`}
            aria-label="Chat with Mana"
            @dragover=${this.onChatDragOver}
            @drop=${this.onChatDrop}
          >
            <div class="mana-chat-surface mana-card flex flex-1 flex-col min-h-0 overflow-hidden px-3 sm:px-4 pb-3 sm:pb-4 lg:p-0">
              <!-- Phone sheet header: the chat's name and a close button. -->
              <div class="mana-chat-sheetbar lg:hidden">
                <chat-title-bar class="min-w-0 flex flex-1" box></chat-title-bar>
                <button type="button" class="mana-chat-winbtn" aria-label="Close chat" @click=${()=>{this.mobileTab="ops"}}>
                  <sc-icon name="lucide-x"></sc-icon>
                </button>
              </div>
              <!-- Desktop title bar: drag to move (floating), double-click to maximize or restore. -->
              <div class="mana-chat-windowbar hidden lg:flex shrink-0 items-center gap-0.5"
                @pointerdown=${M=>this.onBoxPointerDown(M,null)}
                @dblclick=${M=>{M.composedPath().some(J=>J instanceof Element&&J.matches("button, a, input, textarea, [role=button], [contenteditable]"))||this.setChatMode(this.chatBox.mode==="max"?"open":"max")}}>
                <chat-title-bar class="min-w-0 flex flex-1" box></chat-title-bar>
                <button type="button" class="mana-chat-winbtn" aria-label=${this.chatBox.mode==="max"?"Restore chat window":"Maximize chat"}
                  title=${this.chatBox.mode==="max"?"Restore":"Maximize"}
                  @click=${()=>this.setChatMode(this.chatBox.mode==="max"?"open":"max")}>
                  <sc-icon name=${this.chatBox.mode==="max"?"lucide-minimize":"lucide-maximize"}></sc-icon>
                </button>
                <button type="button" class="mana-chat-winbtn" aria-label="Minimize chat" title=${`Minimize (${i})`}
                  @click=${()=>this.setChatMode("min")}>
                  <sc-icon name="lucide-minus"></sc-icon>
                </button>
              </div>
              <div class="flex flex-1 min-h-0">
                ${e.list?r`<aside class="mana-chat-list hidden lg:flex" aria-label="Chats">
                  <div class="mana-chat-list-search">
                    <label>
                      <sc-icon name="lucide-search"></sc-icon>
                      <input type="text" placeholder="Search chats" aria-label="Search chats" .value=${this.chatQuery}
                        @input=${M=>{this.chatQuery=M.target.value}}
                        @keydown=${M=>{M.key==="Escape"&&this.chatQuery&&(M.stopPropagation(),this.chatQuery="")}} />
                    </label>
                    <button type="button" class="mana-chat-winbtn" aria-label="Hide chats" title="Hide chats" @click=${this.toggleChatList}>
                      <sc-icon name="lucide-x"></sc-icon>
                    </button>
                  </div>
                  <sidebar-threads class="mana-chat-list-body" .query=${this.chatQuery}></sidebar-threads>
                </aside>`:d}
                <div class="relative flex flex-1 min-w-0 min-h-0 flex-col">
                  <!-- Bottom left, on the model row's line: the chat list, and reset once the box was moved or resized. -->
                  <div class="mana-chat-foot hidden lg:flex">
                    <button type="button" class="mana-chat-footbtn" aria-label=${e.list?"Hide chats":"Show chats"} aria-pressed=${e.list?"true":"false"}
                      title=${e.list?"Hide chats":"All chats"} @click=${this.toggleChatList}>
                      <sc-icon name="lucide-panel-left"></sc-icon>
                    </button>
                    ${this.chatBox.mode==="open"&&kh(this.chatBox,window.innerWidth,window.innerHeight)?r`<button type="button" class="mana-chat-footbtn" aria-label="Reset the chat's position" title="Reset position"
                          @click=${()=>{this.chatBox=hc(this.chatBox,window.innerWidth,window.innerHeight),this.saveBox()}}>
                          <sc-icon name="lucide-undo-2"></sc-icon>
                        </button>`:d}
                  </div>
                  <chat-pane class="flex-1 min-h-0 my-3 lg:my-0 lg:px-3"></chat-pane>
                  <chat-composer class="shrink-0 lg:px-3 lg:pb-2.5 lg:pt-2"></chat-composer>
                </div>
              </div>
            </div>
            ${this.chatBox.mode==="open"?["n","s","e","w","ne","nw","se","sw"].map(M=>r`<div class="mana-chat-rz is-${M}" aria-hidden="true"
                  @pointerdown=${J=>this.onBoxPointerDown(J,M)}></div>`):d}
          </section>`}

          <section
            id="ops-scroll"
            class="flex flex-col min-h-0 ${x?"overflow-hidden":"overflow-y-auto px-3 py-4 sm:p-5 lg:pl-6 is-page"} ${S?"mana-contained-host":""} ${p==="goals"?"is-goals":""} mana-main-card flex-1"
            style=${`scrollbar-gutter: ${x?"auto":"stable"};`}
          >
            <div
              class="w-full ${$?"max-w-[80rem] mx-auto":z?"":"max-w-5xl mx-auto"} ${S?"mana-contained-surface":""} ${x?"flex flex-col flex-1 min-h-0":p==="goals"?"flex flex-col flex-1":"space-y-6"}"
            >
              ${ca(this.paneEpoch,this.renderRightPaneContent(p,g))}
            </div>
          </section>
          ${K?r`<button type="button" class="mana-chat-head hidden lg:grid ${this.owlPosition?"is-positioned":""}"
            style=${this.owlPosition?`--owl-x:${this.owlPosition.x};--owl-y:${this.owlPosition.y}`:""}
            aria-label=${`Chat with Mana (${i})`} title="Drag to move"
            @pointerdown=${this.onOwlPointerDown} @pointermove=${this.onOwlPointerMove}
            @pointerup=${this.onOwlPointerEnd} @pointercancel=${this.onOwlPointerEnd} @lostpointercapture=${this.onOwlPointerEnd}
            @click=${M=>{(!this.owlDragged||M.detail===0)&&this.setChatMode("open")}}>
            <img draggable="false" src=${"/office-avatars/mana-owl.webp"} alt="" />
            ${this.unreadReply?r`<i class="mana-chat-head-dot" aria-label="New reply"></i>`:d}
          </button>`:d}
        </main>
        ${f?r`<div class="mana-chat-backdrop lg:hidden" aria-hidden="true" @click=${()=>{this.mobileTab="ops"}}></div>`:d}

        <voice-controller></voice-controller>
        ${s?r`<mana-companion .owner=${!0} avatar=${"/office-avatars/mana.svg"}
          style=${te(p)?.hideCompanion?"display: none":""}></mana-companion>`:d}
        ${b?d:r`<quran-now-playing class="is-phone"></quran-now-playing>${this.renderTabBar(f,t,p)}`}
        </div>
        </div>
      </div>
    `}};A.SIDEBAR_MIN=184;A.SIDEBAR_MAX=420;A.BOX_KEY="mana.demo.chat_window";A.OWL_KEY=`${A.BOX_KEY}.owl`;A.OLD_SPLIT_KEY="mana.demo.split_pct_global";X([h()],A.prototype,"theme",2);X([h()],A.prototype,"themeMode",2);X([h()],A.prototype,"menuOpen",2);X([h()],A.prototype,"toolSwitcherOpen",2);X([h()],A.prototype,"railCollapsed",2);X([h()],A.prototype,"searchOpen",2);X([h()],A.prototype,"drawerOpen",2);X([h()],A.prototype,"sidebarWidth",2);X([h()],A.prototype,"mobileTab",2);X([h()],A.prototype,"navOrder",2);X([h()],A.prototype,"navDragKey",2);X([h()],A.prototype,"navDragOverKey",2);X([h()],A.prototype,"navLive",2);X([h()],A.prototype,"pinHover",2);X([h()],A.prototype,"me",2);X([h()],A.prototype,"toolRoute",2);X([h()],A.prototype,"owlPosition",2);X([h()],A.prototype,"chatBox",2);X([h()],A.prototype,"chatQuery",2);X([h()],A.prototype,"paneEpoch",2);A=X([T("mana-app")],A);const py=Object.freeze(Object.defineProperty({__proto__:null,get ManaApp(){return A}},Symbol.toStringTag,{value:"Module"}));export{Xd as P,Lc as R,dy as a,$i as c,hy as e,ca as i,ly as l,py as m,Ms as n,mb as o,cy as r,cc as s,uy as u};
