const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/tables-D2emgc0r.js","assets/db-DHWx8Fue.js","assets/mana-chat-C8-5_rs6.js","assets/about-content-D2VVeb6z.js","assets/profile-DMe2zCuK.js","assets/been-to-DmWg_Sq7.js","assets/weekly-progress-9yFSwAQi.js","assets/index-DupEOk02.js","assets/index-gfHonKRD.css","assets/mana-store-B9D8LyVF.js","assets/models-BdmqjoDK.js","assets/visitor-chat-api-D9DO59mt.js","assets/public-api-xvzyyj1z.js","assets/notes-media-DVJdL_lT.js","assets/been-to-section-Cdl_HU38.js","assets/been-to-countries-DBhfeZXM.js","assets/been-to-section-Demh_FsV.css","assets/about-section-Dr0DVL9V.js","assets/visitor-chat-box-PW7VRDUA.js","assets/visitor-chat-box-5wfYNAg5.css","assets/about-section-DumnkzSh.css","assets/quran-section-DHpvO1JT.js","assets/types-CwlR-D2O.js","assets/bookmark-history-ykfiTjxh.js","assets/quran-section-B60sVVdY.css","assets/books-section-C-6jgEkF.js","assets/books-section-BJkNZzNu.css","assets/lapbook-section-CfYlHFao.js","assets/lapbook-section-7RvfxNwQ.css","assets/whatsapp-section-CLvxKMho.js","assets/whatsapp-model-DWHUtp0F.js","assets/live-Bgu7iNZm.js","assets/whatsapp-section-B_EH3gCi.css","assets/newsroom-section-CcapU98g.js","assets/layout-XcdpMdPE.js","assets/demo-example-gate-C3f9Icne.js","assets/seed-CjdTNbyY.js","assets/office-projects-Be-wPEtD.js"])))=>i.map(i=>d[i]);
import{n as v,j as $h,e as Un,i as qn,A as d,a as Bt,t as La,E as Ra,D as ut,b as a,d as $,o as X,_ as tt,c as qt,f as ci,L as di,w as Ue,r as kh,p as Sr}from"./index-DupEOk02.js";import{m,b as Gt,P as Rc,a as Na,p as We,d as Hn,c as Yt,g as Fa}from"./mana-store-B9D8LyVF.js";import{h as an,g as Tr,f as Sh,C as Nc,b as Th,a as Ch,e as Eh,c as Dh,n as Ph,k as Os}from"./models-BdmqjoDK.js";import{a as pn,m as Ah}from"./weekly-progress-9yFSwAQi.js";/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function h(t){return v({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Mh=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function V(t,e){return(i,s,n)=>{const o=r=>r.renderRoot?.querySelector(t)??null;return Mh(i,s,{get(){return o(this)}})}}const _h="mana",Bi="kv";let Cr=null;function Fc(){return Cr??=new Promise((t,e)=>{const i=indexedDB.open(_h,1);i.onupgradeneeded=()=>{i.result.objectStoreNames.contains(Bi)||i.result.createObjectStore(Bi)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error),i.onblocked=()=>e(new Error("indexedDB blocked"))}),Cr}function Ih(t){return new Promise((e,i)=>{t.oncomplete=()=>e(),t.onerror=()=>i(t.error),t.onabort=()=>i(t.error)})}async function Oh(t){const i=(await Fc()).transaction(Bi,"readonly"),s=IDBKeyRange.bound(t,`${t}￿`),n=new Map;return await new Promise((o,r)=>{const l=i.objectStore(Bi).openCursor(s);l.onsuccess=()=>{const c=l.result;if(!c)return o();typeof c.value=="string"&&n.set(String(c.key),c.value),c.continue()},l.onerror=()=>r(l.error)}),n}const rn=new Map;let Bc=null;function ta(t,e){rn.set(t,e),Bc??=setTimeout(()=>void Lh(),50)}async function Lh(){if(Bc=null,!rn.size)return;const t=[...rn];rn.clear();try{const i=(await Fc()).transaction(Bi,"readwrite"),s=i.objectStore(Bi);for(const[n,o]of t)o==null?s.delete(n):s.put(o,n);await Ih(i)}catch{}}class Rh{constructor(e){this.map=e}get length(){return this.map.size}key(e){let i=0;for(const s of this.map.keys())if(i++===e)return s;return null}getItem(e){return this.map.get(e)??null}setItem(e,i){this.map.set(e,i),ta(e,i)}removeItem(e){this.map.delete(e)&&ta(e,null)}}async function Nh(t,e=[]){try{if(typeof indexedDB>"u")return null;const i=await Oh(t);try{const s=[];for(let n=0;n<localStorage.length;n++){const o=localStorage.key(n);o&&(o.startsWith(t)||e.includes(o))&&s.push(o)}for(const n of s){const o=localStorage.getItem(n);o!=null&&!i.has(n)&&(i.set(n,o),ta(n,o)),localStorage.removeItem(n)}}catch{}return new Rh(i)}catch{return null}}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Fh}=$h,Er=t=>t,Ux=t=>t.strings===void 0,Dr=()=>document.createComment(""),Vi=(t,e,i)=>{const s=t._$AA.parentNode,n=e===void 0?t._$AB:e._$AA;if(i===void 0){const o=s.insertBefore(Dr(),n),r=s.insertBefore(Dr(),n);i=new Fh(o,r,t,t.options)}else{const o=i._$AB.nextSibling,r=i._$AM,l=r!==t;if(l){let c;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(c=t._$AU)!==r._$AU&&i._$AP(c)}if(o!==n||l){let c=i._$AA;for(;c!==o;){const u=Er(c).nextSibling;Er(s).insertBefore(c,n),c=u}}}return i},si=(t,e,i=t)=>(t._$AI(e,i),t),Bh={},jc=(t,e=Bh)=>t._$AH=e,jh=t=>t._$AH,ao=t=>{t._$AR(),t._$AA.remove()};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ba=Un(class extends qn{constructor(){super(...arguments),this.key=d}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(jc(t),this.key=e),i}});class C extends Bt{createRenderRoot(){return this}}class Uh{constructor(e,i){this.onKeydown=s=>{const n=s.key;if(n!=="ArrowDown"&&n!=="ArrowUp"&&n!==" "&&n!=="Enter")return;const o=s.target;if(o&&(o.tagName==="INPUT"||o.tagName==="TEXTAREA"||o.isContentEditable))return;const r=this.opts.keyAttr??"data-row-key",l=this.opts.scope?.()??document,c=Array.from(l.querySelectorAll(`[${r}]`));if(!c.length)return;const u=this.opts.getKey();if(n===" "||n==="Enter"){if(!u)return;const b=n===" "?this.opts.onToggle:this.opts.onEnter;if(!b)return;s.preventDefault(),b(u);return}const p=c.map(b=>b.getAttribute(r)).filter(b=>!!b),g=u?p.indexOf(u):-1,f=n==="ArrowDown"?g<0?0:Math.min(g+1,p.length-1):g<=0?0:g-1;if(p[f]&&p[f]!==u){s.preventDefault(),this.opts.setKey(p[f]);const b=p[f];queueMicrotask(()=>{(this.opts.scope?.()??document).querySelector(`[${r}="${CSS.escape(b)}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}},this.host=e,this.opts=i,e.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown)}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown)}}function qx(t){}function H(t,e,i){let s=i?i(e.getState()):void 0;return e.subscribe(n=>{if(!i){t.requestUpdate();return}const o=i(n);Object.is(o,s)||(s=o,t.requestUpdate())})}class Uc{constructor(e,i,s){this.host=e,this.store=i,this.selector=s,e.addController(this)}hostConnected(){this.unsubscribe=H(this.host,this.store,this.selector)}hostDisconnected(){this.unsubscribe?.(),this.unsubscribe=void 0}get state(){return this.store.getState()}}const ja=new Set(["about","been-to","quran","books","lapbook","goals","canvas","grocery","finance","circle","learn","office","members","publisher","newsroom","inbox","notify","settings","visitor-chat","whatsapp"]),qh=new Set(["office","members","publisher","newsroom","inbox","whatsapp"]);function Hh(t,e){return(t==="tools"||ja.has(t))&&(!qh.has(t)||e)}function ea(t){const e=t.match(/^#\/notes\/([^/]+)$/);if(!e)return null;try{const i=decodeURIComponent(e[1]);return/^[\w.-]+$/.test(i)?`${i}.md`:null}catch{return null}}function Hx(t){if(/^#\/(?:tools|app|t)\/visitor-chat(?:\?.*)?$/.test(t))return zh;const e=t.match(/^#\/(?:tools|app|t)\/whatsapp\?(.*)$/);if(!e)return null;try{const i=new URLSearchParams(e[1]).get("chat")?.trim()??"";return i&&i.length<=200?i:null}catch{return null}}const zh="@serdar";function zx(t){const e=t.match(/^#\/(?:tools|app|t)\/whatsapp\?(.*)$/);if(!e)return!1;try{return new URLSearchParams(e[1]).get("view")==="dashboard"}catch{return!1}}function Qi(t){if(ea(t))return{mode:"canvas",fromTools:!1,standalone:!1};if(t===""||t==="#"||t==="#/")return{mode:"about",fromTools:!1,standalone:!1};if(t==="#/tools")return{mode:"tools",fromTools:!1,standalone:!1};const e=t.match(/^#\/(tools|app|t)\/([\w-]+)(?:\?[^#]*)?$/);if(!e)return null;const i=e[2]==="visitor-chat"?"whatsapp":e[2];return ja.has(i)?{mode:i,fromTools:e[1]!=="app",standalone:e[1]==="t"}:null}function qc(t){return t.type==="view"&&t.panel&&ja.has(t.name)?`#/tools/${t.name}`:null}function Ls(t){return t==="tools"?"#/tools":`#/app/${t}`}const Wh=new Set(["about","quran","canvas","goals","circle","finance","notify","grocery","learn","office","publisher","been-to","newsroom","members","inbox","steaksauce","autotakt","settings","books","lapbook","visitor-chat"]),Kh=new Set(["about","canvas","books","newsroom","visitor-chat"]);function de(t){return Wh.has(t)?`/tool-icons/${t}.${Kh.has(t)?"svg":"webp"}`:null}function Hc(t){const e=t.itemEl.getBoundingClientRect(),i=t.start.clientX-e.left,s=t.start.clientY-e.top,n=t.order.join(`
`);let o=[...t.order];const r=(x,w)=>({key:t.key,order:o,x:x-i,y:w-s,w:e.width,h:e.height}),l=document.body.style.userSelect;document.body.style.userSelect="none";const c=t.mode==="swap"?[...t.items()].map((x,w)=>({i:w,key:t.keyOf(x),r:x.getBoundingClientRect()})):[],u=(x,w)=>{const S=t.scrolled?.()??{x:0,y:0},U=x+S.x,z=w+S.y,P=Et=>U>=Et.left&&U<=Et.right&&z>=Et.top&&z<=Et.bottom,Q=Et=>Math.hypot(U-(Et.left+Et.width/2),z-(Et.top+Et.height/2));let k=c.find(Et=>P(Et.r));if(k||(k=c.filter(ii=>ii.key===t.key||ii.key&&t.isEmpty?.(ii.key)).sort((ii,Is)=>Q(ii.r)-Q(Is.r))[0]),!k?.key||k.key===t.key)return[...t.order];const M=[...t.order],ot=M.indexOf(t.key),ei=M.indexOf(k.key);return M[ot]=k.key,M[ei]=t.key,M},p=x=>{if(x.pointerId===t.start.pointerId){if(x.preventDefault(),t.elsewhere?.(x.clientX,x.clientY)){o=[...t.order],t.onChange(r(x.clientX,x.clientY));return}if(t.mode==="swap"){o=u(x.clientX,x.clientY),t.onChange(r(x.clientX,x.clientY));return}for(const w of t.items()){const S=t.keyOf(w);if(!S||S===t.key)continue;const U=w.getBoundingClientRect();if(x.clientX<U.left||x.clientX>U.right||x.clientY<U.top||x.clientY>U.bottom)continue;if(t.canSwap&&!t.canSwap(t.key,S))break;const z=o.filter(P=>P!==t.key);z.splice(o.indexOf(S),0,t.key),o=z;break}t.onChange(r(x.clientX,x.clientY))}},g=()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",b),window.removeEventListener("keydown",y),document.body.style.userSelect=l,t.onChange(null)},f=x=>{if(x.pointerId!==t.start.pointerId)return;const w=t.elsewhere?.(x.clientX,x.clientY);if(g(),w){t.onDropElsewhere?.(x.clientX,x.clientY);return}o.join(`
`)!==n&&t.onDrop(o)},b=()=>g(),y=x=>{x.key==="Escape"&&(x.preventDefault(),g())};return window.addEventListener("pointermove",p,{passive:!1}),window.addEventListener("pointerup",f),window.addEventListener("pointercancel",b),window.addEventListener("keydown",y),t.onChange(r(t.start.clientX,t.start.clientY)),g}function zc(t,e){const i=new Map;for(const s of t){const n=e(s);n&&i.set(n,s.getBoundingClientRect())}return s=>{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)for(const n of s){const o=e(n),r=o?i.get(o):void 0;if(!r)continue;const l=n.getBoundingClientRect(),c=r.left-l.left,u=r.top-l.top;Math.abs(c)<1&&Math.abs(u)<1||n.animate([{transform:`translate(${c}px, ${u}px)`},{transform:"none"}],{duration:180,easing:"cubic-bezier(.2, .8, .2, 1)"})}}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Pr=(t,e,i)=>{const s=new Map;for(let n=e;n<=i;n++)s.set(t[n],n);return s},Fi=Un(class extends qn{constructor(t){if(super(t),t.type!==La.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let s;i===void 0?i=e:e!==void 0&&(s=e);const n=[],o=[];let r=0;for(const l of t)n[r]=s?s(l,r):r,o[r]=i(l,r),r++;return{values:o,keys:n}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,s]){const n=jh(t),{values:o,keys:r}=this.dt(e,i,s);if(!Array.isArray(n))return this.ut=r,o;const l=this.ut??=[],c=[];let u,p,g=0,f=n.length-1,b=0,y=o.length-1;for(;g<=f&&b<=y;)if(n[g]===null)g++;else if(n[f]===null)f--;else if(l[g]===r[b])c[b]=si(n[g],o[b]),g++,b++;else if(l[f]===r[y])c[y]=si(n[f],o[y]),f--,y--;else if(l[g]===r[y])c[y]=si(n[g],o[y]),Vi(t,c[y+1],n[g]),g++,y--;else if(l[f]===r[b])c[b]=si(n[f],o[b]),Vi(t,n[g],n[f]),f--,b++;else if(u===void 0&&(u=Pr(r,b,y),p=Pr(l,g,f)),u.has(l[g]))if(u.has(l[f])){const x=p.get(r[b]),w=x!==void 0?n[x]:null;if(w===null){const S=Vi(t,n[g]);si(S,o[b]),c[b]=S}else c[b]=si(w,o[b]),Vi(t,n[g],w),n[x]=null;b++}else ao(n[f]),f--;else ao(n[g]),g++;for(;b<=y;){const x=Vi(t,c[y+1]);si(x,o[b]),c[b++]=x}for(;g<=f;){const x=n[g++];x!==null&&ao(x)}return this.ut=r,jc(t,c),Ra}}),os=4,Gh=5,wt=os*Gh;function Ar(t,e,i=!1){const s=new Set(t),n=(e??[]).map(c=>c&&s.has(c)?c:null),o=new Set(n.filter(Boolean));for(const c of t){if(o.has(c))continue;const u=n.indexOf(null);u>=0?n[u]=c:n.push(c),o.add(c)}const r=n.reduce((c,u,p)=>u?p:c,-1),l=Math.max(1,Math.ceil((r+1)/wt))+(i?1:0);return Array.from({length:l*wt},(c,u)=>n[u]??null)}const ro=t=>Math.max(1,Math.ceil(t.length/wt));function Yh(t){const e=[];for(let i=0;i*wt<t.length;i++){const s=t.slice(i*wt,(i+1)*wt);s.some(Boolean)&&e.push(...s,...Array(wt-s.length).fill(null))}return e}function Vh(t,e,i){const s=[...t];for(;s.length<(i+1)*wt;)s.push(null);const n=s.indexOf(e);let o=-1;for(let r=i*wt;r<(i+1)*wt;r++)if(s[r]===null){o=r;break}return n<0||o<0?t:(s[n]=null,s[o]=e,s)}function Mr(t){const e=Yh(t),i=e.reduce((s,n,o)=>n?o:s,-1);return e.slice(0,i+1)}function _r(t){if(!t)return null;try{const e=JSON.parse(t);return Array.isArray(e)?e.map(i=>typeof i=="string"?i:null):null}catch{return null}}function Qh(t,e,i){const s=[...t];return[s[e],s[i]]=[s[i]??null,s[e]??null],s}let Rs;function Wc(t){Rs?.();const{anchor:e}=t,i=document.createElement("div");i.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",i.style.fontFamily=getComputedStyle(e).fontFamily,i.style.width=`${Math.min(232,window.innerWidth-16)}px`,i.style.maxHeight=`${window.innerHeight-16}px`,i.setAttribute("role","menu"),i.setAttribute("aria-label",`Options for ${t.label}`),document.body.appendChild(i);let s=!1,n=!1,o="";const r=(w=!1)=>{n||(n=!0,document.removeEventListener("pointerdown",c,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("scroll",u,!0),window.removeEventListener("resize",p),ut(d,i),i.remove(),Rs===l&&(Rs=void 0),t.onClose(),w&&e.isConnected&&e.focus({preventScroll:!0}))},l=()=>r();Rs=l;const c=w=>{!w.composedPath().includes(i)&&!w.composedPath().includes(e)&&r()},u=w=>{(!(w.target instanceof Node)||!i.contains(w.target))&&r()},p=()=>r(),g=()=>i.querySelector("button")?.focus({preventScroll:!0}),f=w=>{if(w.key==="Escape")w.preventDefault(),w.stopPropagation(),r(!0);else if(w.key==="Tab")r(!0);else if(i.contains(document.activeElement)&&["ArrowDown","ArrowUp","Home","End"].includes(w.key)){w.preventDefault();const S=[...i.querySelectorAll("button:not(:disabled)")],U=S.indexOf(document.activeElement),z=w.key==="Home"?0:w.key==="End"?S.length-1:(U+(w.key==="ArrowUp"?-1:1)+S.length)%S.length;S[z]?.focus()}},b=async()=>{if(!s){s=!0,o="",x();try{await t.onToggle(),r(!0)}catch{n||(s=!1,o="Could not update the sidebar. Please try again.",x(),g())}}},y=()=>{const w=e.getBoundingClientRect(),S=i.getBoundingClientRect();if(t.position){i.style.left=`${Math.max(8,Math.min(t.position.x,window.innerWidth-S.width-8))}px`,i.style.top=`${Math.max(8,Math.min(t.position.y,window.innerHeight-S.height-8))}px`;return}const U=w.bottom+6+S.height>window.innerHeight-8?w.top-S.height-6:w.bottom+6;i.style.left=`${Math.max(8,Math.min(w.right-S.width,window.innerWidth-S.width-8))}px`,i.style.top=`${Math.max(8,Math.min(U,window.innerHeight-S.height-8))}px`},x=()=>{ut(a`
      ${t.onArrange?a`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        @click=${()=>{t.onArrange?.(),r(!0)}}>Arrange apps</button>`:d}
      ${(t.moves??[]).map(w=>a`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        @click=${()=>{w.run(),r(!0)}}>${w.label}</button>`)}
      <button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        ?disabled=${s} @click=${()=>void b()}>${t.pinned?"Remove from sidebar":"Pin to sidebar"}</button>
      ${o?a`<p role="alert" class="px-3 pt-2 text-sm text-red-600">${o}</p>`:d}
    `,i),y()};return x(),document.addEventListener("pointerdown",c,!0),document.addEventListener("keydown",f,!0),window.addEventListener("scroll",u,!0),window.addEventListener("resize",p),g(),l}const mn="mana-pin-hover",ia="mana-pin-drop";function Kc(t,e,i){if(!t)return!1;const s=t.getBoundingClientRect();return s.width>0&&s.height>0&&e>=s.left&&e<=s.right&&i>=s.top&&i<=s.bottom}const Xh=(t,e)=>Kc(document.querySelector(".mana-sidebar"),t,e),Jh=(t,e)=>Kc(document.querySelector("tools-launcher .mana-launcher-scroll"),t,e);function Ir(t){document.querySelector("tools-launcher")?.toggleAttribute("data-drop-target",t)}function lo(t,e){window.dispatchEvent(new CustomEvent(t,{detail:e}))}var Zh=Object.defineProperty,tu=Object.getOwnPropertyDescriptor,be=(t,e,i,s)=>{for(var n=s>1?void 0:s?tu(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Zh(e,i,n),n};const sa="mana-open-settings",Or={name:"settings",label:"Settings",icon:"settings",type:"link",placement:"standalone",target:"#/tools/settings",scope:"all",order:1e4},Ns="cockpit.tools_grid",co=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let Vt=class extends C{constructor(){super(...arguments),this.heldUntil=0,this.saving=!1,this.editing=!1,this.error="",this.announcement="",this.live=null,this.query="",this.searchFocused=!1,this.page=0,this.swiping=!1,this.pending=null,this.arrangeForDrag=!1,this.lastSave=Promise.resolve(),this.clickBlockedUntil=0,this.onTypeAnywhere=t=>{if(this.editing||t.metaKey||t.ctrlKey||t.altKey||t.key.length!==1||t.key===" ")return;const e=document.activeElement;e&&e!==document.body&&!this.contains(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||this.offsetParent&&this.searchEl()?.focus()}}visibleTools(){const t=m.getState().tools.filter(e=>this.placeable(e));return t.length?[...t,Or]:t}spots(){const t=this.pending??_r(m.getState().settings[Ns]);return Ar(this.visibleTools().map(e=>e.name),t,this.editing)}keys(t){return t.map((e,i)=>e??`empty:${i}`)}saveSpots(t,e){this.error="";const i=Mr(t);return this.pending=i,this.requestUpdate(),this.lastSave=(async()=>{try{await m.getState().setSetting(Ns,JSON.stringify(i)),e&&(this.announcement=`${this.labelOf(e)} moved`)}catch{this.error="Could not save where your apps are. Please try again."}finally{this.pending===i&&(this.pending=null,this.requestUpdate())}})(),this.lastSave}pagesEl(){return this.renderRoot.querySelector(".mana-launcher-pages")}goToPage(t,e=!0){const i=this.pagesEl();i&&i.scrollTo({left:t*i.clientWidth,behavior:e&&!matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"auto"})}onPagesScroll(){const t=this.pagesEl();!t||!t.clientWidth||(this.page=Math.round(t.scrollLeft/t.clientWidth),this.swiping=!0,clearTimeout(this.swipeTimer),this.swipeTimer=setTimeout(()=>{this.swiping=!1},700))}stopArranging(){this.editing=!1,this.arrangeForDrag=!1,this.updateComplete.then(()=>{const t=ro(this.spots())-1;this.page>t&&this.goToPage(t,!1)})}labelOf(t){return this.visibleTools().find(i=>i.name===t)?.label||t}slotEls(){return[...this.renderRoot.querySelectorAll("[data-spot]")]}async beginDrag(t,e){this.editing||(this.editing=!0,this.arrangeForDrag=!0,await this.updateComplete);const i=this.slotEls().find(b=>b.dataset.spot===e);if(!i)return;this.dismissMenu?.(),this.stopDrag?.();const s=this.visibleTools().find(b=>b.name===e),n=s?.type==="view"&&!!s.panel;let o=!1;const r=this.pagesEl(),l=r?.scrollLeft??0;let c={x:t.clientX,y:t.clientY,id:t.pointerId},u,p=0;const g=b=>{if(b.pointerId!==c.id||!r)return;c={x:b.clientX,y:b.clientY,id:b.pointerId};const y=r.getBoundingClientRect(),w=b.clientY>=y.top&&b.clientY<=y.bottom&&b.clientX>=y.left-24&&b.clientX<=y.right+24?b.clientX<y.left+44?-1:b.clientX>y.right-44?1:0:0;if(w===p||(p=w,clearTimeout(u),!w))return;const S=()=>{const U=this.page+p;U<0||U>=ro(this.spots())||(this.goToPage(U),setTimeout(()=>window.dispatchEvent(new PointerEvent("pointermove",{pointerId:c.id,clientX:c.x,clientY:c.y,bubbles:!0})),420),u=setTimeout(S,900))};u=setTimeout(S,550)};window.addEventListener("pointermove",g);const f=()=>{clearTimeout(u),window.removeEventListener("pointermove",g)};this.stopDrag=Hc({start:t,key:e,order:this.keys(this.spots()),itemEl:i,mode:"swap",isEmpty:b=>b.startsWith("empty:"),items:()=>this.slotEls(),keyOf:b=>b.dataset.spot,scrolled:()=>({x:(r?.scrollLeft??0)-l,y:0}),elsewhere:n?(b,y)=>{const x=Xh(b,y);return(x||o)&&lo(mn,x?{name:e,x:b,y}:null),o=x,x}:void 0,onDropElsewhere:(b,y)=>{lo(ia,{name:e,x:b,y}),this.announcement=`${this.labelOf(e)} added to the sidebar`},onChange:b=>{const y=b?.order.join()!==this.live?.order.join()?zc(this.slotEls(),x=>x.dataset.spot):null;this.live=b,b||(f(),this.stopDrag=void 0,this.clickBlockedUntil=Date.now()+400,o&&(o=!1,lo(mn,null)),this.arrangeForDrag&&Promise.resolve().then(()=>this.lastSave).then(()=>{this.arrangeForDrag&&this.stopArranging()})),y&&this.updateComplete.then(()=>y(this.slotEls()))},onDrop:b=>void this.saveSpots(b.map(y=>y.startsWith("empty:")?null:y),e)})}moveWithKey(t,e){const i=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:t.key==="ArrowUp"?-os:t.key==="ArrowDown"?os:0;if(!i)return;t.preventDefault();const s=this.spots(),n=s.indexOf(e),o=n+i;n<0||o<0||o>=s.length||this.saveSpots(Qh(s,n,o),e).then(async()=>{await this.updateComplete,this.renderRoot.querySelector(`a[data-tool-name="${e}"]`)?.focus(),this.goToPage(Math.floor(o/wt))})}searchHits(){const t=co(this.query.trim());return t?this.visibleTools().map(i=>{const s=co(i.label||i.name),n=s.startsWith(t)?0:s.split(/[\s-]+/).some(o=>o.startsWith(t))?1:s.includes(t)||co(i.name).includes(t)?2:-1;return{t:i,at:n}}).filter(i=>i.at>=0).sort((i,s)=>i.at-s.at).map(i=>i.t):[]}searchEl(){return this.renderRoot.querySelector(".mana-launcher-search input")}onSearchKey(t){if(t.key==="Escape"){t.preventDefault(),this.query="",this.searchEl()?.blur();return}if(t.key==="Enter"){const e=this.searchHits()[0];if(!e)return;t.preventDefault(),this.renderRoot.querySelector(`a[data-tool-name="${e.name}"]`)?.click()}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onTypeAnywhere),m.getState().loadTools(),this.unsub=H(this,m,t=>[t.tools,t.settings[Ns]])}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onTypeAnywhere),clearTimeout(this.swipeTimer),this.unsub?.(),this.cancelPress?.(),this.stopDrag?.(),this.dismissMenu?.()}placeable(t){return t.type!=="view"||!!t.panel}async toggle(t){if(this.saving)return;this.saving=!0,this.error="";const e=t.placement==="cockpit"?"standalone":"cockpit";try{await m.getState().setToolPlacement(t.name,e)}finally{this.saving=!1,await this.updateComplete}}showMenu(t,e){this.dismissMenu?.(),this.dismissMenu=Wc({label:t.label||t.name,pinned:t.placement==="cockpit",anchor:e.currentTarget,position:e instanceof MouseEvent&&e.type==="contextmenu"&&(e.clientX||e.clientY)?{x:e.clientX,y:e.clientY}:void 0,onToggle:()=>this.toggle(t),onArrange:()=>{this.editing=!0},moves:this.screenMoves(t.name),onClose:()=>{this.dismissMenu=void 0}})}screenMoves(t){const e=this.spots(),i=Math.floor(e.indexOf(t)/wt),s=ro(Ar(this.visibleTools().map(r=>r.name),this.pending??_r(m.getState().settings[Ns]))),n=r=>()=>{const l=Vh(e,t,r);if(l===e){this.error=`Screen ${r+1} is full.`;return}this.saveSpots(l,t).then(()=>this.updateComplete).then(()=>this.goToPage(Math.floor(Mr(l).indexOf(t)/wt)))};return[...Array.from({length:s},(r,l)=>l).filter(r=>r!==i).map(r=>({label:`Move to screen ${r+1}`,run:n(r)})),{label:"Move to a new screen",run:n(s)}]}onIconPress(t,e){if(this.saving||t.button!==0||this.query.trim())return;if(this.cancelPress?.(),this.editing){t.preventDefault(),this.beginDrag(t,e);return}const i=()=>{clearTimeout(n),window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i),this.cancelPress=void 0},s=o=>{o.pointerId!==t.pointerId||Math.hypot(o.clientX-t.clientX,o.clientY-t.clientY)<=8||(i(),t.pointerType==="mouse"&&this.beginDrag(t,e))},n=setTimeout(()=>{i(),this.editing=!0,this.heldUntil=Date.now()+1e3,this.announcement="Arrange apps. Drag an icon anywhere, or to the edge of the screen for the next screen. Choose Done when finished.",this.beginDrag(t,e)},450);this.cancelPress=i,window.addEventListener("pointermove",s),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i)}render(){const t=new Map(this.visibleTools().map(l=>[l.name,l])),e=this.live?.order??this.keys(this.spots()),i=this.live?t.get(this.live.key):void 0,s=!this.editing&&!!this.query.trim(),n=s?this.searchHits():[],o=Math.max(1,Math.ceil(e.length/wt)),r=Math.min(this.page,o-1);return a`
      <div class="mana-launcher-scroll ${this.swiping||this.live||this.editing?"is-swiping":""}">
        <div class="mana-launcher-content">
          <h2 class="sr-only">Tools</h2>
          ${this.editing?a`
          <div class="mana-launcher-heading">
            <button type="button" class="mana-launcher-edit" aria-pressed=${this.editing}
              ?disabled=${this.saving} @click=${()=>{this.cancelPress?.(),this.dismissMenu?.(),this.stopArranging()}}>
              Done
            </button>
          </div>
          `:d}
          ${this.error?a`<p role="alert" class="mana-launcher-error">${this.error}</p>`:d}
          <span role="status" aria-live="polite" class="sr-only">${this.announcement}</span>
          ${this.searchField()}
          ${s?a`
          <div class="mana-launcher-results">
            <div class="mana-launcher-grid is-results" style=${`--launcher-columns: ${os}`}>
              ${Fi(n,l=>l.name,l=>a`<div class="mana-launcher-tile">${this.tile(l)}</div>`)}
            </div>
            ${n.length?d:a`<p class="mana-launcher-none">No apps</p>`}
          </div>
          `:a`
          <div class="mana-launcher-pages ${this.editing?"is-editing":""}" data-tools-grid @scroll=${()=>this.onPagesScroll()}
            aria-busy=${this.saving}>
            ${Array.from({length:o},(l,c)=>a`
            <section class="mana-launcher-page" aria-label=${`Screen ${c+1} of ${o}`}>
              <div class="mana-launcher-grid ${this.editing?"is-editing":""} ${this.live?"is-dragging":""}" style=${`--launcher-columns: ${os}`}>
                ${Fi(e.slice(c*wt,(c+1)*wt),u=>u,u=>{const p=t.get(u);return a`<div class="mana-launcher-tile ${p?"":"is-empty"} ${this.live?.key===u?"is-gap":""}" data-spot=${u}>${p?this.tile(p):d}</div>`})}
              </div>
            </section>`)}
          </div>
          ${o>1?a`
          <div class="mana-launcher-dots" aria-label="Screens">
            ${Array.from({length:o},(l,c)=>a`<button type="button" class="mana-launcher-dot" aria-label=${`Screen ${c+1}`}
              aria-current=${c===r?"true":"false"} @click=${()=>this.goToPage(c)}></button>`)}
          </div>`:d}
          `}
          ${i?a`<div class="mana-launcher-lifted" aria-hidden="true"
            style=${`left:${this.live.x}px;top:${this.live.y}px;width:${this.live.w}px;height:${this.live.h}px`}>${this.tile(i,!0)}</div>`:d}
        </div>
      </div>
    `}searchField(){return a`
      <div class="mana-launcher-search ${this.editing?"is-hidden":""} ${this.searchFocused||this.query?"is-open":""}" role="search" ?inert=${this.editing}
        @click=${()=>this.searchEl()?.focus()}>
        <sc-icon name="lucide-search" aria-hidden="true"></sc-icon>
        <input type="search" placeholder="Search" aria-label="Search apps" autocomplete="off" spellcheck="false" enterkeyhint="go"
          .value=${this.query} @input=${t=>{this.query=t.target.value}}
          @focus=${()=>{this.searchFocused=!0}} @blur=${()=>{this.searchFocused=!1}}
          @keydown=${t=>this.onSearchKey(t)} />
        ${this.query?a`<button type="button" class="mana-launcher-search-clear" aria-label="Clear search"
          @click=${()=>{this.query="",this.searchEl()?.focus()}}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>`:d}
      </div>`}tile(t,e=!1){const i=qc(t),s=t.label||t.name,n=de(t.name),r=n?a`<span class="mana-launcher-icon is-art" @pointerdown=${c=>this.onIconPress(c,t.name)}><img src=${n} alt="" draggable="false" /></span>`:a`<span class="mana-launcher-icon" data-colour=${{settings:"slate",notify:"red",goals:"orange",circle:"indigo",finance:"green","been-to":"teal",quran:"green",grocery:"blue",members:"pink",learn:"violet",office:"slate",publisher:"teal","visitor-chat":"orange"}[t.name]||"blue"} @pointerdown=${c=>this.onIconPress(c,t.name)}><sc-icon name="lucide-${t.icon||"layout-grid"}"></sc-icon></span>`,l=a`<span class="mana-launcher-label">${s}
      ${i?d:a`<sc-icon name="lucide-external-link" class="w-3 h-3 align-middle"></sc-icon>`}</span>`;return e?a`<span class="mana-launcher-app">${r}${l}</span>`:t===Or?a`
        <a href="#/tools/settings" class="mana-launcher-app" aria-label=${this.editing?`Move ${s}`:s} draggable="false" data-tool-name=${t.name}
          @keydown=${c=>{this.editing&&this.moveWithKey(c,t.name)}}
          @contextmenu=${c=>{c.preventDefault(),this.cancelPress?.()}}
          @click=${c=>{c.preventDefault(),!this.editing&&Date.now()>=this.clickBlockedUntil&&window.dispatchEvent(new CustomEvent(sa,{detail:{fromTools:!0}}))}}>
          ${r}<span class="mana-launcher-label">${s}</span>
        </a>`:a`
        <a href=${i||t.target} target=${i?d:"_blank"} rel=${i?d:"noopener"}
          class="mana-launcher-app" aria-label=${this.editing?`Move ${s}`:s} draggable="false" data-tool-name=${t.name}
          aria-description=${this.editing?"Drag the icon anywhere, or use the arrow keys.":"Drag or press and hold to arrange apps. Right-click for sidebar options."}
          @keydown=${c=>{this.editing&&this.moveWithKey(c,t.name)}}
          @contextmenu=${c=>{c.preventDefault(),this.cancelPress?.(),Date.now()>this.heldUntil&&this.showMenu(t,c)}}
          @click=${c=>{(this.editing||Date.now()<this.clickBlockedUntil)&&c.preventDefault()}}>
          ${r}${l}
        </a>`}};be([h()],Vt.prototype,"saving",2);be([h()],Vt.prototype,"editing",2);be([h()],Vt.prototype,"error",2);be([h()],Vt.prototype,"announcement",2);be([h()],Vt.prototype,"live",2);be([h()],Vt.prototype,"query",2);be([h()],Vt.prototype,"searchFocused",2);be([h()],Vt.prototype,"page",2);be([h()],Vt.prototype,"swiping",2);Vt=be([$("tools-launcher")],Vt);const Lr=16e3,eu=.001,Gc=3e4,iu=1600;class su{constructor(){this.voicedMs=0,this.quietMs=0,this.done=!1}feed(e,i){return this.done?!1:(e>=(this.voicedMs?.01:.018)?(this.voicedMs+=i,this.quietMs=0):(this.quietMs+=i,this.voicedMs<300&&this.quietMs>=300&&(this.voicedMs=0)),this.voicedMs>=300&&this.quietMs>=iu?this.done=!0:!1)}}const fn="Meta+D",gn="companion.dictate_shortcut",na="Meta+J",oa="companion.open_shortcut";function nu(t,e,i){if(e===i)return t;const s=e/i,n=new Float32Array(Math.floor(t.length/s));for(let o=0;o<n.length;o++)if(e>i){const r=Math.floor(o*s),l=Math.min(t.length,Math.floor((o+1)*s));let c=0;for(let u=r;u<l;u++)c+=t[u];n[o]=l>r?c/(l-r):0}else{const r=o*s,l=Math.floor(r),c=Math.min(l+1,t.length-1);n[o]=t[l]+(t[c]-t[l])*(r-l)}return n}function ou(t){let e=0;for(let i=0;i<t.length;i++)e+=t[i];e/=t.length||1;for(let i=0;i<t.length;i++)if(Math.abs(t[i]-e)>=eu)return!1;return!0}function Yc(t){return/\(virtual\)|zoomaudiodevice|teams audio/i.test(t)}function au(t){const e=t.filter(i=>i.kind==="audioinput"&&i.deviceId!=="default"&&i.deviceId!=="communications"&&i.label&&!Yc(i.label));return(e.find(i=>/built-in/i.test(i.label))??e[0])?.deviceId??null}function Vc(t){return`I heard only silence from ${t?`“${t}”`:"the mic"}. Is it muted, or the wrong mic?`}function Rr(t,e){const i=new ArrayBuffer(44+t.length*2),s=new DataView(i),n=(o,r)=>{for(let l=0;l<r.length;l++)s.setUint8(o+l,r.charCodeAt(l))};n(0,"RIFF"),s.setUint32(4,36+t.length*2,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),n(36,"data"),s.setUint32(40,t.length*2,!0);for(let o=0;o<t.length;o++){const r=Math.max(-1,Math.min(1,t[o]));s.setInt16(44+o*2,r<0?r*32768:r*32767,!0)}return new Uint8Array(i)}function Wx(t,e){const i=new ArrayBuffer(46+t.length+(t.length&1)),s=new DataView(i),n=(o,r)=>{for(let l=0;l<r.length;l++)s.setUint8(o+l,r.charCodeAt(l))};n(0,"RIFF"),s.setUint32(4,i.byteLength-8,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,18,!0),s.setUint16(20,7,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e,!0),s.setUint16(32,1,!0),s.setUint16(34,8,!0),s.setUint16(36,0,!0),n(38,"data"),s.setUint32(42,t.length,!0);for(let o=0;o<t.length;o++)s.setUint8(46+o,ru(t[o]));return new Uint8Array(i)}function ru(t){let e=Math.round(Math.max(-1,Math.min(1,t))*32767);const i=e<0?128:0;e<0&&(e=-e),e=Math.min(e,32635)+132;let s=7;for(let o=16384;(e&o)===0&&s>0;o>>=1)s--;const n=e>>s+3&15;return~(i|s<<4|n)&255}function lu(t){return t.replace(/\[[^\]]*\]/g," ").replace(/\s+/g," ").trim()}function Ke(t){const e=(t??"").split("+").map(o=>o.trim()).filter(Boolean),i=e.pop();if(!i)return null;const s=new Set(e.map(o=>o.toLowerCase())),n={meta:s.has("meta")||s.has("cmd"),ctrl:s.has("ctrl")||s.has("control"),alt:s.has("alt")||s.has("option"),shift:s.has("shift"),key:i.length===1?i.toLowerCase():i};return n.meta||n.ctrl||n.alt?n:null}function Ua(t,e){if(e.metaKey!==t.meta||e.ctrlKey!==t.ctrl||e.altKey!==t.alt||e.shiftKey!==t.shift)return!1;const i=e.key.length===1?e.key.toLowerCase():e.key,s=e.code?.startsWith("Key")?e.code.slice(3).toLowerCase():e.code?.startsWith("Digit")?e.code.slice(5):null;return i===t.key||s===t.key}function ls(t){const e=Ke(t);return e?`${e.ctrl?"⌃":""}${e.alt?"⌥":""}${e.shift?"⇧":""}${e.meta?"⌘":""}${e.key.length===1?e.key.toUpperCase():e.key}`:""}async function Qc(t,e){const i=await fetch("/api/voice/stt",{method:"POST",headers:{"content-type":"audio/wav"},body:t,signal:e});if(!i.ok)throw new Error(`stt ${i.status}`);const s=await i.json();return lu(s.text??"")}const he=12,cu=320,bn=360,du=400,Nr=600,vn=260,aa=t=>cu+(t.list?vn:0),hu=16,qe=(t,e,i)=>Math.max(e,Math.min(i,t));function qa(t,e="open"){return{mode:e,right:24,bottom:0,w:du,h:t<bn+80?Nr:Math.min(Nr,t-80)}}function Pe(t,e,i){const s=qe(t.w,Math.min(aa(t),e-2*he),e-2*he),n=qe(t.h,Math.min(bn,i-2*he),i-2*he);return{...t,w:s,h:n,right:qe(t.right,he,e-s-he),bottom:qe(t.bottom,0,i-n-he)}}function uu(t,e,i,s,n){const o=t.bottom-i;return Pe({...t,right:t.right-e,bottom:o<hu?0:o},s,n)}function pu(t,e,i,s,n,o){const r=Pe(t,n,o);let l=n-r.right-r.w,c=o-r.bottom-r.h,u=n-r.right,p=o-r.bottom;return e.includes("w")&&(l=qe(l+i,he,u-aa(r))),e.includes("e")&&(u=qe(u+i,l+aa(r),n-he)),e.includes("n")&&(c=qe(c+s,he,p-bn)),e.includes("s")&&(p=qe(p+s,c+bn,o)),Pe({...r,w:u-l,h:p-c,right:n-u,bottom:o-p},n,o)}function Xc(t,e,i){const s=qa(i,t.mode);return Pe({...s,list:t.list,w:s.w+(t.list?vn:0)},e,i)}function mu(t,e,i){const s=Xc(t,e,i),n=Pe(t,e,i);return n.right!==s.right||n.bottom!==s.bottom||n.w!==s.w||n.h!==s.h}function fu(t,e,i){const s=!t.list;return Pe({...t,list:s,w:t.w+(s?vn:-vn)},e,i)}function gu(t,e,i){if(t)try{const s=JSON.parse(t),n=[s.right,s.bottom,s.w,s.h];if((s.mode==="min"||s.mode==="open"||s.mode==="max")&&n.every(o=>typeof o=="number"&&Number.isFinite(o)))return s}catch{}return qa(e,i)}const De="cockpit.theme",bu="cockpit.theme.dark";function vu(t){return t==="light"||t==="dark"||t==="auto"}function yu(){try{const t=localStorage.getItem(De);return vu(t)?t:"auto"}catch{return"auto"}}const hi=Math.PI/180,Ha=864e5,Jc=2440588,Zc=2451545,xu=hi*23.4397,ho=9e-4,wu=-.833*hi,$u=t=>t.valueOf()/Ha-.5+Jc,Fr=t=>new Date((t+.5-Jc)*Ha),ku=t=>$u(t)-Zc,Su=t=>hi*(357.5291+.98560028*t);function Tu(t){const e=hi*(1.9148*Math.sin(t)+.02*Math.sin(2*t)+3e-4*Math.sin(3*t));return t+e+hi*102.9372+Math.PI}const Cu=t=>Math.asin(Math.sin(t)*Math.sin(xu)),Br=(t,e,i)=>Zc+t+.0053*Math.sin(e)-.0069*Math.sin(2*i),Eu=(t,e,i)=>Math.acos((Math.sin(t)-Math.sin(e)*Math.sin(i))/(Math.cos(e)*Math.cos(i)));function ra(t,e,i){const s=hi*-i,n=hi*e,o=ku(t),r=Math.round(o-ho-s/(2*Math.PI)),l=ho+(0+s)/(2*Math.PI)+r,c=Su(l),u=Tu(c),p=Cu(u),g=Br(l,c,u),f=Eu(wu,n,p);if(Number.isNaN(f))return null;const b=Br(ho+(f+s)/(2*Math.PI)+r,c,u),y=g-(b-g);return{sunrise:Fr(y),sunset:Fr(b)}}function td(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{return""}}function ed(t){const e=Mu[t];if(e)return{lat:e[0],lng:e[1]};let i=0;try{i=-new Date().getTimezoneOffset()/4}catch{i=0}return{lat:40,lng:i}}function Du(){try{return window.matchMedia("(prefers-color-scheme: dark)").matches}catch{return!1}}function Pu(t,e=new Date){if(t==="dark")return!0;if(t==="light")return!1;const{lat:i,lng:s}=ed(td()),n=ra(e,i,s);return n?e<n.sunrise||e>=n.sunset:Du()}function Au(t=new Date){const{lat:e,lng:i}=ed(td()),s=ra(t,e,i);if(!s)return null;if(t<s.sunrise)return s.sunrise;if(t<s.sunset)return s.sunset;const n=ra(new Date(t.getTime()+Ha),e,i);return n?n.sunrise:null}const Mu={"Asia/Kuala_Lumpur":[3.14,101.69],"Europe/Dublin":[53.33,-6.25],"Europe/Istanbul":[41.01,28.96],"Europe/Vienna":[48.21,16.37],"Europe/London":[51.51,-.13],"Europe/Lisbon":[38.72,-9.14],"Europe/Madrid":[40.42,-3.7],"Europe/Paris":[48.85,2.35],"Europe/Berlin":[52.52,13.41],"Europe/Rome":[41.9,12.5],"Europe/Athens":[37.98,23.73],"Europe/Moscow":[55.76,37.62],"America/New_York":[40.71,-74.01],"America/Chicago":[41.88,-87.63],"America/Denver":[39.74,-104.99],"America/Los_Angeles":[34.05,-118.24],"America/Sao_Paulo":[-23.55,-46.63],"Africa/Cairo":[30.04,31.24],"Asia/Jerusalem":[31.78,35.22],"Asia/Dubai":[25.2,55.27],"Asia/Karachi":[24.86,67],"Asia/Kolkata":[22.57,88.36],"Asia/Bangkok":[13.76,100.5],"Asia/Jakarta":[-6.21,106.85],"Asia/Singapore":[1.35,103.82],"Asia/Hong_Kong":[22.32,114.17],"Asia/Shanghai":[31.23,121.47],"Asia/Tokyo":[35.68,139.69],"Australia/Sydney":[-33.87,151.21],"Pacific/Auckland":[-36.85,174.76]};var _u=Object.defineProperty,Iu=Object.getOwnPropertyDescriptor,za=(t,e,i,s)=>{for(var n=s>1?void 0:s?Iu(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&_u(e,i,n),n};function li(t){return t.title?t.title:new Date(t.started_at*1e3).toLocaleString("en-CA",{hour12:!1,timeZone:"Asia/Kuala_Lumpur",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function la(t,e){const i=t.pinned_at!=null;return a`
    <button type="button" role="menuitem" @click=${()=>e("pin")}>
      <sc-icon name=${i?"lucide-pin-off":"lucide-pin"}></sc-icon>${i?"Unpin":"Pin"}
    </button>
    <button type="button" role="menuitem" @click=${()=>e("rename")}>
      <sc-icon name="lucide-pencil"></sc-icon>Rename
    </button>
    <hr />
    <button type="button" role="menuitem" class="is-danger" @click=${()=>e("delete")}>
      <sc-icon name="lucide-trash-2"></sc-icon>Delete
    </button>`}function ca(t){return m.getState().pinThread(t.id,t.pinned_at==null).catch(e=>{console.warn("[chat] pin failed",e)})}async function id(t,e){const i=e.replace(/\s+/g," ").trim();!i||i===t.title||await m.getState().renameThread(t.id,i).catch(s=>{console.warn("[chat] rename failed",s)})}function sd(t){const e=document.createElement("chat-delete-dialog");e.thread=t,document.body.append(e)}let yn=class extends C{constructor(){super(...arguments),this.thread=null,this.deleting=!1}close(){this.deleting||this.remove()}async doDelete(){if(!(!this.thread||this.deleting)){this.deleting=!0;try{await m.getState().deleteThread(this.thread.id),this.remove()}catch(t){console.warn("[chat] delete failed",t),this.deleting=!1}}}render(){const t=this.thread;return a`<sc-dialog label="Delete this chat?" open @sc-hide=${this.close}>
      <p class="text-muted leading-relaxed">“${t?li(t):""}” and all its messages will be deleted. This can't be undone.</p>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class="px-3 py-1.5 rounded-md text-sm border border-line hover:bg-hover" @click=${this.close}>Cancel</button>
        <button type="button" class="px-3 py-1.5 rounded-md text-sm text-white bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-60" ?disabled=${this.deleting} @click=${()=>void this.doDelete()}>
          ${this.deleting?"Deleting…":"Delete"}
        </button>
      </div>
    </sc-dialog>`}};za([v({attribute:!1})],yn.prototype,"thread",2);za([h()],yn.prototype,"deleting",2);yn=za([$("chat-delete-dialog")],yn);var Ou=Object.defineProperty,Lu=Object.getOwnPropertyDescriptor,$i=(t,e,i,s)=>{for(var n=s>1?void 0:s?Lu(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Ou(e,i,n),n};const Ru={"goals-advisor":"goals","grocery-keeper":"grocery","office-keeper":"office","finance-keeper":"finance","circle-keeper":"circle","learn-coach":"learn",publisher:"publisher"},Nu={notes:"canvas"};function Wa(t){const e=t.tool??Ru[t.persona]??null;return e?Nu[e]??e:null}const Fu={label:"Mana",icon:"sparkles"},jr="cockpit.sidebar_chat_groups",Ur=15;function nd(t,e=Date.now()){const i=Math.floor((e-t*1e3)/6e4);if(i<1)return"now";if(i<60)return`${i}m`;if(i<1440)return`${Math.floor(i/60)}h`;const s=new Date(t*1e3);return i<8640?s.toLocaleDateString("en-GB",{weekday:"short"}):s.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}let Ae=class extends C{constructor(){super(...arguments),this.tools=[],this.query="",this.open=Ae.loadOpen(),this.recentsShown=Ur,this.menu=null,this.renamingId=null,this.closeMenu=()=>{this.menu=null},this.onOutside=t=>{this.menu&&!t.composedPath().some(e=>e instanceof HTMLElement&&e.classList.contains("mana-chat-menu"))&&(this.menu=null)},this.onMenuKey=t=>{t.key==="Escape"&&this.menu&&(t.preventDefault(),this.menu=null)}}static loadOpen(){try{const t=localStorage.getItem(jr);if(t)return new Set(JSON.parse(t))}catch{}return new Set(["pinned","recents"])}connectedCallback(){super.connectedCallback(),this.unsubThreads=H(this,m,t=>t.threads),this.unsubCurrent=H(this,m,t=>t.currentThreadId),m.getState().initThreads(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onMenuKey),window.addEventListener("blur",this.closeMenu)}disconnectedCallback(){super.disconnectedCallback(),this.unsubThreads?.(),this.unsubCurrent?.(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onMenuKey),window.removeEventListener("blur",this.closeMenu)}onContextMenu(t,e){t.preventDefault(),this.menu={thread:e,x:Math.min(t.clientX,window.innerWidth-180),y:Math.min(t.clientY,window.innerHeight-140)}}menuAction(t){const e=this.menu?.thread;this.menu=null,e&&(t==="pin"?ca(e):t==="rename"?(this.renamingId=e.id,this.updateComplete.then(()=>{const i=this.querySelector("input.mana-chat-rename");i?.focus(),i?.select()})):sd(e))}async saveRename(t,e){this.renamingId===t.id&&(this.renamingId=null,await id(t,e))}toggle(t){const e=new Set(this.open);e.has(t)?e.delete(t):e.add(t),this.open=e;try{localStorage.setItem(jr,JSON.stringify([...e]))}catch{}}openThread(t){this.dispatchEvent(new CustomEvent("thread-open",{detail:{id:t.id,tool:Wa(t)},bubbles:!0,composed:!0}))}onPin(t,e){t.stopPropagation(),ca(e)}section(t,e,i){const s=this.open.has(t);return a`<div class="mana-chats-section">
      <button type="button" class="mana-chats-heading" aria-expanded=${s} @click=${()=>this.toggle(t)}>
        <span>${e}</span>
        <sc-icon name=${s?"lucide-chevron-down":"lucide-chevron-right"}></sc-icon>
      </button>
      ${s?i():d}
    </div>`}row(t,e){const i=t.pinned_at!=null;return this.renamingId===t.id?a`<div class="mana-chat-row is-active">
        <input class="mana-chat-rename" aria-label="Chat name" .value=${t.title??""}
          @keydown=${s=>{s.key==="Enter"?(s.preventDefault(),this.saveRename(t,s.target.value)):s.key==="Escape"&&(s.preventDefault(),s.stopPropagation(),this.renamingId=null)}}
          @blur=${s=>void this.saveRename(t,s.target.value)} />
      </div>`:a`<div class="mana-chat-row ${e===t.id?"is-active":""} ${this.menu?.thread.id===t.id?"is-menu":""}"
      @contextmenu=${s=>this.onContextMenu(s,t)}>
      <button type="button" class="mana-chat-open" title=${li(t)} aria-current=${e===t.id?"true":d}
        @click=${()=>this.openThread(t)}>
        <span class="mana-sidebar-label">${li(t)}</span>
        <span class="mana-chat-when">${nd(t.last_msg_at)}</span>
      </button>
      <button type="button" class="mana-chat-pin ${i?"is-pinned":""}" aria-label=${i?"Unpin chat":"Pin chat"}
        title=${i?"Unpin":"Pin"} @click=${s=>this.onPin(s,t)}>
        <sc-icon name=${i?"lucide-pin-off":"lucide-pin"}></sc-icon>
      </button>
    </div>`}renderMenu(){const t=this.menu;return t?a`<div class="mana-chat-menu" role="menu" style="left:${t.x}px;top:${t.y}px">
      ${la(t.thread,e=>this.menuAction(e))}
    </div>`:d}render(){const{threads:t,currentThreadId:e}=m.getState(),i=t.filter(o=>o.pinned_at!=null).sort((o,r)=>(r.pinned_at??0)-(o.pinned_at??0)),s=t.slice(0,this.recentsShown),n=this.query.trim().toLowerCase();if(n){const o=t.filter(r=>li(r).toLowerCase().includes(n));return a`
        ${o.length?o.map(r=>this.row(r,e)):a`<p class="mana-chats-empty">No chats match "${this.query.trim()}"</p>`}
        ${this.renderMenu()}
      `}return a`
      ${i.length?this.section("pinned","Pinned",()=>i.map(o=>this.row(o,e))):d}
      ${this.section("recents","Recents",()=>a`
        ${s.length?s.map(o=>this.row(o,e)):a`<p class="mana-chats-empty">No chats yet</p>`}
        ${t.length>this.recentsShown?a`<button type="button" class="mana-chats-more" @click=${()=>{this.recentsShown+=Ur}}>Show more</button>`:d}
      `)}
      ${this.renderMenu()}
    `}};$i([v({attribute:!1})],Ae.prototype,"tools",2);$i([v()],Ae.prototype,"query",2);$i([h()],Ae.prototype,"open",2);$i([h()],Ae.prototype,"recentsShown",2);$i([h()],Ae.prototype,"menu",2);$i([h()],Ae.prototype,"renamingId",2);Ae=$i([$("sidebar-threads")],Ae);var Bu=Object.defineProperty,ju=Object.getOwnPropertyDescriptor,Wi=(t,e,i,s)=>{for(var n=s>1?void 0:s?ju(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Bu(e,i,n),n};let ui=class extends C{constructor(){super(...arguments),this.tools=[],this.q="",this.hits=null,this.active=0,this.timer=null,this.seq=0}firstUpdated(){this.input?.focus()}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearTimeout(this.timer)}close(){this.dispatchEvent(new CustomEvent("search-close",{bubbles:!0,composed:!0}))}onInput(t){this.q=t.target.value,this.active=0,this.timer&&clearTimeout(this.timer);const e=this.q.trim();if(!e){this.hits=null;return}this.timer=setTimeout(()=>{const i=++this.seq;Gt.threads.search(e).then(s=>{i===this.seq&&(this.hits=s)}).catch(()=>{i===this.seq&&(this.hits=[])})},180)}results(){return this.hits??m.getState().threads.slice(0,8)}pick(t){this.dispatchEvent(new CustomEvent("thread-open",{detail:{id:t.id,tool:Wa(t)},bubbles:!0,composed:!0})),this.close()}onKey(t){const e=this.results();if(t.key==="Escape")t.preventDefault(),this.close();else if(t.key==="ArrowDown")t.preventDefault(),this.active=Math.min(this.active+1,e.length-1);else if(t.key==="ArrowUp")t.preventDefault(),this.active=Math.max(this.active-1,0);else if(t.key==="Enter"){const i=e[this.active];i&&(t.preventDefault(),this.pick(i))}}render(){const t=this.results();return a`<div class="mana-search-backdrop" @click=${this.close}>
      <div class="mana-search" role="dialog" aria-label="Search chats" @click=${e=>e.stopPropagation()}>
        <div class="mana-search-input">
          <sc-icon name="lucide-search"></sc-icon>
          <input type="text" placeholder="Search chats" aria-label="Search chats" .value=${this.q}
            @input=${this.onInput} @keydown=${this.onKey} />
        </div>
        <p class="mana-search-heading">${this.hits?"Results":"Recent chats"}</p>
        <ul role="listbox" class="mana-search-list">
          ${t.length===0?a`<li class="mana-search-empty">No chats match "${this.q.trim()}"</li>`:t.map((e,i)=>a`<li role="option" aria-selected=${i===this.active}
                class="mana-search-row ${i===this.active?"is-active":""}"
                @mouseenter=${()=>{this.active=i}} @click=${()=>this.pick(e)}>
                <span class="mana-search-text">
                  <span class="mana-search-title">${li(e)}</span>
                  ${e.snippet?a`<span class="mana-search-snippet">${e.snippet}</span>`:d}
                </span>
                <span class="mana-search-tool">${nd(e.last_msg_at)}</span>
              </li>`)}
        </ul>
      </div>
    </div>`}};Wi([v({attribute:!1})],ui.prototype,"tools",2);Wi([h()],ui.prototype,"q",2);Wi([h()],ui.prototype,"hits",2);Wi([h()],ui.prototype,"active",2);Wi([V("input")],ui.prototype,"input",2);ui=Wi([$("thread-search")],ui);var Uu=Object.defineProperty,qu=Object.getOwnPropertyDescriptor,ks=(t,e,i,s)=>{for(var n=s>1?void 0:s?qu(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Uu(e,i,n),n};let ji=class extends C{constructor(){super(...arguments),this.tools=null,this.box=!1,this.menuOpen=!1,this.renaming=!1,this.onOutside=t=>{this.menuOpen&&!t.composedPath().includes(this)&&(this.menuOpen=!1)},this.onKey=t=>{t.key==="Escape"&&this.menuOpen&&(t.preventDefault(),this.menuOpen=!1)}}connectedCallback(){super.connectedCallback(),this.unsubThreads=H(this,m,t=>t.threads),this.unsubCurrent=H(this,m,t=>t.currentThreadId),this.unsubMode=H(this,m,t=>t.rightPaneMode),m.getState().initThreads(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),this.unsubThreads?.(),this.unsubCurrent?.(),this.unsubMode?.(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey)}current(){const{threads:t,currentThreadId:e}=m.getState();return e==null?null:t.find(i=>i.id===e)??null}run(t){const e=this.current();this.menuOpen=!1,e&&(t==="pin"?ca(e):t==="delete"?sd(e):(this.renaming=!0,this.updateComplete.then(()=>{const i=this.querySelector("input");i?.focus(),i?.select()})))}async save(t){const e=this.current();this.renaming&&(this.renaming=!1,e&&await id(e,t))}toolIcon(t){if(!this.tools)return d;const e=t?Wa(t):m.getState().rightPaneMode,i=e&&this.tools.find(s=>s.key===e)||Fu;return a`<sc-icon class="mana-chat-title-tool" name="lucide-${i.icon}" title=${i.label} aria-label=${`In ${i.label}`}></sc-icon>`}newChatButton(){return a`<button type="button" class="mana-chat-title-btn mana-chat-new-btn" aria-label="New chat" title="New chat (⌘N)"
      @click=${()=>document.dispatchEvent(new CustomEvent("mana-new-chat"))}>
      <sc-icon name="lucide-square-pen"></sc-icon>
    </button>`}renderBox(t){return a`<div class="mana-chat-titlebar is-box">
      <span class="mana-chat-avatar" aria-hidden="true"><img src=${"/office-avatars/mana-owl.webp"} alt="" /></span>
      ${t?a`<button type="button" class="mana-chat-who" aria-label="Chat options" aria-haspopup="menu" aria-expanded=${this.menuOpen}
            title="Chat options" @click=${()=>{this.menuOpen=!this.menuOpen}}>
            <span class="mana-chat-who-name">Mana</span>
            <span class="mana-chat-who-sub"><span>${li(t)}</span><sc-icon name="lucide-chevron-down"></sc-icon></span>
          </button>`:a`<span class="mana-chat-who"><span class="mana-chat-who-name">Mana</span><span class="mana-chat-who-sub">New chat</span></span>`}
      ${this.menuOpen&&t?a`<div class="mana-chat-menu is-anchored" role="menu">${la(t,e=>this.run(e))}</div>`:d}
      ${this.newChatButton()}
    </div>`}render(){const t=this.current();return this.box&&!this.renaming?this.renderBox(t):t?this.renaming?a`<input class="mana-chat-title-input" aria-label="Chat name" .value=${t.title??""}
        @keydown=${e=>{e.key==="Enter"?(e.preventDefault(),this.save(e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.renaming=!1)}}
        @blur=${e=>void this.save(e.target.value)} />`:a`<div class="mana-chat-titlebar">
      ${this.toolIcon(t)}
      <span class="mana-chat-title" title="Double-click to rename" @dblclick=${()=>this.run("rename")}>${li(t)}</span>
      <button type="button" class="mana-chat-title-btn" aria-label="Chat options" aria-haspopup="menu" aria-expanded=${this.menuOpen}
        @click=${()=>{this.menuOpen=!this.menuOpen}}>
        <sc-icon name="lucide-chevron-down"></sc-icon>
      </button>
      ${this.menuOpen?a`<div class="mana-chat-menu is-anchored" role="menu">${la(t,e=>this.run(e))}</div>`:d}
      ${this.newChatButton()}
    </div>`:a`<div class="mana-chat-titlebar">${this.toolIcon(t)}<span class="mana-chat-title is-new">New chat</span>${this.newChatButton()}</div>`}};ks([v({attribute:!1})],ji.prototype,"tools",2);ks([v({type:Boolean})],ji.prototype,"box",2);ks([h()],ji.prototype,"menuOpen",2);ks([h()],ji.prototype,"renaming",2);ji=ks([$("chat-title-bar")],ji);const Hu=new Set,zu=(...t)=>(t.forEach(e=>Hu.add(e)),t.map(e=>`[${e}](#ask)`).join(" ")),Wu=zu("Who's Serdar?","Add a task: call the bank","What are my goals this week?","What is Mana?"),Ku=`Hi, I'm Mana, Serdar's AI assistant. This is his workspace, open for you to look around. What you change in the tools stays in your browser, and Serdar sees what you write here.

${Wu}`;function Ka(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ki=Ka();function od(t){ki=t}var ai={exec:()=>null};function Mi(t){let e=[];return i=>{let s=Math.max(0,Math.min(3,i-1)),n=e[s];return n||(n=t(s),e[s]=n),n}}function q(t,e=""){let i=typeof t=="string"?t:t.source,s={replace:(n,o)=>{let r=typeof o=="string"?o:o.source;return r=r.replace($t.caret,"$1"),i=i.replace(n,r),s},getRegex:()=>new RegExp(i,e)};return s}var Gu=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),$t={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:Mi(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:Mi(t=>new RegExp(`^ {0,${t}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`)),fencesBeginRegex:Mi(t=>new RegExp(`^ {0,${t}}(?:\`\`\`|~~~)`)),headingBeginRegex:Mi(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:Mi(t=>new RegExp(`^ {0,${t}}<(?:[a-z].*>|!--)`,"i")),blockquoteBeginRegex:Mi(t=>new RegExp(`^ {0,${t}}>`))},Yu=/^(?:[ \t]*(?:\n|$))+/,Vu=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Qu=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,Ss=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Xu=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Ga=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,ad=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,rd=q(ad).replace(/bull/g,Ga).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),Ju=q(ad).replace(/bull/g,Ga).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Ya=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,Zu=/^[^\n]+/,Va=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,tp=q(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Va).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),ep=q(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Ga).getRegex(),zn="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Qa=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,ip=q("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Qa).replace("tag",zn).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),ld=q(Ya).replace("hr",Ss).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",zn).getRegex(),sp=q(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",ld).getRegex(),Xa={blockquote:sp,code:Vu,def:tp,fences:Qu,heading:Xu,hr:Ss,html:ip,lheading:rd,list:ep,newline:Yu,paragraph:ld,table:ai,text:Zu},qr=q("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Ss).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",zn).getRegex(),np={...Xa,lheading:Ju,table:qr,paragraph:q(Ya).replace("hr",Ss).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",qr).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",zn).getRegex()},op={...Xa,html:q(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Qa).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:ai,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:q(Ya).replace("hr",Ss).replace("heading",` *#{1,6} *[^
]`).replace("lheading",rd).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},ap=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,rp=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,cd=/^( {2,}|\\)\n(?!\s*$)/,lp=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Ki=/[\p{P}\p{S}]/u,Wn=/[\s\p{P}\p{S}]/u,Ja=/[^\s\p{P}\p{S}]/u,cp=q(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Wn).getRegex(),dd=/(?!~)[\p{P}\p{S}]/u,dp=/(?!~)[\s\p{P}\p{S}]/u,hp=/(?:[^\s\p{P}\p{S}]|~)/u,up=q(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Gu?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),hd=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,pp=q(hd,"u").replace(/punct/g,Ki).getRegex(),mp=q(hd,"u").replace(/punct/g,dd).getRegex(),ud="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",fp=q(ud,"gu").replace(/notPunctSpace/g,Ja).replace(/punctSpace/g,Wn).replace(/punct/g,Ki).getRegex(),gp=q(ud,"gu").replace(/notPunctSpace/g,hp).replace(/punctSpace/g,dp).replace(/punct/g,dd).getRegex(),bp=q("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Ja).replace(/punctSpace/g,Wn).replace(/punct/g,Ki).getRegex(),vp=q(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Ki).getRegex(),yp="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",xp=q(yp,"gu").replace(/notPunctSpace/g,Ja).replace(/punctSpace/g,Wn).replace(/punct/g,Ki).getRegex(),wp=q(/\\(punct)/,"gu").replace(/punct/g,Ki).getRegex(),$p=q(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),kp=q(Qa).replace("(?:-->|$)","-->").getRegex(),Sp=q("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",kp).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),xn=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,Tp=q(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label",xn).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),pd=q(/^!?\[(label)\]\[(ref)\]/).replace("label",xn).replace("ref",Va).getRegex(),md=q(/^!?\[(ref)\](?:\[\])?/).replace("ref",Va).getRegex(),Cp=q("reflink|nolink(?!\\()","g").replace("reflink",pd).replace("nolink",md).getRegex(),Hr=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Za={_backpedal:ai,anyPunctuation:wp,autolink:$p,blockSkip:up,br:cd,code:rp,del:ai,delLDelim:ai,delRDelim:ai,emStrongLDelim:pp,emStrongRDelimAst:fp,emStrongRDelimUnd:bp,escape:ap,link:Tp,nolink:md,punctuation:cp,reflink:pd,reflinkSearch:Cp,tag:Sp,text:lp,url:ai},Ep={...Za,link:q(/^!?\[(label)\]\((.*?)\)/).replace("label",xn).getRegex(),reflink:q(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",xn).getRegex()},da={...Za,emStrongRDelimAst:gp,emStrongLDelim:mp,delLDelim:vp,delRDelim:xp,url:q(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",Hr).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:q(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",Hr).getRegex()},Dp={...da,br:q(cd).replace("{2,}","*").getRegex(),text:q(da.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Fs={normal:Xa,gfm:np,pedantic:op},Xi={normal:Za,gfm:da,breaks:Dp,pedantic:Ep},Pp={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},zr=t=>Pp[t];function ce(t,e){if(e){if($t.escapeTest.test(t))return t.replace($t.escapeReplace,zr)}else if($t.escapeTestNoEncode.test(t))return t.replace($t.escapeReplaceNoEncode,zr);return t}function Wr(t){try{t=encodeURI(t).replace($t.percentDecode,"%")}catch{return null}return t}function Kr(t,e){let i=t.replace($t.findPipe,(o,r,l)=>{let c=!1,u=r;for(;--u>=0&&l[u]==="\\";)c=!c;return c?"|":" |"}),s=i.split($t.splitPipe),n=0;if(s[0].trim()||s.shift(),s.length>0&&!s.at(-1)?.trim()&&s.pop(),e)if(s.length>e)s.splice(e);else for(;s.length<e;)s.push("");for(;n<s.length;n++)s[n]=s[n].trim().replace($t.slashPipe,"|");return s}function Be(t,e,i){let s=t.length;if(s===0)return"";let n=0;for(;n<s&&t.charAt(s-n-1)===e;)n++;return t.slice(0,s-n)}function Gr(t){let e=t.split(`
`),i=e.length-1;for(;i>=0&&$t.blankLine.test(e[i]);)i--;return e.length-i<=2?t:e.slice(0,i+1).join(`
`)}function Ap(t,e){if(t.indexOf(e[1])===-1)return-1;let i=0;for(let s=0;s<t.length;s++)if(t[s]==="\\")s++;else if(t[s]===e[0])i++;else if(t[s]===e[1]&&(i--,i<0))return s;return i>0?-2:-1}function Mp(t,e=0){let i=e,s="";for(let n of t)if(n==="	"){let o=4-i%4;s+=" ".repeat(o),i+=o}else s+=n,i++;return s}function Yr(t,e,i,s,n){let o=e.href,r=e.title||null,l=t[1].replace(n.other.outputLinkReplace,"$1");s.state.inLink=!0;let c={type:t[0].charAt(0)==="!"?"image":"link",raw:i,href:o,title:r,text:l,tokens:s.inlineTokens(l)};return s.state.inLink=!1,c}function _p(t,e,i){let s=t.match(i.other.indentCodeCompensation);if(s===null)return e;let n=s[1];return e.split(`
`).map(o=>{let r=o.match(i.other.beginningSpace);if(r===null)return o;let[l]=r;return l.length>=n.length?o.slice(n.length):o}).join(`
`)}var wn=class{options;rules;lexer;constructor(t){this.options=t||ki}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){let e=this.rules.block.code.exec(t);if(e){let i=this.options.pedantic?e[0]:Gr(e[0]),s=i.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:i,codeBlockStyle:"indented",text:s}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let i=e[0],s=_p(i,e[3]||"",this.rules);return{type:"code",raw:i,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:s}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let i=e[2].trim();if(this.rules.other.endingHash.test(i)){let s=Be(i,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceChar.test(s))&&(i=s.trim())}return{type:"heading",raw:Be(e[0],`
`),depth:e[1].length,text:i,tokens:this.lexer.inline(i)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:Be(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let i=Be(e[0],`
`).split(`
`),s="",n="",o=[];for(;i.length>0;){let r=!1,l=[],c;for(c=0;c<i.length;c++)if(this.rules.other.blockquoteStart.test(i[c]))l.push(i[c]),r=!0;else if(!r)l.push(i[c]);else break;i=i.slice(c);let u=l.join(`
`),p=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${u}`:u,n=n?`${n}
${p}`:p;let g=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(p,o,!0),this.lexer.state.top=g,i.length===0)break;let f=o.at(-1);if(f?.type==="code")break;if(f?.type==="blockquote"){let b=f,y=b.raw+`
`+i.join(`
`),x=this.blockquote(y);o[o.length-1]=x,s=s.substring(0,s.length-b.raw.length)+x.raw,n=n.substring(0,n.length-b.text.length)+x.text;break}else if(f?.type==="list"){let b=f,y=b.raw+`
`+i.join(`
`),x=this.list(y);o[o.length-1]=x,s=s.substring(0,s.length-f.raw.length)+x.raw,n=n.substring(0,n.length-b.raw.length)+x.raw,i=y.substring(o.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:o,text:n}}}list(t){let e=this.rules.block.list.exec(t);if(e){let i=e[1].trim(),s=i.length>1,n={type:"list",raw:"",ordered:s,start:s?+i.slice(0,-1):"",loose:!1,items:[]};i=s?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=s?i:"[*+-]");let o=this.rules.other.listItemRegex(i),r=!1;for(;t;){let c=!1,u="",p="";if(!(e=o.exec(t))||this.rules.block.hr.test(t))break;u=e[0],t=t.substring(u.length);let g=Mp(e[2].split(`
`,1)[0],e[1].length),f=t.split(`
`,1)[0],b=!g.trim(),y=0;if(this.options.pedantic?(y=2,p=g.trimStart()):b?y=e[1].length+1:(y=g.search(this.rules.other.nonSpaceChar),y=y>4?1:y,p=g.slice(y),y+=e[1].length),b&&this.rules.other.blankLine.test(f)&&(u+=f+`
`,t=t.substring(f.length+1),c=!0),!c){let x=this.rules.other.nextBulletRegex(y),w=this.rules.other.hrRegex(y),S=this.rules.other.fencesBeginRegex(y),U=this.rules.other.headingBeginRegex(y),z=this.rules.other.htmlBeginRegex(y),P=this.rules.other.blockquoteBeginRegex(y);for(;t;){let Q=t.split(`
`,1)[0],k;if(f=Q,this.options.pedantic?(f=f.replace(this.rules.other.listReplaceNesting,"  "),k=f):k=f.replace(this.rules.other.tabCharGlobal,"    "),S.test(f)||U.test(f)||z.test(f)||P.test(f)||x.test(f)||w.test(f))break;if(k.search(this.rules.other.nonSpaceChar)>=y||!f.trim())p+=`
`+k.slice(y);else{if(b||g.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||S.test(g)||U.test(g)||w.test(g))break;p+=`
`+f}b=!f.trim(),u+=Q+`
`,t=t.substring(Q.length+1),g=k.slice(y)}}n.loose||(r?n.loose=!0:this.rules.other.doubleBlankLine.test(u)&&(r=!0)),n.items.push({type:"list_item",raw:u,task:!!this.options.gfm&&this.rules.other.listIsTask.test(p),loose:!1,text:p,tokens:[]}),n.raw+=u}let l=n.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;n.raw=n.raw.trimEnd();for(let c of n.items){this.lexer.state.top=!1,c.tokens=this.lexer.blockTokens(c.text,[]);let u=c.tokens[0];if(c.task&&(u?.type==="text"||u?.type==="paragraph")){c.text=c.text.replace(this.rules.other.listReplaceTask,""),u.raw=u.raw.replace(this.rules.other.listReplaceTask,""),u.text=u.text.replace(this.rules.other.listReplaceTask,"");for(let g=this.lexer.inlineQueue.length-1;g>=0;g--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[g].src)){this.lexer.inlineQueue[g].src=this.lexer.inlineQueue[g].src.replace(this.rules.other.listReplaceTask,"");break}let p=this.rules.other.listTaskCheckbox.exec(c.raw);if(p){let g={type:"checkbox",raw:p[0]+" ",checked:p[0]!=="[ ]"};c.checked=g.checked,n.loose?c.tokens[0]&&["paragraph","text"].includes(c.tokens[0].type)&&"tokens"in c.tokens[0]&&c.tokens[0].tokens?(c.tokens[0].raw=g.raw+c.tokens[0].raw,c.tokens[0].text=g.raw+c.tokens[0].text,c.tokens[0].tokens.unshift(g)):c.tokens.unshift({type:"paragraph",raw:g.raw,text:g.raw,tokens:[g]}):c.tokens.unshift(g)}}else c.task&&(c.task=!1);if(!n.loose){let p=c.tokens.filter(f=>f.type==="space"),g=p.length>0&&p.some(f=>this.rules.other.anyLine.test(f.raw));n.loose=g}}if(n.loose)for(let c of n.items){c.loose=!0;for(let u of c.tokens)u.type==="text"&&(u.type="paragraph")}return n}}html(t){let e=this.rules.block.html.exec(t);if(e){let i=Gr(e[0]);return{type:"html",block:!0,raw:i,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:i}}}def(t){let e=this.rules.block.def.exec(t);if(e){let i=e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),s=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",n=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:i,raw:Be(e[0],`
`),href:s,title:n}}}table(t){let e=this.rules.block.table.exec(t);if(!e||!this.rules.other.tableDelimiter.test(e[2]))return;let i=Kr(e[1]),s=e[2].replace(this.rules.other.tableAlignChars,"").split("|"),n=e[3]?.trim()?e[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:Be(e[0],`
`),header:[],align:[],rows:[]};if(i.length===s.length){for(let r of s)this.rules.other.tableAlignRight.test(r)?o.align.push("right"):this.rules.other.tableAlignCenter.test(r)?o.align.push("center"):this.rules.other.tableAlignLeft.test(r)?o.align.push("left"):o.align.push(null);for(let r=0;r<i.length;r++)o.header.push({text:i[r],tokens:this.lexer.inline(i[r]),header:!0,align:o.align[r]});for(let r of n)o.rows.push(Kr(r,o.header.length).map((l,c)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:o.align[c]})));return o}}lheading(t){let e=this.rules.block.lheading.exec(t);if(e){let i=e[1].trim();return{type:"heading",raw:Be(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:i,tokens:this.lexer.inline(i)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let i=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:i,tokens:this.lexer.inline(i)}}}text(t){let e=this.rules.block.text.exec(t);if(e)return{type:"text",raw:e[0],text:e[0],tokens:this.lexer.inline(e[0])}}escape(t){let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){let e=this.rules.inline.link.exec(t);if(e){let i=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(i)){if(!this.rules.other.endAngleBracket.test(i))return;let o=Be(i.slice(0,-1),"\\");if((i.length-o.length)%2===0)return}else{let o=Ap(e[2],"()");if(o===-2)return;if(o>-1){let r=(e[0].indexOf("!")===0?5:4)+e[1].length+o;e[2]=e[2].substring(0,o),e[0]=e[0].substring(0,r).trim(),e[3]=""}}let s=e[2],n="";if(this.options.pedantic){let o=this.rules.other.pedanticHrefTitle.exec(s);o&&(s=o[1],n=o[3])}else n=e[3]?e[3].slice(1,-1):"";return s=s.trim(),this.rules.other.startAngleBracket.test(s)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(i)?s=s.slice(1):s=s.slice(1,-1)),Yr(e,{href:s&&s.replace(this.rules.inline.anyPunctuation,"$1"),title:n&&n.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,e){let i;if((i=this.rules.inline.reflink.exec(t))||(i=this.rules.inline.nolink.exec(t))){let s=(i[2]||i[1]).replace(this.rules.other.multipleSpaceGlobal," "),n=e[s.toLowerCase()];if(!n){let o=i[0].charAt(0);return{type:"text",raw:o,text:o}}return Yr(i,n,i[0],this.lexer,this.rules)}}emStrong(t,e,i=""){let s=this.rules.inline.emStrongLDelim.exec(t);if(!(!s||!s[1]&&!s[2]&&!s[3]&&!s[4]||s[4]&&i.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[3])||!i||this.rules.inline.punctuation.exec(i))){let n=[...s[0]].length-1,o,r,l=n,c=0,u=s[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(u.lastIndex=0,e=e.slice(-1*t.length+n);(s=u.exec(e))!==null;){if(o=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!o)continue;if(r=[...o].length,s[3]||s[4]){l+=r;continue}else if((s[5]||s[6])&&n%3&&!((n+r)%3)){c+=r;continue}if(l-=r,l>0)continue;r=Math.min(r,r+l+c);let p=[...s[0]][0].length,g=t.slice(0,n+s.index+p+r);if(Math.min(n,r)%2){let b=g.slice(1,-1);return{type:"em",raw:g,text:b,tokens:this.lexer.inlineTokens(b)}}let f=g.slice(2,-2);return{type:"strong",raw:g,text:f,tokens:this.lexer.inlineTokens(f)}}}}codespan(t){let e=this.rules.inline.code.exec(t);if(e){let i=e[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(i),n=this.rules.other.startingSpaceChar.test(i)&&this.rules.other.endingSpaceChar.test(i);return s&&n&&(i=i.substring(1,i.length-1)),{type:"codespan",raw:e[0],text:i}}}br(t){let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,e,i=""){let s=this.rules.inline.delLDelim.exec(t);if(s&&(!s[1]||!i||this.rules.inline.punctuation.exec(i))){let n=[...s[0]].length-1,o,r,l=n,c=this.rules.inline.delRDelim;for(c.lastIndex=0,e=e.slice(-1*t.length+n);(s=c.exec(e))!==null;){if(o=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!o||(r=[...o].length,r!==n))continue;if(s[3]||s[4]){l+=r;continue}if(l-=r,l>0)continue;r=Math.min(r,r+l);let u=[...s[0]][0].length,p=t.slice(0,n+s.index+u+r),g=p.slice(n,-n);return{type:"del",raw:p,text:g,tokens:this.lexer.inlineTokens(g)}}}}autolink(t){let e=this.rules.inline.autolink.exec(t);if(e){let i,s;return e[2]==="@"?(i=e[1],s="mailto:"+i):(i=e[1],s=i),{type:"link",raw:e[0],text:i,href:s,tokens:[{type:"text",raw:i,text:i}]}}}url(t){let e;if(e=this.rules.inline.url.exec(t)){let i,s;if(e[2]==="@")i=e[0],s="mailto:"+i;else{let n;do n=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(n!==e[0]);i=e[0],e[1]==="www."?s="http://"+e[0]:s=e[0]}return{type:"link",raw:e[0],text:i,href:s,tokens:[{type:"text",raw:i,text:i}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let i=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:e[0],escaped:i}}}},Wt=class ha{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||ki,this.options.tokenizer=this.options.tokenizer||new wn,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let i={other:$t,block:Fs.normal,inline:Xi.normal};this.options.pedantic?(i.block=Fs.pedantic,i.inline=Xi.pedantic):this.options.gfm&&(i.block=Fs.gfm,this.options.breaks?i.inline=Xi.breaks:i.inline=Xi.gfm),this.tokenizer.rules=i}static get rules(){return{block:Fs,inline:Xi}}static lex(e,i){return new ha(i).lex(e)}static lexInline(e,i){return new ha(i).inlineTokens(e)}lex(e){e=e.replace($t.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let i=0;i<this.inlineQueue.length;i++){let s=this.inlineQueue[i];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,i=[],s=!1){this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace($t.tabCharGlobal,"    ").replace($t.spaceLine,""));let n=1/0;for(;e;){if(e.length<n)n=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let o;if(this.options.extensions?.block?.some(l=>(o=l.call({lexer:this},e,i))?(e=e.substring(o.raw.length),i.push(o),!0):!1))continue;if(o=this.tokenizer.space(e)){e=e.substring(o.raw.length);let l=i.at(-1);o.raw.length===1&&l!==void 0?l.raw+=`
`:i.push(o);continue}if(o=this.tokenizer.code(e)){e=e.substring(o.raw.length);let l=i.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.at(-1).src=l.text):i.push(o);continue}if(o=this.tokenizer.fences(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.heading(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.hr(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.blockquote(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.list(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.html(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.def(e)){e=e.substring(o.raw.length);let l=i.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.raw,this.inlineQueue.at(-1).src=l.text):this.tokens.links[o.tag]||(this.tokens.links[o.tag]={href:o.href,title:o.title},i.push(o));continue}if(o=this.tokenizer.table(e)){e=e.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.lheading(e)){e=e.substring(o.raw.length),i.push(o);continue}let r=e;if(this.options.extensions?.startBlock){let l=1/0,c=e.slice(1),u;this.options.extensions.startBlock.forEach(p=>{u=p.call({lexer:this},c),typeof u=="number"&&u>=0&&(l=Math.min(l,u))}),l<1/0&&l>=0&&(r=e.substring(0,l+1))}if(this.state.top&&(o=this.tokenizer.paragraph(r))){let l=i.at(-1);s&&l?.type==="paragraph"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):i.push(o),s=r.length!==e.length,e=e.substring(o.raw.length);continue}if(o=this.tokenizer.text(e)){e=e.substring(o.raw.length);let l=i.at(-1);l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):i.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,i}inline(e,i=[]){return this.inlineQueue.push({src:e,tokens:i}),i}inlineTokens(e,i=[]){this.tokenizer.lexer=this;let s=e,n=null;if(this.tokens.links){let u=Object.keys(this.tokens.links);if(u.length>0)for(;(n=this.tokenizer.rules.inline.reflinkSearch.exec(s))!==null;)u.includes(n[0].slice(n[0].lastIndexOf("[")+1,-1))&&(s=s.slice(0,n.index)+"["+"a".repeat(n[0].length-2)+"]"+s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(n=this.tokenizer.rules.inline.anyPunctuation.exec(s))!==null;)s=s.slice(0,n.index)+"++"+s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let o;for(;(n=this.tokenizer.rules.inline.blockSkip.exec(s))!==null;)o=n[2]?n[2].length:0,s=s.slice(0,n.index+o)+"["+"a".repeat(n[0].length-o-2)+"]"+s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);s=this.options.hooks?.emStrongMask?.call({lexer:this},s)??s;let r=!1,l="",c=1/0;for(;e;){if(e.length<c)c=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(l=""),r=!1;let u;if(this.options.extensions?.inline?.some(g=>(u=g.call({lexer:this},e,i))?(e=e.substring(u.raw.length),i.push(u),!0):!1))continue;if(u=this.tokenizer.escape(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.tag(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.link(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(u.raw.length);let g=i.at(-1);u.type==="text"&&g?.type==="text"?(g.raw+=u.raw,g.text+=u.text):i.push(u);continue}if(u=this.tokenizer.emStrong(e,s,l)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.codespan(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.br(e)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.del(e,s,l)){e=e.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.autolink(e)){e=e.substring(u.raw.length),i.push(u);continue}if(!this.state.inLink&&(u=this.tokenizer.url(e))){e=e.substring(u.raw.length),i.push(u);continue}let p=e;if(this.options.extensions?.startInline){let g=1/0,f=e.slice(1),b;this.options.extensions.startInline.forEach(y=>{b=y.call({lexer:this},f),typeof b=="number"&&b>=0&&(g=Math.min(g,b))}),g<1/0&&g>=0&&(p=e.substring(0,g+1))}if(u=this.tokenizer.inlineText(p)){e=e.substring(u.raw.length),u.raw.slice(-1)!=="_"&&(l=u.raw.slice(-1)),r=!0;let g=i.at(-1);g?.type==="text"?(g.raw+=u.raw,g.text+=u.text):i.push(u);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return i}infiniteLoopError(e){let i="Infinite loop on byte: "+e;if(this.options.silent)console.error(i);else throw new Error(i)}},$n=class{options;parser;constructor(t){this.options=t||ki}space(t){return""}code({text:t,lang:e,escaped:i}){let s=(e||"").match($t.notSpaceStart)?.[0],n=t.replace($t.endingNewline,"")+`
`;return s?'<pre><code class="language-'+ce(s)+'">'+(i?n:ce(n,!0))+`</code></pre>
`:"<pre><code>"+(i?n:ce(n,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,i=t.start,s="";for(let r=0;r<t.items.length;r++){let l=t.items[r];s+=this.listitem(l)}let n=e?"ol":"ul",o=e&&i!==1?' start="'+i+'"':"";return"<"+n+o+`>
`+s+"</"+n+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",i="";for(let n=0;n<t.header.length;n++)i+=this.tablecell(t.header[n]);e+=this.tablerow({text:i});let s="";for(let n=0;n<t.rows.length;n++){let o=t.rows[n];i="";for(let r=0;r<o.length;r++)i+=this.tablecell(o[r]);s+=this.tablerow({text:i})}return s&&(s=`<tbody>${s}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+s+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),i=t.header?"th":"td";return(t.align?`<${i} align="${t.align}">`:`<${i}>`)+e+`</${i}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${ce(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,tokens:i}){let s=this.parser.parseInline(i),n=Wr(t);if(n===null)return s;t=n;let o='<a href="'+t+'"';return e&&(o+=' title="'+ce(e)+'"'),o+=">"+s+"</a>",o}image({href:t,title:e,text:i,tokens:s}){s&&(i=this.parser.parseInline(s,this.parser.textRenderer));let n=Wr(t);if(n===null)return ce(i);t=n;let o=`<img src="${t}" alt="${ce(i)}"`;return e&&(o+=` title="${ce(e)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:ce(t.text)}},tr=class{strong({text:t}){return t}em({text:t}){return t}codespan({text:t}){return t}del({text:t}){return t}html({text:t}){return t}text({text:t}){return t}link({text:t}){return""+t}image({text:t}){return""+t}br(){return""}checkbox({raw:t}){return t}},Kt=class ua{options;renderer;textRenderer;constructor(e){this.options=e||ki,this.options.renderer=this.options.renderer||new $n,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new tr}static parse(e,i){return new ua(i).parse(e)}static parseInline(e,i){return new ua(i).parseInline(e)}parse(e){this.renderer.parser=this;let i="";for(let s=0;s<e.length;s++){let n=e[s];if(this.options.extensions?.renderers?.[n.type]){let r=n,l=this.options.extensions.renderers[r.type].call({parser:this},r);if(l!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(r.type)){i+=l||"";continue}}let o=n;switch(o.type){case"space":{i+=this.renderer.space(o);break}case"hr":{i+=this.renderer.hr(o);break}case"heading":{i+=this.renderer.heading(o);break}case"code":{i+=this.renderer.code(o);break}case"table":{i+=this.renderer.table(o);break}case"blockquote":{i+=this.renderer.blockquote(o);break}case"list":{i+=this.renderer.list(o);break}case"checkbox":{i+=this.renderer.checkbox(o);break}case"html":{i+=this.renderer.html(o);break}case"def":{i+=this.renderer.def(o);break}case"paragraph":{i+=this.renderer.paragraph(o);break}case"text":{i+=this.renderer.text(o);break}default:{let r='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(r),"";throw new Error(r)}}}return i}parseInline(e,i=this.renderer){this.renderer.parser=this;let s="";for(let n=0;n<e.length;n++){let o=e[n];if(this.options.extensions?.renderers?.[o.type]){let l=this.options.extensions.renderers[o.type].call({parser:this},o);if(l!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(o.type)){s+=l||"";continue}}let r=o;switch(r.type){case"escape":{s+=i.text(r);break}case"html":{s+=i.html(r);break}case"link":{s+=i.link(r);break}case"image":{s+=i.image(r);break}case"checkbox":{s+=i.checkbox(r);break}case"strong":{s+=i.strong(r);break}case"em":{s+=i.em(r);break}case"codespan":{s+=i.codespan(r);break}case"br":{s+=i.br(r);break}case"del":{s+=i.del(r);break}case"text":{s+=i.text(r);break}default:{let l='Token with "'+r.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return s}},as=class{options;block;constructor(t){this.options=t||ki}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?Wt.lex:Wt.lexInline}provideParser(t=this.block){return t?Kt.parse:Kt.parseInline}},fd=class{defaults=Ka();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Kt;Renderer=$n;TextRenderer=tr;Lexer=Wt;Tokenizer=wn;Hooks=as;constructor(...t){this.use(...t)}walkTokens(t,e){let i=[];for(let s of t)switch(i=i.concat(e.call(this,s)),s.type){case"table":{let n=s;for(let o of n.header)i=i.concat(this.walkTokens(o.tokens,e));for(let o of n.rows)for(let r of o)i=i.concat(this.walkTokens(r.tokens,e));break}case"list":{let n=s;i=i.concat(this.walkTokens(n.items,e));break}default:{let n=s;this.defaults.extensions?.childTokens?.[n.type]?this.defaults.extensions.childTokens[n.type].forEach(o=>{let r=n[o].flat(1/0);i=i.concat(this.walkTokens(r,e))}):n.tokens&&(i=i.concat(this.walkTokens(n.tokens,e)))}}return i}use(...t){let e=this.defaults.extensions||{renderers:{},childTokens:{}};return t.forEach(i=>{let s={...i};if(s.async=this.defaults.async||s.async||!1,i.extensions&&(i.extensions.forEach(n=>{if(!n.name)throw new Error("extension name required");if("renderer"in n){let o=e.renderers[n.name];o?e.renderers[n.name]=function(...r){let l=n.renderer.apply(this,r);return l===!1&&(l=o.apply(this,r)),l}:e.renderers[n.name]=n.renderer}if("tokenizer"in n){if(!n.level||n.level!=="block"&&n.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=e[n.level];o?o.unshift(n.tokenizer):e[n.level]=[n.tokenizer],n.start&&(n.level==="block"?e.startBlock?e.startBlock.push(n.start):e.startBlock=[n.start]:n.level==="inline"&&(e.startInline?e.startInline.push(n.start):e.startInline=[n.start]))}"childTokens"in n&&n.childTokens&&(e.childTokens[n.name]=n.childTokens)}),s.extensions=e),i.renderer){let n=this.defaults.renderer||new $n(this.defaults);for(let o in i.renderer){if(!(o in n))throw new Error(`renderer '${o}' does not exist`);if(["options","parser"].includes(o))continue;let r=o,l=i.renderer[r],c=n[r];n[r]=(...u)=>{let p=l.apply(n,u);return p===!1&&(p=c.apply(n,u)),p||""}}s.renderer=n}if(i.tokenizer){let n=this.defaults.tokenizer||new wn(this.defaults);for(let o in i.tokenizer){if(!(o in n))throw new Error(`tokenizer '${o}' does not exist`);if(["options","rules","lexer"].includes(o))continue;let r=o,l=i.tokenizer[r],c=n[r];n[r]=(...u)=>{let p=l.apply(n,u);return p===!1&&(p=c.apply(n,u)),p}}s.tokenizer=n}if(i.hooks){let n=this.defaults.hooks||new as;for(let o in i.hooks){if(!(o in n))throw new Error(`hook '${o}' does not exist`);if(["options","block"].includes(o))continue;let r=o,l=i.hooks[r],c=n[r];as.passThroughHooks.has(o)?n[r]=u=>{if(this.defaults.async&&as.passThroughHooksRespectAsync.has(o))return(async()=>{let g=await l.call(n,u);return c.call(n,g)})();let p=l.call(n,u);return c.call(n,p)}:n[r]=(...u)=>{if(this.defaults.async)return(async()=>{let g=await l.apply(n,u);return g===!1&&(g=await c.apply(n,u)),g})();let p=l.apply(n,u);return p===!1&&(p=c.apply(n,u)),p}}s.hooks=n}if(i.walkTokens){let n=this.defaults.walkTokens,o=i.walkTokens;s.walkTokens=function(r){let l=[];return l.push(o.call(this,r)),n&&(l=l.concat(n.call(this,r))),l}}this.defaults={...this.defaults,...s}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return Wt.lex(t,e??this.defaults)}parser(t,e){return Kt.parse(t,e??this.defaults)}parseMarkdown(t){return(e,i)=>{let s={...i},n={...this.defaults,...s},o=this.onError(!!n.silent,!!n.async);if(this.defaults.async===!0&&s.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(n.hooks&&(n.hooks.options=n,n.hooks.block=t),n.async)return(async()=>{let r=n.hooks?await n.hooks.preprocess(e):e,l=await(n.hooks?await n.hooks.provideLexer(t):t?Wt.lex:Wt.lexInline)(r,n),c=n.hooks?await n.hooks.processAllTokens(l):l;n.walkTokens&&await Promise.all(this.walkTokens(c,n.walkTokens));let u=await(n.hooks?await n.hooks.provideParser(t):t?Kt.parse:Kt.parseInline)(c,n);return n.hooks?await n.hooks.postprocess(u):u})().catch(o);try{n.hooks&&(e=n.hooks.preprocess(e));let r=(n.hooks?n.hooks.provideLexer(t):t?Wt.lex:Wt.lexInline)(e,n);n.hooks&&(r=n.hooks.processAllTokens(r)),n.walkTokens&&this.walkTokens(r,n.walkTokens);let l=(n.hooks?n.hooks.provideParser(t):t?Kt.parse:Kt.parseInline)(r,n);return n.hooks&&(l=n.hooks.postprocess(l)),l}catch(r){return o(r)}}}onError(t,e){return i=>{if(i.message+=`
Please report this to https://github.com/markedjs/marked.`,t){let s="<p>An error occurred:</p><pre>"+ce(i.message+"",!0)+"</pre>";return e?Promise.resolve(s):s}if(e)return Promise.reject(i);throw i}}},pi=new fd;function G(t,e){return pi.parse(t,e)}G.options=G.setOptions=function(t){return pi.setOptions(t),G.defaults=pi.defaults,od(G.defaults),G};G.getDefaults=Ka;G.defaults=ki;G.use=function(...t){return pi.use(...t),G.defaults=pi.defaults,od(G.defaults),G};G.walkTokens=function(t,e){return pi.walkTokens(t,e)};G.parseInline=pi.parseInline;G.Parser=Kt;G.parser=Kt.parse;G.Renderer=$n;G.TextRenderer=tr;G.Lexer=Wt;G.lexer=Wt.lex;G.Tokenizer=wn;G.Hooks=as;G.parse=G;G.options;G.setOptions;G.use;G.walkTokens;G.parseInline;Kt.parse;Wt.lex;const Ip=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Op=new fd({gfm:!0,renderer:{html(t){return Ip(t.text)}}}),Lp=new Set(["p","br","hr","strong","b","em","i","del","s","code","pre","kbd","sup","sub","h1","h2","h3","h4","h5","h6","ul","ol","li","blockquote","a","img","table","thead","tbody","tr","th","td","input","span"]),Rp=new Set(["script","style","iframe","object","embed","template","noscript","svg","math","form","textarea","select","button"]),Np=/^(https?:|mailto:|\/|#|\.{0,2}\/)/i,Fp=/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);)/i;function Bp(t){const e=t.tagName.toLowerCase();for(const i of Array.from(t.attributes)){const s=i.name.toLowerCase(),n=i.value.trim();let o=!1;e==="a"&&s==="href"?o=Np.test(n):e==="a"&&s==="title"?o=!0:e==="img"&&s==="src"?o=Fp.test(n):e==="img"&&(s==="alt"||s==="title")?o=!0:e==="ol"&&s==="start"?o=/^\d+$/.test(n):(e==="th"||e==="td")&&s==="align"?o=/^(left|right|center)$/.test(n):e==="code"&&s==="class"?o=/^language-[\w+-]+$/.test(n):e==="input"&&(s==="type"||s==="checked"||s==="disabled")&&(o=s!=="type"||n==="checkbox"),o||t.removeAttribute(i.name)}e==="a"&&!(t.getAttribute("href")??"").startsWith("#/")&&(t.setAttribute("target","_blank"),t.setAttribute("rel","noopener noreferrer")),e==="input"&&t.setAttribute("disabled","")}function jp(t){const e=document.createElement("template");e.innerHTML=t;const i=s=>{for(const n of Array.from(s.children)){const o=n.tagName.toLowerCase();if(Rp.has(o)){n.remove();continue}if(i(n),!Lp.has(o)||o==="input"&&n.getAttribute("type")!=="checkbox"){n.replaceWith(...Array.from(n.childNodes));continue}Bp(n)}};return i(e.content),e.innerHTML}function er(t){return jp(Op.parse(t,{async:!1}))}const Vr=t=>Array.from(t.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu),e=>({value:e[0].toLowerCase(),start:e.index,end:e.index+e[0].length})),Up=(t,e)=>{const i=t.toLowerCase().indexOf(e.toLowerCase());return i<0?null:{start:i,end:i+e.length}};function gd(t,e){if(!t.trim())return null;const i=e.trim().replace(/^\s*["“]|["”]\s*$/g,"");if(i.length<4)return null;const s=i.split(/(?:\.{3}|…)/).map(n=>n.trim()).filter(n=>n.length>=4).sort((n,o)=>o.length-n.length);for(const n of s.length?s:[i]){const o=Up(t,n);if(o)return o;const r=Vr(n);if(r.length<2)continue;const l=Vr(t);for(let c=0;c<=l.length-r.length;c++){let u=!0;for(let f=0;f<r.length;f++)if(l[c+f]?.value!==r[f]?.value){u=!1;break}const p=l[c],g=l[c+r.length-1];if(u&&p&&g)return{start:p.start,end:g.end}}}return null}var qp=Object.defineProperty,Hp=Object.getOwnPropertyDescriptor,Gi=(t,e,i,s)=>{for(var n=s>1?void 0:s?Hp(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&qp(e,i,n),n};function zp(t){if(!t)return;const e=document.createElement("div");e.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);cursor:zoom-out;padding:2rem;opacity:0;transition:opacity .12s ease;";const i=document.createElement("img");i.src=t,i.style.cssText="max-width:95vw;max-height:95vh;object-fit:contain;border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.5);",e.appendChild(i);const s=()=>{e.remove(),document.removeEventListener("keydown",n)},n=o=>{o.key==="Escape"&&s()};e.addEventListener("click",s),document.addEventListener("keydown",n),document.body.appendChild(e),requestAnimationFrame(()=>{e.style.opacity="1"})}let mi=class extends C{constructor(){super(...arguments),this.chatRole="user",this.content="",this.attachments=[],this.pending=!1,this.publisherReferences=!1,this.referenceFrame=null}disconnectedCallback(){super.disconnectedCallback(),this.referenceFrame!=null&&cancelAnimationFrame(this.referenceFrame)}updated(){this.referenceFrame!=null&&cancelAnimationFrame(this.referenceFrame),this.referenceFrame=requestAnimationFrame(()=>{this.referenceFrame=null,this.markPublisherReferences()})}markPublisherReferences(){const t=this.querySelector(".chat-md");if(!t)return;for(const n of Array.from(t.querySelectorAll(".chat-draft-ref")))n.replaceWith(document.createTextNode(n.textContent??""));if(t.normalize(),!this.publisherReferences||this.chatRole!=="mentor")return;const e=document.querySelector("publisher-editor textarea[data-draft-body]")?.value??"";if(!e)return;const i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest("a, code, pre, .chat-draft-ref")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),s=[];for(;i.nextNode();)s.push(i.currentNode);for(const n of s){const o=n.data,r=Array.from(o.matchAll(/["“]([^"“”\n]{4,320})["”]/g)).filter(u=>u[1]&&gd(e,u[1]));if(!r.length)continue;const l=document.createDocumentFragment();let c=0;for(const u of r){const p=u.index??0;l.append(o.slice(c,p));const g=document.createElement("span");g.className="chat-draft-ref";const f=u[1];f&&(g.dataset.publisherReference=f,g.tabIndex=0,g.setAttribute("role","link"),g.setAttribute("aria-label",`Show “${f}” in the Publisher draft`),g.title="Show this in the draft",g.textContent=u[0],l.append(g),c=p+u[0].length)}l.append(o.slice(c)),n.replaceWith(l)}}sendSuggestion(t){const i=(t instanceof Element?t.closest('a[href="#ask"]'):null)?.textContent?.trim();return i?(document.dispatchEvent(new CustomEvent("mana-chat-ask",{detail:{text:i}})),!0):!1}openPublisherReference(t){const i=(t instanceof Element?t.closest(".chat-draft-ref"):null)?.dataset.publisherReference;return i?(document.dispatchEvent(new CustomEvent("publisher-reference",{detail:{text:i}})),!0):!1}renderBody(){return this.content?this.chatRole==="mentor"?a`<div class="chat-md">${X(er(this.content))}</div>`:a`<span class="whitespace-pre-wrap break-words">${this.content}</span>`:this.chatRole==="mentor"&&this.pending?a`<span
          class="thinking inline-flex items-center gap-1 text-muted"
          aria-label="Mana is thinking"
          role="status"
        >
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
        </span>`:""}renderAttachments(){return this.attachments?.length?a`
      <div class="mt-2 flex flex-wrap gap-2">
        ${this.attachments.map(t=>a`
            <img
              src="${t.url}"
              loading="lazy"
              class="max-h-48 rounded-lg border border-line cursor-zoom-in"
              alt=""
              @click=${()=>zp(t.url)}
            />
          `)}
      </div>
    `:null}render(){return this.chatRole==="mentor"?a`
        <div class="text-ink text-base leading-[1.65] max-w-full min-w-0 break-words"
          @click=${t=>{(this.sendSuggestion(t.target)||this.openPublisherReference(t.target))&&t.preventDefault()}}
          @keydown=${t=>{(t.key==="Enter"||t.key===" ")&&this.openPublisherReference(t.target)&&t.preventDefault()}}>
          ${this.renderBody()}
          ${this.renderAttachments()}
        </div>
      `:this.chatRole==="error"?a`
        <div class="text-red-500 text-base leading-[1.6] italic">
          ${this.renderBody()}
        </div>
      `:a`
      <div class="flex flex-col items-end">
        <div class="chat-user-bubble px-4 py-2.5 rounded-2xl max-w-[85%] text-base leading-[1.6]">
          ${this.renderBody()}
          ${this.renderAttachments()}
        </div>
      </div>
    `}};Gi([v()],mi.prototype,"chatRole",2);Gi([v()],mi.prototype,"content",2);Gi([v({type:Array})],mi.prototype,"attachments",2);Gi([v({type:Boolean})],mi.prototype,"pending",2);Gi([v({type:Boolean})],mi.prototype,"publisherReferences",2);mi=Gi([$("chat-message")],mi);var Wp=Object.defineProperty,Kp=Object.getOwnPropertyDescriptor,Kn=(t,e,i,s)=>{for(var n=s>1?void 0:s?Kp(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Wp(e,i,n),n};function Gp(t){return new Date(t*1e3).toLocaleString("en-US",{timeZone:"Asia/Kuala_Lumpur",weekday:"short",month:"short",day:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).replace(/(\d), (\d{4}),/,"$1 $2")}let cs=class extends C{constructor(){super(...arguments),this.live=[],this.pending=[],this.prevThreadId=null,this.liveMentorId=null,this.frozenMessages=null,this.onUserSend=t=>{const e=t.detail;if(!e)return;const i=`live_user_${Date.now()}`,s=`live_mentor_${Date.now()}`;this.liveMentorId=s,this.frozenMessages||(this.frozenMessages=m.getState().messages),this.live=[...this.live,{id:i,role:"user",content:e.text,attachments:e.attachments.map(n=>({url:n.url}))},{id:s,role:"mentor",content:"",attachments:[]}],e.liveDetail.append=n=>this.appendToMentor(s,n),e.liveDetail.finalize=()=>{this.liveMentorId=null},this.updateComplete.then(()=>this.scrollToBottom())},this.onQueueAdd=t=>{const e=t.detail;e&&(this.pending=[...this.pending,{id:e.id,text:e.text,attachments:e.attachments??[]}],this.updateComplete.then(()=>this.scrollToBottom()))},this.onQueueRemove=t=>{const e=t.detail?.id;e&&(this.pending=this.pending.filter(i=>i.id!==e))},this.onQueueClear=()=>{this.pending=[]},this.onSlashMessage=t=>{const e=t.detail;if(!e)return;const i=`slash_user_${Date.now()}`,s=`slash_mentor_${Date.now()}`;this.frozenMessages||(this.frozenMessages=m.getState().messages),this.live=[...this.live,{id:i,role:"user",content:e.user,attachments:[]},{id:s,role:"mentor",content:e.mentor,attachments:[]}],this.updateComplete.then(()=>this.scrollToBottom())}}appendToMentor(t,e){this.live=this.live.map(s=>s.id===t?{...s,content:s.content+e}:s);const i=this.renderRoot.querySelector(`chat-message[data-live-id="${t}"]`);i&&(i.content=(i.content||"")+e),requestAnimationFrame(()=>this.scrollToBottom())}scrollToBottom(){const t=this.scroller;t&&(t.scrollTop=t.scrollHeight)}createRenderRoot(){const t=super.createRenderRoot();return this.style.display="block",t}connectedCallback(){super.connectedCallback(),this.unsubMessages=H(this,m,t=>t.messages),this.unsubCurrent=H(this,m,t=>t.currentThreadId),this.unsubThreads=H(this,m,t=>t.threads),this.unsubMode=H(this,m,t=>t.rightPaneMode),this.prevThreadId=m.getState().currentThreadId,m.subscribe((t,e)=>{t.messages!==e.messages&&(this.liveMentorId||(this.live=[],this.frozenMessages=null)),t.currentThreadId!==this.prevThreadId&&(this.prevThreadId=t.currentThreadId,this.live=[],this.pending=[],this.liveMentorId=null,this.frozenMessages=null)}),document.addEventListener("user-send",this.onUserSend),document.addEventListener("slash-message",this.onSlashMessage),document.addEventListener("queue-add",this.onQueueAdd),document.addEventListener("queue-remove",this.onQueueRemove),document.addEventListener("queue-clear",this.onQueueClear)}disconnectedCallback(){super.disconnectedCallback(),this.unsubMessages?.(),this.unsubCurrent?.(),this.unsubThreads?.(),this.unsubMode?.(),document.removeEventListener("user-send",this.onUserSend),document.removeEventListener("slash-message",this.onSlashMessage),document.removeEventListener("queue-add",this.onQueueAdd),document.removeEventListener("queue-remove",this.onQueueRemove),document.removeEventListener("queue-clear",this.onQueueClear)}updated(){requestAnimationFrame(()=>this.scrollToBottom())}extractAttachments(t){const e=t.tool_calls;return e&&Array.isArray(e.attachments)?e.attachments:[]}mapRole(t){return t.role==="user"?"user":(t.role==="mentor","mentor")}render(){const t=m.getState(),{threads:e,currentThreadId:i}=t,s=this.frozenMessages??t.messages;Rc[Na(t)];const n=i?e.find(o=>o.id===i)??null:null;return a`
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
            ${n&&s.length?a`<div class="text-center text-xs text-muted -mb-3"><span class="mana-chat-day">${Gp(n.started_at)}</span></div>`:null}
            ${s.length?null:a`<chat-message class="block" .chatRole=${"mentor"} .content=${Ku}></chat-message>`}
            ${s.map(o=>a`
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
            ${this.live.map(o=>a`
                <chat-message
                  data-live-id=${o.id}
                  .chatRole=${o.role}
                  .content=${o.content}
                  .attachments=${o.attachments}
                  .pending=${o.role==="mentor"}
                  .publisherReferences=${t.rightPaneMode==="publisher"}
                ></chat-message>
              `)}
            ${this.pending.map(o=>a`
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
    `}};Kn([h()],cs.prototype,"live",2);Kn([h()],cs.prototype,"pending",2);Kn([V("[data-scroll]")],cs.prototype,"scroller",2);cs=Kn([$("chat-pane")],cs);async function*bd(t){{yield*Yp(t);return}}async function*Yp(t){const{t:e}=await tt(async()=>{const{t:P}=await import("./tables-D2emgc0r.js");return{t:P}},__vite__mapDeps([0,1])),{now:i}=await tt(async()=>{const{now:P}=await import("./db-DHWx8Fue.js");return{now:P}},[]),{demoChatReply:s,DEMO_GREETING:n,SUGGESTED:o}=await tt(async()=>{const{demoChatReply:P,DEMO_GREETING:Q,SUGGESTED:k}=await import("./mana-chat-C8-5_rs6.js");return{demoChatReply:P,DEMO_GREETING:Q,SUGGESTED:k}},__vite__mapDeps([2,3,4,0,1,5,6,7,8,9,10]));let r=t.threadId??null;if(r==null){const P=i();r=e.threads.insert({title:t.message.replace(/\s+/g," ").slice(0,60)||null,kind:"chat",persona:t.persona??"goals-advisor",tool:t.view?.tool??null,pinned_at:null,focus_goal_id:null,started_at:P,last_msg_at:P,closed_at:null,summary:null,metadata:{claudeSessionId:`demo-${P}`}}).id,e.messages.insert({thread_id:r,role:"mentor",content:n,tool_calls:null,visuals_rendered:null,tokens_in:null,tokens_out:null,created_at:P-1,private:0}),yield{type:"thread",threadId:r}}e.messages.insert({thread_id:r,role:"user",content:t.message,tool_calls:null,visuals_rendered:null,tokens_in:null,tokens_out:null,created_at:i(),private:0});const{text:l,ops:c}=s(t.message);let u=l;const g=!o.has(t.message.trim())?tt(()=>import("./visitor-chat-api-D9DO59mt.js"),__vite__mapDeps([11,12])).then(async P=>({api:P,r:await P.sendForAnswer(t.message.trim(),"mana")})).catch(P=>({refused:P instanceof Error&&P.refused?P.message:null})):null,f=P=>new Promise(Q=>setTimeout(Q,P));await f(250);const b=g?await Promise.race([g,f(2500).then(()=>null)]):null,y=b&&"r"in b?b:null;b&&"refused"in b&&b.refused&&!c&&(u=b.refused);const x=y?.r.assistant&&!c?await y.api.awaitAssistant(y.r.message.at,15e3,t.signal,"mana"):null;let w=null;x&&({text:u,open:w}=y.api.takeOpen(x));const S=u.match(/\S+\s*/g)??[u],U=3;for(let P=0;P<S.length&&!t.signal?.aborted;P+=U)yield{type:"text",text:S.slice(P,P+U).join("")},await f(45);c&&(yield{type:"ops",action:c}),w&&!t.signal?.aborted&&(location.hash=w),e.messages.insert({thread_id:r,role:"mentor",content:u,tool_calls:null,visuals_rendered:null,tokens_in:null,tokens_out:null,created_at:i(),private:0});const z=e.threads.get(r);z&&e.threads.update(r,{last_msg_at:i(),title:z.title||t.message.replace(/\s+/g," ").slice(0,60)||null}),yield{type:"done",tokensIn:null,tokensOut:null}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const kn=Un(class extends qn{constructor(t){if(super(t),t.type!==La.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in e)e[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(e)}const i=t.element.classList;for(const s of this.st)s in e||(i.remove(s),this.st.delete(s));for(const s in e){const n=!!e[s];n===this.st.has(s)||this.nt?.has(s)||(n?(i.add(s),this.st.add(s)):(i.remove(s),this.st.delete(s)))}return Ra}});var Vp=Object.defineProperty,Qp=Object.getOwnPropertyDescriptor,Ot=(t,e,i,s)=>{for(var n=s>1?void 0:s?Qp(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Vp(e,i,n),n};let kt=class extends Bt{constructor(){super(...arguments),this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}render(){const t=!!this.href,e=kn({button:!0,[`button--${this.variant}`]:!0,[`button--${this.size}`]:!0,"button--caret":this.caret,"button--disabled":this.disabled,"button--loading":this.loading,"button--pill":this.pill,"button--circle":this.circle}),i=a`
      <span class="button__prefix"><slot name="prefix"></slot></span>
      <slot></slot>
      <span class="button__suffix"><slot name="suffix"></slot></span>
    `;return t?a`<a
        class=${e}
        href=${this.disabled?"javascript:void(0)":this.href}
        target=${this.target??"_self"}
        rel=${this.target?this.rel:""}
        role="button"
        aria-disabled=${this.disabled?"true":"false"}
        >${i}</a
      >`:a`<button
      class=${e}
      type=${this.type}
      name=${this.name}
      value=${this.value}
      ?disabled=${this.disabled}
    >
      ${i}
    </button>`}};kt.styles=qt`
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
  `;Ot([v({reflect:!0})],kt.prototype,"variant",2);Ot([v({reflect:!0})],kt.prototype,"size",2);Ot([v({type:Boolean,reflect:!0})],kt.prototype,"caret",2);Ot([v({type:Boolean,reflect:!0})],kt.prototype,"disabled",2);Ot([v({type:Boolean,reflect:!0})],kt.prototype,"loading",2);Ot([v({type:Boolean,reflect:!0})],kt.prototype,"pill",2);Ot([v({type:Boolean,reflect:!0})],kt.prototype,"circle",2);Ot([v()],kt.prototype,"type",2);Ot([v()],kt.prototype,"name",2);Ot([v()],kt.prototype,"value",2);Ot([v()],kt.prototype,"href",2);Ot([v()],kt.prototype,"target",2);Ot([v()],kt.prototype,"rel",2);kt=Ot([$("sc-button")],kt);var Xp=Object.defineProperty,Jp=Object.getOwnPropertyDescriptor,Ts=(t,e,i,s)=>{for(var n=s>1?void 0:s?Jp(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Xp(e,i,n),n};let fi=class extends Bt{constructor(){super(...arguments),this.open=!1,this.label="",this.noHeader=!1,this.onClose=()=>{this.open=!1},this.onBackdropClick=t=>{t.target===this.dialogEl&&this.hide()}}updated(t){t.has("open")&&(this.open?this.show():this.hide())}show(){this.dialogEl&&(this.dialogEl.open||(this.dialogEl.showModal(),this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0}))))}hide(){this.dialogEl&&this.dialogEl.open&&(this.dialogEl.close(),this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})))}render(){return a`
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
    `}};fi.styles=qt`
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
  `;Ts([v({type:Boolean,reflect:!0})],fi.prototype,"open",2);Ts([v()],fi.prototype,"label",2);Ts([v({attribute:"no-header",type:Boolean})],fi.prototype,"noHeader",2);Ts([V("dialog")],fi.prototype,"dialogEl",2);fi=Ts([$("sc-dialog")],fi);var Zp=Object.defineProperty,tm=Object.getOwnPropertyDescriptor,Gn=(t,e,i,s)=>{for(var n=s>1?void 0:s?tm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Zp(e,i,n),n};let Ui=class extends Bt{constructor(){super(...arguments),this.active=!1,this.placement="bottom-start",this.distance=4}render(){return a`
      <div class="popup-wrapper">
        <slot name="anchor"></slot>
        <div
          class="popup"
          data-placement=${this.placement}
          style=${`margin: ${this.distance}px;`}
        >
          <slot></slot>
        </div>
      </div>
    `}};Ui.styles=qt`
    :host {
      display: contents;
    }
    .popup-wrapper {
      position: relative;
      display: inline-block;
    }
    .popup {
      position: absolute;
      z-index: 1000;
      visibility: hidden;
    }
    :host([active]) .popup {
      visibility: visible;
    }
    .popup[data-placement="bottom-start"] {
      top: 100%;
      left: 0;
    }
    .popup[data-placement="bottom-end"] {
      top: 100%;
      right: 0;
    }
    .popup[data-placement="bottom"] {
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
    }
    .popup[data-placement="top-start"] {
      bottom: 100%;
      left: 0;
    }
    .popup[data-placement="top-end"] {
      bottom: 100%;
      right: 0;
    }
    .popup[data-placement="top"] {
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
    }
    .popup[data-placement="left"] {
      right: 100%;
      top: 50%;
      transform: translateY(-50%);
    }
    .popup[data-placement="right"] {
      left: 100%;
      top: 50%;
      transform: translateY(-50%);
    }
    .popup[data-placement="left-start"] {
      right: 100%;
      top: 0;
    }
    .popup[data-placement="left-end"] {
      right: 100%;
      bottom: 0;
    }
    .popup[data-placement="right-start"] {
      left: 100%;
      top: 0;
    }
    .popup[data-placement="right-end"] {
      left: 100%;
      bottom: 0;
    }
  `;Gn([v({type:Boolean,reflect:!0})],Ui.prototype,"active",2);Gn([v()],Ui.prototype,"placement",2);Gn([v({type:Number})],Ui.prototype,"distance",2);Ui=Gn([$("sc-popup")],Ui);var em=Object.defineProperty,im=Object.getOwnPropertyDescriptor,Si=(t,e,i,s)=>{for(var n=s>1?void 0:s?im(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&em(e,i,n),n};let Me=class extends Bt{constructor(){super(...arguments),this.open=!1,this.placement="bottom-start",this.distance=4,this.stayOpenOnSelect=!1,this.disabled=!1,this.onTriggerClick=t=>{t.stopPropagation(),this.toggle()},this.onDocMouseDown=t=>{this.open&&(this.contains(t.target)||this.hide())},this.onDocKeydown=t=>{this.open&&t.key==="Escape"&&this.hide()},this.onSelect=()=>{this.stayOpenOnSelect||this.hide()}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocMouseDown),document.addEventListener("keydown",this.onDocKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocMouseDown),document.removeEventListener("keydown",this.onDocKeydown)}show(){this.disabled||this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0})),queueMicrotask(()=>this.dispatchEvent(new CustomEvent("sc-after-show",{bubbles:!0,composed:!0}))))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})),queueMicrotask(()=>this.dispatchEvent(new CustomEvent("sc-after-hide",{bubbles:!0,composed:!0}))))}toggle(){this.open?this.hide():this.show()}render(){return a`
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
    `}};Me.styles=qt`
    :host {
      display: inline-block;
    }
  `;Si([v({type:Boolean,reflect:!0})],Me.prototype,"open",2);Si([v()],Me.prototype,"placement",2);Si([v({type:Number})],Me.prototype,"distance",2);Si([v({type:Boolean,attribute:"stay-open-on-select"})],Me.prototype,"stayOpenOnSelect",2);Si([v({type:Boolean})],Me.prototype,"disabled",2);Si([V("sc-popup")],Me.prototype,"popup",2);Me=Si([$("sc-dropdown")],Me);var sm=Object.getOwnPropertyDescriptor,nm=(t,e,i,s)=>{for(var n=s>1?void 0:s?sm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=r(n)||n);return n};let pa=class extends Bt{constructor(){super(...arguments),this.onClick=t=>{const e=t.composedPath().find(i=>i.tagName?.toLowerCase()==="sc-menu-item");!e||e.disabled||this.dispatchEvent(new CustomEvent("sc-select",{bubbles:!0,composed:!0,detail:{item:e}}))},this.onKeydown=t=>{const e=this.items().filter(n=>!n.disabled);if(!e.length)return;const i=document.activeElement,s=i?e.indexOf(i):-1;t.key==="ArrowDown"?(t.preventDefault(),e[(s+1)%e.length]?.focus()):t.key==="ArrowUp"?(t.preventDefault(),e[(s-1+e.length)%e.length]?.focus()):(t.key==="Enter"||t.key===" ")&&i&&i.tagName.toLowerCase()==="sc-menu-item"&&(t.preventDefault(),i.click())}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","menu"),this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.onClick),this.removeEventListener("keydown",this.onKeydown)}items(){return Array.from(this.querySelectorAll("sc-menu-item"))}render(){return a`<slot></slot>`}};pa.styles=qt`
    :host {
      display: block;
      background: var(--sc-menu-bg, #ffffff);
      border: 1px solid var(--sc-menu-border, #e5e7eb);
      border-radius: var(--sc-menu-radius, 6px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
      padding: 4px;
      min-width: 160px;
    }
  `;pa=nm([$("sc-menu")],pa);var om=Object.defineProperty,am=Object.getOwnPropertyDescriptor,Cs=(t,e,i,s)=>{for(var n=s>1?void 0:s?am(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&om(e,i,n),n};let gi=class extends Bt{constructor(){super(...arguments),this.type="normal",this.value="",this.checked=!1,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","menuitem"),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0")}render(){return a`
      <span class="check" aria-hidden="true"></span>
      <slot name="prefix"></slot>
      <span class="label"><slot></slot></span>
      <slot name="suffix"></slot>
    `}};gi.styles=qt`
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
  `;Cs([v({reflect:!0})],gi.prototype,"type",2);Cs([v({reflect:!0})],gi.prototype,"value",2);Cs([v({type:Boolean,reflect:!0})],gi.prototype,"checked",2);Cs([v({type:Boolean,reflect:!0})],gi.prototype,"disabled",2);gi=Cs([$("sc-menu-item")],gi);var rm=Object.defineProperty,lm=Object.getOwnPropertyDescriptor,dt=(t,e,i,s)=>{for(var n=s>1?void 0:s?lm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&rm(e,i,n),n};let et=class extends Bt{constructor(){super(...arguments),this.value="",this.type="text",this.size="medium",this.placeholder="",this.label="",this.helpText="",this.name="",this.disabled=!1,this.readonly=!1,this.required=!1,this.clearable=!1,this.passwordToggle=!1,this.autocomplete="",this.pattern="",this.passwordVisible=!1,this.onInput=t=>{this.value=t.target.value,this.dispatchEvent(new CustomEvent("sc-input",{bubbles:!0,composed:!0}))},this.onChange=()=>{this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))},this.onFocus=()=>this.dispatchEvent(new CustomEvent("sc-focus",{bubbles:!0,composed:!0})),this.onBlur=()=>this.dispatchEvent(new CustomEvent("sc-blur",{bubbles:!0,composed:!0})),this.onClear=()=>{this.value="",this.dispatchEvent(new CustomEvent("sc-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-input",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))}}focus(t){this.input?.focus(t)}blur(){this.input?.blur()}select(){this.input?.select()}render(){const t=this.type==="password"&&this.passwordVisible?"text":this.type;return a`
      <div class="form-control">
        ${this.label?a`<label class="label" @click=${()=>this.focus()}
              >${this.label}</label
            >`:null}
        <div
          class=${kn({input:!0,[`input--${this.size}`]:!0,"input--disabled":this.disabled})}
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
          ${this.clearable&&this.value&&!this.disabled?a`<button
                type="button"
                class="icon-btn"
                aria-label="Clear"
                @click=${this.onClear}
              >
                &times;
              </button>`:null}
          ${this.type==="password"&&this.passwordToggle?a`<button
                type="button"
                class="icon-btn"
                aria-label="Toggle visibility"
                @click=${()=>this.passwordVisible=!this.passwordVisible}
              >
                ${this.passwordVisible?"🙈":"👁"}
              </button>`:null}
          <slot name="suffix"></slot>
        </div>
        ${this.helpText?a`<small class="help-text">${this.helpText}</small>`:null}
      </div>
    `}};et.styles=qt`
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
  `;dt([v()],et.prototype,"value",2);dt([v()],et.prototype,"type",2);dt([v()],et.prototype,"size",2);dt([v()],et.prototype,"placeholder",2);dt([v()],et.prototype,"label",2);dt([v({attribute:"help-text"})],et.prototype,"helpText",2);dt([v()],et.prototype,"name",2);dt([v({type:Boolean,reflect:!0})],et.prototype,"disabled",2);dt([v({type:Boolean,reflect:!0})],et.prototype,"readonly",2);dt([v({type:Boolean,reflect:!0})],et.prototype,"required",2);dt([v({type:Boolean})],et.prototype,"clearable",2);dt([v({type:Boolean,attribute:"password-toggle"})],et.prototype,"passwordToggle",2);dt([v()],et.prototype,"autocomplete",2);dt([v({type:Number})],et.prototype,"minlength",2);dt([v({type:Number})],et.prototype,"maxlength",2);dt([v()],et.prototype,"pattern",2);dt([h()],et.prototype,"passwordVisible",2);dt([V("input")],et.prototype,"input",2);et=dt([$("sc-input")],et);var cm=Object.defineProperty,dm=Object.getOwnPropertyDescriptor,Ht=(t,e,i,s)=>{for(var n=s>1?void 0:s?dm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&cm(e,i,n),n};let It=class extends Bt{constructor(){super(...arguments),this.value="",this.placeholder="",this.size="medium",this.label="",this.helpText="",this.name="",this.disabled=!1,this.clearable=!1,this.open=!1,this.displayLabel="",this.onDocMouseDown=t=>{this.open&&(this.contains(t.target)||this.close())},this.onDocKeydown=t=>{this.open&&t.key==="Escape"&&(this.close(),this.combobox?.focus())},this.onListboxClick=t=>{const i=t.composedPath().find(s=>s.tagName?.toLowerCase()==="sc-option");!i||i.disabled||(this.value=i.value,this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0})),this.close(),this.combobox?.focus())},this.onClear=t=>{t.stopPropagation(),this.value="",this.dispatchEvent(new CustomEvent("sc-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))},this.onComboKeydown=t=>{(t.key==="Enter"||t.key===" "||t.key==="ArrowDown")&&(t.preventDefault(),this.open=!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocMouseDown),document.addEventListener("keydown",this.onDocKeydown),queueMicrotask(()=>this.syncSelection())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocMouseDown),document.removeEventListener("keydown",this.onDocKeydown)}updated(t){t.has("value")&&this.syncSelection()}options(){return Array.from(this.querySelectorAll("sc-option"))}syncSelection(){let t="";for(const e of this.options()){const i=e.value===this.value;e.selected=i,i&&(t=e.getTextLabel())}this.displayLabel=t}toggle(){this.disabled||(this.open=!this.open)}close(){this.open=!1}render(){const t=!!this.value;return a`
      <div class="form-control">
        ${this.label?a`<label class="label">${this.label}</label>`:null}
        <div
          class=${kn({combobox:!0,[`combobox--${this.size}`]:!0})}
          tabindex=${this.disabled?"-1":"0"}
          role="combobox"
          aria-expanded=${this.open?"true":"false"}
          aria-haspopup="listbox"
          @click=${this.toggle}
          @keydown=${this.onComboKeydown}
        >
          <span
            class=${kn({display:!0,placeholder:!t})}
          >
            ${t?this.displayLabel:this.placeholder}
          </span>
          ${this.clearable&&t?a`<button
                type="button"
                class="icon-btn"
                aria-label="Clear"
                @click=${this.onClear}
              >
                &times;
              </button>`:null}
          <span class="caret"></span>
        </div>
        ${this.open?a`<div
              class="listbox"
              role="listbox"
              @click=${this.onListboxClick}
            >
              <slot></slot>
            </div>`:a`<div hidden><slot></slot></div>`}
        ${this.helpText?a`<small class="help-text">${this.helpText}</small>`:null}
      </div>
    `}};It.styles=qt`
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
  `;Ht([v()],It.prototype,"value",2);Ht([v()],It.prototype,"placeholder",2);Ht([v()],It.prototype,"size",2);Ht([v()],It.prototype,"label",2);Ht([v({attribute:"help-text"})],It.prototype,"helpText",2);Ht([v()],It.prototype,"name",2);Ht([v({type:Boolean,reflect:!0})],It.prototype,"disabled",2);Ht([v({type:Boolean})],It.prototype,"clearable",2);Ht([v({type:Boolean,reflect:!0})],It.prototype,"open",2);Ht([h()],It.prototype,"displayLabel",2);Ht([V(".combobox")],It.prototype,"combobox",2);It=Ht([$("sc-select")],It);var hm=Object.defineProperty,um=Object.getOwnPropertyDescriptor,Es=(t,e,i,s)=>{for(var n=s>1?void 0:s?um(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&hm(e,i,n),n};let bi=class extends Bt{constructor(){super(...arguments),this.value="",this.disabled=!1,this.selected=!1,this.current=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option")}getTextLabel(){return(this.textContent??"").trim()}render(){return a`
      <slot name="prefix"></slot>
      <slot></slot>
      <slot name="suffix"></slot>
    `}};bi.styles=qt`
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
  `;Es([v()],bi.prototype,"value",2);Es([v({type:Boolean,reflect:!0})],bi.prototype,"disabled",2);Es([v({type:Boolean,reflect:!0})],bi.prototype,"selected",2);Es([v({type:Boolean,reflect:!0})],bi.prototype,"current",2);bi=Es([$("sc-option")],bi);var pm=Object.defineProperty,mm=Object.getOwnPropertyDescriptor,Ti=(t,e,i,s)=>{for(var n=s>1?void 0:s?mm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&pm(e,i,n),n};let _e=class extends Bt{constructor(){super(...arguments),this.content="",this.placement="top",this.disabled=!1,this.trigger="hover focus",this.distance=6,this.open=!1,this.onEnter=t=>{const e=this.triggers();t.type.startsWith("mouse")&&e.has("hover")?this.show():t.type.startsWith("focus")&&e.has("focus")&&this.show()},this.onLeave=t=>{const e=this.triggers();t.type.startsWith("mouse")&&e.has("hover")?this.hide():t.type.startsWith("focus")&&e.has("focus")&&this.hide()},this.onClick=()=>{this.triggers().has("click")&&(this.open?this.hide():this.show())}}triggers(){return new Set(this.trigger.split(" ").filter(Boolean))}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this.onEnter),this.addEventListener("mouseleave",this.onLeave),this.addEventListener("focusin",this.onEnter),this.addEventListener("focusout",this.onLeave),this.addEventListener("click",this.onClick)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.onEnter),this.removeEventListener("mouseleave",this.onLeave),this.removeEventListener("focusin",this.onEnter),this.removeEventListener("focusout",this.onLeave),this.removeEventListener("click",this.onClick)}show(){this.disabled||this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0})))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})))}render(){return a`
      <sc-popup
        ?active=${this.open&&!this.disabled}
        placement=${this.placement}
        distance=${this.distance}
      >
        <span slot="anchor"><slot></slot></span>
        <div class="tooltip" role="tooltip">${this.content}</div>
      </sc-popup>
    `}};_e.styles=qt`
    :host {
      display: contents;
    }
    .tooltip {
      background: var(--sc-tooltip-bg, #111827);
      color: var(--sc-tooltip-color, #ffffff);
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 4px;
      max-width: 240px;
      pointer-events: none;
      white-space: nowrap;
    }
  `;Ti([v()],_e.prototype,"content",2);Ti([v()],_e.prototype,"placement",2);Ti([v({type:Boolean,reflect:!0})],_e.prototype,"disabled",2);Ti([v()],_e.prototype,"trigger",2);Ti([v({type:Number})],_e.prototype,"distance",2);Ti([v({type:Boolean,reflect:!0})],_e.prototype,"open",2);_e=Ti([$("sc-tooltip")],_e);function vd(){return navigator.audioSession}let rs=0,ma="auto";function Kx(){const t=vd();t&&(rs?ma="playback":t.type="playback")}async function yd(t){const e=vd();e&&!rs&&(ma=e.type,e.type="play-and-record"),rs++;const i=()=>{rs--,e&&!rs&&(e.type=ma)};try{const s=await t();let n=!1;return{stream:s,close(){if(!n){n=!0;for(const o of s.getTracks())o.stop();i()}}}}catch(s){throw i(),s}}const uo={echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},fa="mana.mic_device_id";function xd(){try{return localStorage.getItem(fa)??""}catch{return""}}function fm(t){try{t?localStorage.setItem(fa,t):localStorage.removeItem(fa)}catch{}}function gm(){return yd(bm)}async function bm(){const t=xd();if(t){const n=await navigator.mediaDevices.getUserMedia({audio:{...uo,deviceId:{exact:t}}}).catch(()=>null);if(n)return n}const e=await navigator.mediaDevices.getUserMedia({audio:uo});if(!Yc(e.getAudioTracks()[0]?.label??""))return e;const i=au(await navigator.mediaDevices.enumerateDevices().catch(()=>[]));if(!i)return e;const s=await navigator.mediaDevices.getUserMedia({audio:{...uo,deviceId:{exact:i}}}).catch(()=>null);return s?(e.getTracks().forEach(n=>n.stop()),s):e}class wd{constructor(){this.ctx=null,this.mic=null,this.source=null,this.node=null,this.chunks=[],this.held=0,this.rate=48e3,this.opening=null,this.released=0}get active(){return!!this.ctx}start(e={}){return this.ctx?Promise.resolve():this.opening??=this.open(e).finally(()=>{this.opening=null})}async open(e){const i=this.released,s=await gm();let n;try{const r=window.AudioContext||window.webkitAudioContext;n=new r}catch(r){throw s.close(),r}if(await Promise.race([n.resume().catch(()=>{}),new Promise(r=>setTimeout(r,1e3))]),i!==this.released){s.close(),await n.close().catch(()=>{});return}this.chunks=[],this.held=0,this.rate=n.sampleRate;const o=e.keepSeconds?e.keepSeconds*n.sampleRate:1/0;this.ctx=n,this.mic=s;try{const r=this.source=n.createMediaStreamSource(s.stream),l=this.node=n.createScriptProcessor(4096,1,1),c=new su;l.onaudioprocess=u=>{const p=new Float32Array(u.inputBuffer.getChannelData(0));for(this.chunks.push(p),this.held+=p.length;this.held-this.chunks[0].length>=o;)this.held-=this.chunks.shift().length;let g=0;for(const b of p)g+=b*b;const f=Math.sqrt(g/p.length);e.level?.(Math.min(1,f*12)),c.feed(f,p.length/n.sampleRate*1e3)&&e.pause?.()},r.connect(l),l.connect(n.destination)}catch(r){throw await this.release(),r}}async stop(e=Rr){const i=this.chunks,s=this.rate,n=this.mic?.stream.getAudioTracks()[0]?.label??"";return await this.release(),Qr(i,s,n,e)}snapshot(e,i=Rr){if(!this.ctx)return null;const s=e*this.rate,n=[];let o=0;for(let r=this.chunks.length-1;r>=0&&o<s;r--)n.unshift(this.chunks[r]),o+=this.chunks[r].length;return Qr(n,this.rate,this.mic?.stream.getAudioTracks()[0]?.label??"",i)}async cancel(){await this.release()}async release(){this.released++,this.node&&(this.node.onaudioprocess=null),this.node?.disconnect(),this.source?.disconnect(),this.mic?.close();const e=this.ctx;this.ctx=null,this.node=null,this.source=null,this.mic=null,this.chunks=[],this.held=0,await e?.close().catch(()=>{})}}function Qr(t,e,i,s){const n=t.reduce((l,c)=>l+c.length,0);if(n<e*.3)return null;const o=new Float32Array(n);let r=0;for(const l of t)o.set(l,r),r+=l.length;return ou(o)?{silent:!0,mic:i}:{wav:s(nu(o,e,Lr),Lr)}}var vm=Object.defineProperty,ym=Object.getOwnPropertyDescriptor,$d=(t,e,i,s)=>{for(var n=s>1?void 0:s?ym(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&vm(e,i,n),n};let ga=class extends C{constructor(){super(...arguments),this.items=[]}onRemove(t){this.dispatchEvent(new CustomEvent("remove",{detail:{localId:t},bubbles:!0,composed:!0}))}isPdf(t){return t.file?.type==="application/pdf"||(t.dataUrl?.startsWith("data:application/pdf")??!1)||(t.url?.endsWith(".pdf")??!1)}isSheet(t){return/\.(xlsx|xls|csv)$/i.test(t.file?.name??"")||/\.(xlsx|xls|csv)$/i.test(t.url??"")}render(){return this.items.length?a`
      <div class="flex flex-wrap gap-2 px-3 py-2 border-t border-line bg-bg">
        ${this.items.map(t=>a`
            <div
              class="relative w-16 h-16 rounded border border-line overflow-hidden bg-surface ${t.uploaded?"":"opacity-60"}"
              title="${t.file?.name??(t.ephemeral?"ephemeral (pasted)":"persistent")}"
            >
              ${this.isPdf(t)?a`<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-red-500/80">
                    <span class="text-lg leading-none">📄</span><span class="text-[9px] font-semibold">PDF</span>
                  </div>`:this.isSheet(t)?a`<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-green-600/80">
                    <span class="text-lg leading-none">📊</span><span class="text-[9px] font-semibold">SHEET</span>
                  </div>`:a`<img src="${t.dataUrl||t.url||""}" alt="" class="w-full h-full object-cover" />`}
              ${t.uploaded?null:a`<div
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
    `:a``}};$d([v({type:Array})],ga.prototype,"items",2);ga=$d([$("attachment-tray")],ga);var xm=Object.defineProperty,wm=Object.getOwnPropertyDescriptor,Tt=(t,e,i,s)=>{for(var n=s>1?void 0:s?wm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&xm(e,i,n),n};const kd="mana.chat-topics";function Sd(){try{return JSON.parse(localStorage.getItem(kd)||"{}")}catch{return{}}}function Xr(t){return Sd()[t]}function Jr(t,e){const i=Sd();i[t]=e;const s=Object.keys(i);for(const n of s.slice(0,Math.max(0,s.length-300)))delete i[n];try{localStorage.setItem(kd,JSON.stringify(i))}catch{}}const $m=["**Slash commands**","","_Run locally — never sent through the chat:_","- `/help` — this list","- `/clear` or `/new` — start a fresh thread on the current persona","- `/stop` or `/cancel` — force-stop the current turn and drop anything queued","- `/mana [message]` — open a new Workshop thread (owner only). With a message, sends it as the first turn.","- `/goals [message]` — open a new Goals advisor thread. With a message, sends it as the first turn.","- `/grocery [message]` — open a new Grocery keeper thread. Household grocery + pantry helper, shared with your household.","- `/model sonnet|opus|haiku` — switch the chat model (persists in settings)","","_Pass-through — the agent recognizes these and changes mode:_","- `/review` — weekly close ritual (Friday)","- `/standup` — Monday goal-setting","","Tip: `/mana fix the goals filter` switches to Workshop AND sends in one shot — useful when you're inside an app and want Workshop to work on it without leaving the view.","","Just type one and hit Enter."].join(`
`);function Zr(){return globalThis.crypto?.randomUUID?.()??`att_${Date.now()}_${Math.random().toString(36).slice(2)}`}const km=/\.(xlsx|xls|csv|pdf|png|jpe?g|gif|webp|heic)$/i;function tl(t){const e=t.type||"";return e.startsWith("image/")||e==="application/pdf"||e==="text/csv"||e==="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"||e==="application/vnd.ms-excel"?!0:km.test(t.name)}function Sm(t){return new Promise((e,i)=>{const s=new FileReader;s.onload=()=>e(String(s.result)),s.onerror=()=>i(s.error),s.readAsDataURL(t)})}function Tm(t){const e=Nc.map(i=>({id:i.id,label:i.label,short:i.short}));return e.some(i=>i.id===t)||e.push({id:t,label:t,short:t}),e}let ft=class extends C{constructor(){super(...arguments),this.promptLabel="",this.text="",this.attachments=[],this.sending=!1,this.showUsage=!1,this.usage=[],this.turnsCompleted=0,this.model=an(m.getState().settings["cockpit.mentor_model"]),this.inputFocused=!1,this.dictation="off",this.dictationNote="",this.recorder=new wd,this.takeTimer=null,this.quote=null,this.quotePrevThread=null,this.pendingTopic=null,this.prevThreadId=null,this.onAsk=t=>{const e=t.detail?.text?.trim();e&&(this.text=e,this.send())},this.onQuoteRequest=t=>{const e=t.detail,i=e?.text?.trim().slice(0,4e3);if(!i)return;const s=e.topic||void 0,n=m.getState().currentThreadId;this.quotePrevThread=null,s&&n!=null&&Xr(n)!==s&&(this.quotePrevThread=n,m.getState().selectThread(null)),this.quote={text:i,from:e.from||"the open tool",range:null,topic:s},this.updateComplete.then(()=>this.textarea?.focus())},this.continuePrevious=()=>{const t=this.quotePrevThread;this.quotePrevThread=null,t!=null&&m.getState().selectThread(t),this.updateComplete.then(()=>this.textarea?.focus())},this.onSelection=()=>{const t=document.activeElement;if(t instanceof HTMLTextAreaElement&&t.dataset.quoteFrom){if(t.dataset.quoteSkip)return;const u=t.selectionStart??0,p=t.selectionEnd??u,g=t.value.slice(u,p).trim().slice(0,4e3);if(!g){this.quote=null;return}const f=t.dataset.quoteFrom;if(g===this.quote?.text&&f===this.quote.from)return;this.quote={text:g,from:f,range:null};return}if(t instanceof HTMLTextAreaElement&&t.closest("publisher-editor")){const u=t.selectionStart??0,p=t.selectionEnd??u,g=t.value.slice(u,p).trim().slice(0,4e3);if(!g){this.quote=null;return}const f=t.matches("[data-draft-body]")?"the Publisher draft":"the Publisher first comment";if(g===this.quote?.text&&f===this.quote.from)return;this.quote={text:g,from:f,range:null};return}const e=document.getSelection(),i=e?.anchorNode,s=i instanceof Element?i:i?.parentElement,n=s?.closest(".notes-prose"),o=n?null:s?.closest("chat-message"),r=n||o?null:s?.closest("[data-quote-from]");if(!e||!n&&!o&&!r)return;const l=e.toString().trim().slice(0,4e3);if(e.isCollapsed||!l||!e.rangeCount){this.quote=null;return}let c;if(r)c=r.dataset.quoteFrom;else if(n){const u=n.firstElementChild?.textContent?.trim().slice(0,120)??"";c=u?`the note "${u}"`:"the note"}else c=o.chatRole==="user"?"my earlier message":"your reply";this.quote={text:l,from:c,range:e.getRangeAt(0).cloneRange()}},this.onGlobalKeyDown=t=>{(t.metaKey||t.ctrlKey)&&!t.altKey&&!t.shiftKey&&(t.key==="n"||t.key==="N")&&(t.preventDefault(),this.startNewChat())},this.startNewChat=()=>{m.getState().selectThread(null),this.updateComplete.then(()=>this.textarea?.focus())},this.onChatAttach=t=>{const i=t.detail?.files??[];(async()=>{for(const s of i)await this.uploadFile(s,!1)})()},this.onDictateKey=t=>{if(t.key==="Escape"&&(this.dictation==="listening"||this.dictation==="opening")){t.preventDefault(),t.stopImmediatePropagation(),this.cancelDictation();return}const e=Ke(m.getState().settings?.[gn])??Ke(fn);t.repeat||!Ua(e,t)||(t.preventDefault(),t.stopImmediatePropagation(),this.dictation==="off"&&document.dispatchEvent(new CustomEvent("mana-reveal-chat")),this.toggleDictation())},this.queue=[]}connectedCallback(){super.connectedCallback(),this.unsubCurrent=H(this,m,t=>t.currentThreadId),this.prevThreadId=m.getState().currentThreadId,this.unsubComposer=m.subscribe(t=>{t.currentThreadId!==this.prevThreadId&&(this.prevThreadId=t.currentThreadId,this.attachments=[],this.usage=[],this.turnsCompleted=0,this.showUsage=!1);const e=an(t.settings["cockpit.mentor_model"]);e!==this.model&&(this.model=e)}),document.addEventListener("chat-attach",this.onChatAttach),document.addEventListener("keydown",this.onGlobalKeyDown),document.addEventListener("mana-new-chat",this.startNewChat),document.addEventListener("keydown",this.onDictateKey,!0),document.addEventListener("selectionchange",this.onSelection),document.addEventListener("select",this.onSelection,!0),document.addEventListener("mana-chat-quote",this.onQuoteRequest),document.addEventListener("mana-chat-ask",this.onAsk)}disconnectedCallback(){super.disconnectedCallback(),this.unsubCurrent?.(),this.unsubComposer?.(),document.removeEventListener("chat-attach",this.onChatAttach),document.removeEventListener("keydown",this.onGlobalKeyDown),document.removeEventListener("mana-new-chat",this.startNewChat),document.removeEventListener("keydown",this.onDictateKey,!0),this.takeTimer&&clearTimeout(this.takeTimer),this.recorder.cancel(),document.removeEventListener("selectionchange",this.onSelection),document.removeEventListener("select",this.onSelection,!0),document.removeEventListener("mana-chat-quote",this.onQuoteRequest),document.removeEventListener("mana-chat-ask",this.onAsk)}updated(t){super.updated?.(t),!(!t.has("quote")||typeof CSS>"u"||!("highlights"in CSS))&&(this.quote?.range?CSS.highlights.set("chat-quote",new Highlight(this.quote.range)):CSS.highlights.delete("chat-quote"))}async uploadFile(t,e){const i=await Sm(t),s={localId:Zr(),file:t,dataUrl:i,uploaded:!1,ephemeral:e};this.attachments=[...this.attachments,s];try{const n=await Gt.uploads.upload(i,e,t.name);this.attachments=this.attachments.map(o=>o.localId===s.localId?{...o,uploaded:!0,path:n.path,url:n.url}:o)}catch(n){console.warn("[composer] upload failed",n),this.attachments=this.attachments.filter(o=>o.localId!==s.localId)}}onAttachClick(){this.fileInput?.click()}async onFilesChosen(t){const e=t.target,i=Array.from(e.files??[]);for(const s of i)await this.uploadFile(s,!1);e.value=""}async onPaste(t){const e=t.clipboardData?.items??[],i=[];for(const s of Array.from(e))if(s.kind==="file"){const n=s.getAsFile();n&&tl(n)&&i.push(n)}if(i.length){t.preventDefault();for(const s of i)await this.uploadFile(s,!1)}}onDragOver(t){!t.dataTransfer||!Array.from(t.dataTransfer.items).some(i=>i.kind==="file")||(t.preventDefault(),t.dataTransfer.dropEffect="copy")}async onDrop(t){const e=Array.from(t.dataTransfer?.files??[]).filter(tl);if(e.length){t.preventDefault();for(const i of e)await this.uploadFile(i,!1)}}onTrayRemove(t){const e=t.detail.localId;this.attachments=this.attachments.filter(i=>i.localId!==e)}async toggleDictation(){if(this.dictation==="listening")return this.finishDictation();if(this.dictation==="off"){this.dictationNote="",this.dictation="opening";try{await this.recorder.start()}catch{this.dictation="off",this.dictationNote="The mic is blocked or unavailable.";return}this.dictation!=="opening"||!this.recorder.active||(this.dictation="listening",this.takeTimer=setTimeout(()=>void this.finishDictation(),Gc))}}async finishDictation(){this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="writing";try{const t=await this.recorder.stop();if(this.dictation!=="writing")return;if(t&&"silent"in t){this.dictationNote=Vc(t.mic);return}const e=t?await Qc(t.wav):"";if(this.dictation!=="writing")return;if(!e){this.dictationNote="Didn't catch that. Try again.";return}this.insertText(e)}catch{this.dictationNote="Couldn't write that down. Try again."}finally{this.dictation==="writing"&&(this.dictation="off")}}async cancelDictation(){this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="off",await this.recorder.cancel()}insertText(t){const e=this.textarea,i=this.text,s=e&&document.activeElement===e?e.selectionStart:i.length,n=e&&document.activeElement===e?e.selectionEnd:i.length,o=i.slice(0,s),r=i.slice(n),l=o&&!/\s$/.test(o)?" ":"",c=r&&!/^\s/.test(r)?" ":"";this.text=o+l+t+c+r;const u=(o+l+t).length;this.updateComplete.then(()=>{this.textarea&&(this.textarea.focus(),this.textarea.setSelectionRange(u,u),this.textarea.style.height="auto",this.textarea.style.height=`${Math.min(this.textarea.scrollHeight,240)}px`,this.textarea.style.overflowY=this.textarea.scrollHeight>240?"auto":"hidden")})}dictationPlaceholder(){const t=ls(m.getState().settings?.[gn]??fn);return this.dictation==="opening"?"Opening the mic…":this.dictation==="listening"?`Listening… ${t} to finish, Esc to cancel`:this.dictation==="writing"?"Writing it down…":this.dictationNote||this.promptLabel||"Type / for commands"}onVoiceToggle(){this.dispatchEvent(new CustomEvent("voice-toggle",{bubbles:!0,composed:!0}))}onInput(t){const e=t.target;this.text=e.value,this.dictationNote="",e.style.height="auto",e.style.height=`${Math.min(e.scrollHeight,240)}px`,e.style.overflowY=e.scrollHeight>240?"auto":"hidden"}onKeyDown(t){t.key==="Enter"&&!t.shiftKey&&(t.preventDefault(),this.send())}async handleSlash(t){const[e,...i]=t.slice(1).trim().split(/\s+/),s=i.join(" ").trim(),n=o=>{this.dispatchEvent(new CustomEvent("slash-message",{detail:{user:t,mentor:o},bubbles:!0,composed:!0}))};switch(e){case"help":case"?":return n($m),!0;case"clear":case"new":return await m.getState().selectThread(null),n("New thread."),!0;case"stop":case"cancel":{const o=this.sending;return await this.stop(),o||n("Nothing was running."),!0}case"mana":case"goals":case"grocery":{const o=e==="mana"?"mana":e==="grocery"?"grocery-keeper":"goals-advisor";try{await m.getState().createThread({kind:"chat",persona:o})}catch(r){const l=r instanceof Error?r.message:String(r);return n(`Couldn't switch to ${e}: ${l}`),!0}return s?(this.text=s,!1):(n(`Switched to a new ${Rc[o]} thread. Type a message to begin.`),!0)}case"model":{const o=(s||"").toLowerCase(),l={opus:"claude-opus-5-5",fable:"claude-fable-5-1",sonnet:"claude-sonnet-5-5",haiku:"claude-haiku-4-5-20251001",gpt:"gpt-6.1-sol",sol:"gpt-6.1-sol",astra:"gpt-6-astra",luna:"gpt-6-luna",terra:"gpt-6-luna","gpt-mini":"gpt-6-luna"}[o],c={};l&&(c[o]={id:l,label:Tr(l)?.label??l});const u=c[o];return u?(await m.getState().setSetting("cockpit.mentor_model",u.id),n(`Workshop model → **${u.label}** (\`${u.id}\`). Applies to your next message.`),!0):(n(`Usage: \`/model opus|fable|sonnet|haiku|sol|astra|luna\` (current: ${an(m.getState().settings["cockpit.mentor_model"])}).`),!0)}default:return!1}}async stop(){this.queue=[],this.dispatchEvent(new CustomEvent("queue-clear",{bubbles:!0,composed:!0})),this.abortController?.abort();const t=m.getState().currentThreadId;if(t!=null)try{await fetch("/api/chat/stop",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({threadId:t})})}catch{}}async send(){let t=this.text.trim();const e=this.attachments.filter(n=>n.uploaded&&n.path&&n.url);if(!t&&e.length===0)return;if(t.startsWith("/")&&e.length===0){if(await this.handleSlash(t)){this.text="",this.textarea&&(this.textarea.style.height="auto"),this.updateComplete.then(()=>this.textarea?.focus());return}if(t=this.text.trim(),!t&&e.length===0)return}if(this.quotePrevThread=null,this.pendingTopic=null,this.quote?.topic&&t){const n=m.getState().currentThreadId;n==null?this.pendingTopic=this.quote.topic:Xr(n)||Jr(n,this.quote.topic)}if(this.quote&&t){const n=this.quote;t=`Selected in ${n.from}:
${n.text.split(`
`).map(o=>`> ${o}`).join(`
`)}

${t}`}const i=e.map(n=>({path:n.path,url:n.url,ephemeral:!!n.ephemeral})),s=e.filter(n=>!n.ephemeral).map(n=>({url:n.url}));if(this.text="",this.textarea&&(this.textarea.style.height="auto"),this.attachments=[],this.quote=null,this.sending){const n=Zr();this.queue.push({id:n,text:t,attachments:i,bubbleAttachments:s}),this.dispatchEvent(new CustomEvent("queue-add",{detail:{id:n,text:t,attachments:s},bubbles:!0,composed:!0}));return}this.sending=!0;try{for(await this.runTurn(t,i,s);this.queue.length>0;){const n=this.queue.shift();if(!n)break;this.dispatchEvent(new CustomEvent("queue-remove",{detail:{id:n.id},bubbles:!0,composed:!0})),await this.runTurn(n.text,n.attachments,n.bubbleAttachments)}}finally{this.sending=!1,this.updateComplete.then(()=>this.textarea?.focus())}}async runTurn(t,e,i){const s=m.getState(),n=s.currentThreadId,o={};this.dispatchEvent(new CustomEvent("user-send",{detail:{text:t,attachments:i,liveDetail:o},bubbles:!0,composed:!0}));let r=!1;try{let l=n;const c=n==null?Na(s):void 0;this.abortController=new AbortController;for await(const g of bd({threadId:n,message:t,attachments:e,persona:c,view:s.viewContext??void 0,signal:this.abortController.signal}))switch(g.type){case"thread":l=g.threadId,n==null&&this.pendingTopic&&(Jr(g.threadId,this.pendingTopic),this.pendingTopic=null),n==null&&this.prevThreadId==null&&(this.prevThreadId=g.threadId);break;case"text":r=!0,o.append?.(g.text);break;case"ops":this.dispatchOps(g.action);break;case"error":r=!0,o.append?.(`

_error: ${g.error}_`);break;case"done":{const f=m.getState().currentThreadId;if(f!==n&&f!==l)break;this.turnsCompleted+=1,this.usage=[...this.usage,{turn:this.turnsCompleted,model:this.model,context:g.contextTokens??null,start:g.startTokens??null,window:g.contextWindow??null,out:g.tokensOut??null}];break}}r||o.append?.("_(done)_"),o.finalize?.(),await m.getState().loadThreads();const u=m.getState().currentThreadId,p=u===n||u===l;l!=null&&p&&await m.getState().selectThread(l,{keep:!0})}catch(l){l?.name==="AbortError"?o.append?.(`

_stopped_`):(console.warn("[composer] send failed",l),o.append?.(`

_error: ${l.message}_`)),o.finalize?.()}finally{this.abortController=void 0}}dispatchOps(t){document.dispatchEvent(new CustomEvent("ops-event",{detail:t,bubbles:!0,composed:!0}))}renderUsagePill(){const t=Tr(this.model)?.short??this.model,e=this.contextNow(),s=e?(p=>p>=1e3?`${(p/1e3).toFixed(1)}k`:String(p))(e):"—",n=this.contextLimit(),o=e?Math.min(100,e/n*100):0,l=2*Math.PI*6,c=o/100*l,u=o>80?"#f87171":o>50?"#fbbf24":"var(--accent, #3b82f6)";return a`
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
    `}contextNow(){return this.usage[this.usage.length-1]?.context??0}contextLimit(){for(let t=this.usage.length-1;t>=0;t--){const e=this.usage[t];if(e&&e.model===this.model&&e.window)return e.window}return Sh(this.model)}async onModelChange(t){this.model=t,await m.getState().setSetting("cockpit.mentor_model",t)}renderUsageModal(){if(!this.showUsage)return null;const t=this.usage.some(r=>r.context!=null),e=this.contextNow(),i=this.usage[0]?.start??0,s=this.contextLimit(),n=e?Math.min(100,Math.round(e/s*100)):0,o=r=>r>=1e3?`${(r/1e3).toFixed(1)}k`:String(r);return a`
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
              @change=${r=>void this.onModelChange(r.target.value)}
            >
              ${Tm(this.model).map(r=>a`<option value=${r.id} ?selected=${r.id===this.model}>${r.label}</option>`)}
            </select>
          </div>

          ${t?a`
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
            ${this.usage.length>1?a`
              <div class="text-xs text-muted mb-1.5">Context growth per turn</div>
              <div class="flex flex-col gap-1 max-h-36 overflow-y-auto">
                ${this.usage.map(r=>{const l=r.context??0,c=this.usage.reduce((u,p)=>Math.max(u,p.context??0),1);return a`
                  <div class="flex items-center gap-2 text-xs">
                    <span class="text-muted w-10">T${r.turn}</span>
                    <div class="flex-1 h-1.5 rounded-full bg-line overflow-hidden">
                      <div class="h-full rounded-full bg-accent/60" style="width: ${Math.min(100,Math.round(l/c*100))}%"></div>
                    </div>
                    <span class="text-ink w-10 text-right">${l?o(l):"—"}</span>
                  </div>
                `})}
              </div>
            `:null}
          `:a`
            <p class="text-xs text-muted text-center py-3">
              Token data not available for this session.<br>
              <span class="text-[11px]">${this.turnsCompleted} turn${this.turnsCompleted!==1?"s":""} completed.</span>
            </p>
          `}
      </div>
    `}render(){return a`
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
        ${this.quote?a`
          <div class="absolute bottom-full left-0 right-0 mb-2 z-10 flex items-start gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-muted shadow-[0_4px_14px_rgba(0,0,0,0.08)]">
            <div class="flex-1 min-w-0">
              <div class="mb-0.5 text-[10px] font-semibold not-italic uppercase tracking-wide text-accent">${this.quote.from}</div>
              <p class="line-clamp-2 italic" title=${this.quote.text}>“${this.quote.text}”</p>
              ${this.quotePrevThread!=null&&m.getState().currentThreadId==null?a`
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

          ${this.text.trim()||this.sending?a`
                <button
                  type="submit"
                  class="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-ink/60 hover:text-ink hover:bg-hover"
                  title=${this.sending?"Queue (in-flight reply still streaming)":"Send"}
                >
                  ${this.sending?a`<span class="block w-3 h-3 rounded-sm bg-muted"></span>`:a`
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="9 10 4 15 9 20"/>
                        <path d="M20 4v7a4 4 0 0 1-4 4H4"/>
                      </svg>
                    `}
                </button>
              `:a`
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
    `}};Tt([v({attribute:"prompt-label"})],ft.prototype,"promptLabel",2);Tt([h()],ft.prototype,"text",2);Tt([h()],ft.prototype,"attachments",2);Tt([h()],ft.prototype,"sending",2);Tt([h()],ft.prototype,"showUsage",2);Tt([h()],ft.prototype,"usage",2);Tt([h()],ft.prototype,"turnsCompleted",2);Tt([h()],ft.prototype,"model",2);Tt([h()],ft.prototype,"inputFocused",2);Tt([h()],ft.prototype,"dictation",2);Tt([h()],ft.prototype,"dictationNote",2);Tt([h()],ft.prototype,"quote",2);Tt([h()],ft.prototype,"quotePrevThread",2);Tt([V("input[data-attach-input]")],ft.prototype,"fileInput",2);Tt([V("textarea[data-composer-input]")],ft.prototype,"textarea",2);ft=Tt([$("chat-composer")],ft);const ba='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',Ds='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',Ps='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';function Cm(t){return t?`var(--nsc-${t}, currentColor)`:"currentColor"}class Sn{constructor(e,i){this.host=e,this.kind=i,this.ids=new Set,this.ghosts=[],this.onPress=s=>{if(!this.ids.size&&!this.ghosts.length)return;const n=`${this.kind}:`;for(const o of s.composedPath()){const r=o instanceof HTMLElement?o.dataset.flash:void 0;if(r?.startsWith(n)){this.seen(Number(r.slice(n.length)));return}if(o===this.host)return}},e.addController(this)}take(e){if(!e||e.action!=="refresh")return;const i=(e.changed??[]).filter(n=>n.kind===this.kind).map(n=>n.id),s=(e.removed??[]).filter(n=>n.kind===this.kind);if(!(!i.length&&!s.length)){if(i.length&&(this.ids=new Set([...this.ids,...i])),s.length){const n=new Set(s.map(o=>o.id));this.ghosts=[...this.ghosts.filter(o=>!n.has(o.id)),...s.map(({id:o,title:r})=>({id:o,title:r}))],this.ids=new Set([...this.ids].filter(o=>!n.has(o)))}this.host.requestUpdate()}}has(e){return this.ids.has(e)}cls(e){return this.ids.has(e)?"agent-flash":""}key(e){return`${this.kind}:${e}`}seen(e){if(this.ids.has(e)){const i=new Set(this.ids);i.delete(e),this.ids=i,this.host.requestUpdate()}this.ghosts.some(i=>i.id===e)&&(this.ghosts=this.ghosts.filter(i=>i.id!==e),this.host.requestUpdate())}hostConnected(){this.host.addEventListener("pointerdown",this.onPress)}hostDisconnected(){this.host.removeEventListener("pointerdown",this.onPress),this.ids=new Set,this.ghosts=[]}}var Em=Object.defineProperty,Dm=Object.getOwnPropertyDescriptor,zt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Dm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Em(e,i,n),n};const el=864e5,Pm=6,il=272,Am=228,Tn="en-GB";function Bs(t){return Date.parse(`${t}T00:00:00Z`)}function Mm(t){return new Date(t).toISOString().slice(0,10)}function sl(){const t=new Date,e=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`}function _m(t){const e=new Date(t);return Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),1)}function nl(t,e){const i=new Date(t);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+e,1)}const Im=new Intl.DateTimeFormat(Tn,{weekday:"short",timeZone:"UTC"}),Om=Array.from({length:7},(t,e)=>Im.format(Date.UTC(2024,0,1+e))),Lm=new Intl.DateTimeFormat(Tn,{month:"short",timeZone:"UTC"}),Rm=Array.from({length:12},(t,e)=>Lm.format(Date.UTC(2024,e,1))),Nm={left:"m15 18-6-6 6-6",right:"m9 18 6-6-6-6",down:"m6 9 6 6 6-6"};let Ft=class extends C{constructor(){super(...arguments),this.value="",this.name="",this.placeholder="Pick a date",this.label="Date",this.clearable=!1,this.headless=!1,this.fieldClass="px-2 py-1 text-sm bg-surface border border-line rounded",this.open=!1,this.view="days",this.month=0,this.yearsFrom=0,this.anchor=null,this.anchorPressedAt=0,this.onToggle=t=>{t.newState==="closed"&&(this.open=!1,this.detach())},this.onPress=t=>{t.target instanceof Node&&this.anchor?.contains(t.target)&&(this.anchorPressedAt=Date.now())},this.onScroll=t=>{t.target instanceof Node&&this.panel?.contains(t.target)||this.place()},this.place=()=>{const t=this.panel;if(!t||!this.anchor)return;const e=this.anchor.getBoundingClientRect(),i=t.offsetHeight,s=6;let n=e.bottom+s;n+i>window.innerHeight-8&&e.top-s-i>8&&(n=e.top-s-i);const o=Math.min(Math.max(8,e.left),window.innerWidth-il-8);t.style.top=`${Math.max(8,n)}px`,t.style.left=`${Math.max(8,o)}px`}}async show(t){const e=Date.now()-this.anchorPressedAt<500;if(this.anchorPressedAt=0,this.open||e)return;this.anchor=t??this.querySelector(".dp-field")??this;const i=Bs(this.value);this.month=_m(Number.isNaN(i)?Bs(sl()):i),this.view="days",this.open=!0,await this.updateComplete;const s=this.panel;s&&(s.showPopover(),this.place(),window.addEventListener("resize",this.place),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("pointerdown",this.onPress,!0))}hide(){this.panel?.matches(":popover-open")&&this.panel.hidePopover()}disconnectedCallback(){super.disconnectedCallback(),this.detach()}get panel(){return this.querySelector(".dp-panel")}detach(){window.removeEventListener("resize",this.place),window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("pointerdown",this.onPress,!0)}pick(t){this.value=t,this.dispatchEvent(new Event("change",{bubbles:!0})),this.hide()}step(t){this.view==="days"?this.month=nl(this.month,t):this.view==="months"?this.month=nl(this.month,t*12):this.yearsFrom+=t*12}words(t){const e=Bs(t);if(Number.isNaN(e))return this.placeholder;const i=new Date(e).getUTCFullYear()!==new Date().getFullYear();return new Intl.DateTimeFormat(Tn,{...i?{year:"numeric"}:{weekday:"short"},day:"numeric",month:"short",timeZone:"UTC"}).format(e)}render(){return a`
      ${this.name?a`<input type="hidden" name=${this.name} .value=${this.value} />`:d}
      ${this.headless?d:this.renderField()}
      ${this.open?this.renderPanel():d}
    `}renderField(){const t=Number.isNaN(Bs(this.value));return a`<button
      type="button"
      class="dp-field inline-flex min-w-0 items-center gap-2 whitespace-nowrap text-left ${this.fieldClass} ${this.open?"!border-accent":""}"
      aria-haspopup="dialog"
      aria-expanded=${this.open}
      aria-label=${`${this.label}: ${this.words(this.value)}`}
      @click=${e=>{e.stopPropagation(),this.show()}}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0 text-muted">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
      <span class="truncate ${t?"text-muted":"text-ink"}">${this.words(this.value)}</span>
    </button>`}renderPanel(){const t=new Date(this.month).getUTCFullYear(),e=this.view==="days"?new Intl.DateTimeFormat(Tn,{month:"long",year:"numeric",timeZone:"UTC"}).format(this.month):this.view==="months"?String(t):`${this.yearsFrom}–${this.yearsFrom+11}`,i=sl();return a`<div
      class="dp-panel m-0 rounded-xl border border-line bg-surface p-3 text-ink shadow-lg"
      style="position:fixed;inset:auto;width:${il}px;max-width:calc(100vw - 16px);"
      popover="auto"
      role="dialog"
      aria-label=${this.label}
      @toggle=${this.onToggle}
      @click=${s=>s.stopPropagation()}
      @pointerdown=${s=>s.stopPropagation()}
    >
      <div class="mb-2 flex items-center justify-between">
        <button
          type="button"
          class="flex items-center gap-1 rounded-md px-1.5 py-1 text-sm font-medium transition-colors hover:bg-hover disabled:hover:bg-transparent"
          ?disabled=${this.view==="years"}
          @click=${()=>{this.view==="months"&&(this.yearsFrom=t-1),this.view=this.view==="days"?"months":"years"}}
        >
          ${e} ${this.view!=="years"?this.chevron("down"):d}
        </button>
        <span class="flex items-center gap-0.5">
          ${this.navButton("Previous","left",-1)} ${this.navButton("Next","right",1)}
        </span>
      </div>
      <div style="height:${Am}px">
        ${this.view==="days"?this.renderDays(i):this.view==="months"?this.renderGrid(Rm.map((s,n)=>({key:n,label:s,selected:this.value.startsWith(`${t}-${String(n+1).padStart(2,"0")}`),current:i.startsWith(`${t}-${String(n+1).padStart(2,"0")}`)})),s=>{this.month=Date.UTC(t,s,1),this.view="days"}):this.renderGrid(Array.from({length:12},(s,n)=>this.yearsFrom+n).map(s=>({key:s,label:String(s),selected:s===t,current:i.startsWith(String(s))})),s=>{this.month=Date.UTC(s,new Date(this.month).getUTCMonth(),1),this.view="months"})}
      </div>
      <div class="mt-2 flex items-center justify-between px-1 text-xs">
        <button type="button" class="text-accent hover:underline" @click=${()=>this.pick(i)}>Today</button>
        ${this.clearable&&this.value?a`<button type="button" class="text-muted hover:text-ink" @click=${()=>this.pick("")}>Clear</button>`:d}
      </div>
    </div>`}renderDays(t){const e=new Date(this.month),i=this.month-(e.getUTCDay()+6)%7*el,s=e.getUTCMonth();return a`<div class="grid grid-cols-7 text-center">
      ${Om.map(n=>a`<span class="pb-1 text-[11px] font-medium text-muted">${n}</span>`)}
      ${Array.from({length:Pm*7},(n,o)=>i+o*el).map(n=>{const o=Mm(n),r=o===this.value,l=r?"bg-accent font-medium text-white":o===t?"font-semibold text-accent hover:bg-hover":new Date(n).getUTCMonth()===s?"text-ink hover:bg-hover":"text-muted/60 hover:bg-hover";return a`<div class="py-px">
          <button
            type="button"
            aria-pressed=${r}
            class="mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm tabular-nums transition-colors ${l}"
            @click=${()=>this.pick(o)}
          >
            ${new Date(n).getUTCDate()}
          </button>
        </div>`})}
    </div>`}renderGrid(t,e){return a`<div class="grid h-full grid-cols-3 grid-rows-4 gap-1">
      ${t.map(i=>a`<button
          type="button"
          class="rounded-lg text-sm transition-colors ${i.selected?"bg-accent font-medium text-white":i.current?"font-semibold text-accent hover:bg-hover":"text-ink hover:bg-hover"}"
          @click=${()=>e(i.key)}
        >
          ${i.label}
        </button>`)}
    </div>`}navButton(t,e,i){return a`<button
      type="button"
      aria-label=${t}
      class="grid h-7 w-7 place-items-center rounded-md transition-colors hover:bg-hover"
      @click=${()=>this.step(i)}
    >
      ${this.chevron(e)}
    </button>`}chevron(t){const e=t==="down"?14:16;return a`<svg width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-muted">
      <path d=${Nm[t]} />
    </svg>`}};zt([v()],Ft.prototype,"value",2);zt([v()],Ft.prototype,"name",2);zt([v()],Ft.prototype,"placeholder",2);zt([v()],Ft.prototype,"label",2);zt([v({type:Boolean})],Ft.prototype,"clearable",2);zt([v({type:Boolean})],Ft.prototype,"headless",2);zt([v({attribute:"field-class"})],Ft.prototype,"fieldClass",2);zt([h()],Ft.prototype,"open",2);zt([h()],Ft.prototype,"view",2);zt([h()],Ft.prototype,"month",2);zt([h()],Ft.prototype,"yearsFrom",2);Ft=zt([$("mana-date-picker")],Ft);const Fm="(max-width: 639px)";function ue(){return typeof matchMedia=="function"&&matchMedia(Fm).matches}const ln=new Set,vi="mana-pending-delete";function ir(t){return ln.has(t)}function po(){window.dispatchEvent(new Event(vi))}function Yn(t,e,i){ln.add(t),po(),Je(e,{onUndo:()=>{ln.delete(t),po()},onExpire:async()=>{try{await i()}catch(s){console.warn("[goals] delete failed",s)}finally{ln.delete(t),po()}}})}const Bm=4e3;let ni=null;function Je(t,e){ni&&(clearTimeout(ni.timer),ni.expire());const i=document.createElement("div");i.className="mana-undo-toast",i.setAttribute("role","status");const s=document.createElement("span");s.textContent=t;const n=document.createElement("button");n.type="button",n.textContent="Undo",i.append(s,n),document.body.append(i);let o=!1;const r=()=>{i.classList.add("is-leaving"),setTimeout(()=>i.remove(),180),ni?.el===i&&(ni=null)},l=()=>{o||(o=!0,r(),e.onExpire?.())};n.addEventListener("click",()=>{o||(o=!0,clearTimeout(ni?.timer),r(),e.onUndo())}),ni={el:i,timer:window.setTimeout(l,Bm),expire:l}}const mo=84;function sr(t,e){let i=null,s=0,n=0,o=0,r=!1;const l=()=>{t.style.transition="transform .18s ease, background-color .18s ease",t.style.transform="",t.style.backgroundColor="",t.classList.remove("is-swiping","swipe-right","swipe-left","swipe-armed"),setTimeout(()=>t.style.transition="",200)},c=f=>{f.pointerType!=="touch"||!ue()||f.target.closest("input, textarea, [contenteditable]")||(i=f.pointerId,s=f.clientX,n=f.clientY,o=0,r=!1)},u=f=>{if(f.pointerId!==i)return;const b=f.clientX-s,y=f.clientY-n;if(!r){if(Math.abs(y)>10&&Math.abs(y)>Math.abs(b)){i=null;return}if(Math.abs(b)<12)return;if(b>0&&!e.onRight||b<0&&!e.onLeft){i=null;return}r=!0,t.setPointerCapture(f.pointerId),t.classList.add("is-swiping")}o=b>0?e.onRight?b:0:e.onLeft?b:0,t.style.transform=`translateX(${o}px)`,t.classList.toggle("swipe-right",o>0),t.classList.toggle("swipe-left",o<0),t.classList.toggle("swipe-armed",Math.abs(o)>=mo)},p=f=>{if(f.pointerId!==i||(i=null,!r))return;const b=o>=mo?e.onRight:o<=-mo?e.onLeft:void 0,y=x=>{x.stopPropagation(),x.preventDefault()};t.addEventListener("click",y,{capture:!0,once:!0}),setTimeout(()=>t.removeEventListener("click",y,{capture:!0}),350),l(),b?.()},g=f=>{f.pointerId===i&&(i=null,r&&l())};return t.addEventListener("pointerdown",c),t.addEventListener("pointermove",u),t.addEventListener("pointerup",p),t.addEventListener("pointercancel",g),()=>{t.removeEventListener("pointerdown",c),t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",p),t.removeEventListener("pointercancel",g)}}function jm(t){m.getState().updateCommitment(t,{hidden:!0}),Je("Task hidden",{onUndo:()=>void m.getState().updateCommitment(t,{hidden:!1})})}function va(t){t.hidden?Yn(`commit:${t.id}`,"Task deleted",()=>m.getState().deleteCommitment(t.id)):jm(t.id)}function Td(){document.dispatchEvent(new CustomEvent("mana-ideas-changed"))}async function ol(t,e){await We(`/api/ideas/${t}`,{hidden:e}),Td()}function Um(t){ol(t,!0).catch(()=>{}),Je("Idea hidden",{onUndo:()=>void ol(t,!1).catch(()=>{})})}function ya(t){t.hidden?Yn(`idea:${t.id}`,"Idea deleted",async()=>{await Hn(`/api/ideas/${t.id}`),Td()}):Um(t.id)}const ds="mana-fresh-rows",nr={commitment:new Set,idea:new Set},Cd=()=>document.dispatchEvent(new CustomEvent(ds));function Vn(t,e){nr[t].add(e),Cd()}function Ed(t,e){nr[t].delete(e)&&Cd()}function Cn(t){return new Set(nr[t])}function Pt(t,e){const i={text:t,kind:e};document.dispatchEvent(new CustomEvent("mana-planner-note",{detail:i}))}async function or(t,e){const i=crypto.randomUUID();try{const s=await Yt("/api/ideas",{text:e},i);if(!s?.id)throw new Error("no parked item id");Vn("idea",s.id)}catch{return Pt(`Couldn't park: ${e}`,"error"),!1}try{await Hn(`/api/commitments/${t}`,i)}catch{Pt(`Parked, but the task wasn't removed: ${e}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),m.getState().loadCommitments().catch(()=>{}),!0}async function qm(t,e){const i=crypto.randomUUID();let s;try{const n=m.getState().currentWeek??void 0,o=await Yt("/api/commitments",{title:e,week:n},i);if(!o?.id)throw new Error("no task id");s=o.id,await We(`/api/commitments/${s}`,{done:!0},i)}catch{return Pt(`Couldn't mark it done: ${e}`,"error"),!1}try{await Hn(`/api/ideas/${t}`,i)}catch{Pt(`Done this week, but it's still parked: ${e}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),m.getState().loadCommitments().catch(()=>{}),Je("Done this week",{onUndo:()=>void or(s,e)}),!0}async function Qn(t,e,i){const s=crypto.randomUUID();try{const n=m.getState().currentWeek??void 0,o=await Yt("/api/commitments",{title:e,week:n,goalId:i,keepOther:i===null},s);if(!o?.id)throw new Error("no task id");Vn("commitment",o.id)}catch{return Pt(`Couldn't add to the week: ${e}`,"error"),!1}try{await Hn(`/api/ideas/${t}`,s)}catch{Pt(`Added, but it's still parked: ${e}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),m.getState().loadCommitments().catch(()=>{}),!0}function cn(t){return t?`this week's tasks, under ${t}`:"this week's tasks"}function ar(t,e,i){document.dispatchEvent(new CustomEvent("mana-reveal-chat"));const s={text:t,from:e,topic:i};requestAnimationFrame(()=>document.dispatchEvent(new CustomEvent("mana-chat-quote",{detail:s})))}async function Dd(t){try{return(await Yt("/api/tidy-text",{text:t}))?.text?.trim()||null}catch(e){return Pt(e instanceof Error?e.message:"Couldn't fix the wording. Try again.","error"),null}}async function Hm(t){try{return(await Yt("/api/tidy-text",{text:t}))?.text?.trim()||null}catch{return null}}let fo;function zm(){return fo??=fetch("/api/me").then(t=>t.ok?t.json():null).then(t=>t?.login??null).catch(()=>(fo=void 0,null)),fo}async function Wm(){const t=await zm();return t?`user:${t}:tasks.auto_fix_wording`:null}async function Pd(t,e){if(t==null)return;const i=await Wm();!i||m.getState().settings[i]!=="1"||await rr(t,e,void 0,!0)}async function rr(t,e,i,s=!1){const n=s?await Hm(e):await Dd(e);return n?n===e?(s||Pt("The wording already reads fine.","agent"),e):s&&m.getState().commitments.find(r=>r.id===t)?.title!==e?null:(await m.getState().updateCommitment(t,{title:n}),Je("Wording fixed",{onUndo:()=>{i?.(e),m.getState().updateCommitment(t,{title:e})}}),n):null}async function Ad(t,e,i){const s=await Dd(e);if(!s)return null;if(s===e)return Pt("The wording already reads fine.","agent"),e;const n=async o=>{await We(`/api/ideas/${t}`,{text:o}),document.dispatchEvent(new CustomEvent("mana-ideas-changed"))};try{await n(s)}catch{return Pt("Couldn't save the fixed wording.","error"),null}return Je("Wording fixed",{onUndo:()=>{i?.(e),n(e).catch(()=>{})}}),s}let js;function Md(t){js?.();const{anchor:e}=t,i=document.createElement("div");i.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-1.5 shadow-lg",i.style.fontFamily=getComputedStyle(e).fontFamily,i.style.width="200px",i.setAttribute("role","menu"),i.setAttribute("aria-label",`Actions for ${t.label}`),document.body.appendChild(i);let s=!1,n=!1;const o=()=>{n||(n=!0,document.removeEventListener("pointerdown",l,!0),document.removeEventListener("keydown",p,!0),window.removeEventListener("scroll",c,!0),window.removeEventListener("resize",r),ut(d,i),i.remove(),js===r&&(js=void 0))},r=()=>o();js=r;const l=x=>{x.composedPath().includes(i)||o()},c=x=>{(!(x.target instanceof Node)||!i.contains(x.target))&&o()},u=()=>[...i.querySelectorAll("button:not(:disabled)")],p=x=>{if(x.key==="Escape"){x.preventDefault(),x.stopPropagation(),o();return}if(x.key==="Tab"){o();return}if(x.key!=="ArrowDown"&&x.key!=="ArrowUp")return;x.preventDefault();const w=u(),S=w.indexOf(document.activeElement);w[(S+(x.key==="ArrowUp"?-1:1)+w.length)%w.length]?.focus()},g=async()=>{if(!s){s=!0,b();try{await t.onFix()}finally{o()}}},f=(x,w)=>a`<button type="button" role="menuitem"
    class="flex w-full items-center rounded px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none disabled:text-muted"
    ?disabled=${s} @click=${w}>${x}</button>`,b=()=>{i.setAttribute("aria-busy",String(s)),ut(a`
      ${f("Ask Mana about this",()=>{o(),t.onQuote()})}
      ${f(s?"Fixing wording…":"Fix wording",()=>void g())}
      ${(t.extra??[]).map(x=>f(x.label,()=>{o(),x.run()}))}
    `,i)};b();const y=i.getBoundingClientRect();i.style.left=`${Math.max(8,Math.min(t.point.x,window.innerWidth-y.width-8))}px`,i.style.top=`${Math.max(8,Math.min(t.point.y,window.innerHeight-y.height-8))}px`,document.addEventListener("pointerdown",l,!0),document.addEventListener("keydown",p,!0),window.addEventListener("scroll",c,!0),window.addEventListener("resize",r),u()[0]?.focus({preventScroll:!0})}function hs(t,e){return t.goal_id!=null?e.find(i=>i.id===t.goal_id)??null:t.key_result_id!=null?e.find(i=>(i.keyResults??[]).some(s=>s.id===t.key_result_id))??null:null}var Km=Object.defineProperty,Gm=Object.getOwnPropertyDescriptor,ne=(t,e,i,s)=>{for(var n=s>1?void 0:s?Gm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Km(e,i,n),n};function yi(t){document.querySelector("goals-sheet")?.remove();const e=document.createElement("goals-sheet");e.target=t,document.body.append(e)}function Us(){return m.getState().goals.filter(t=>t.status==="active"&&!t.archived)}function Ym(t,e){return e!=null?`k:${e}`:t!=null?`g:${t}`:""}function al(t){return t.startsWith("k:")?{goalId:null,keyResultId:Number(t.slice(2))}:t.startsWith("g:")?{goalId:Number(t.slice(2)),keyResultId:null}:{goalId:null,keyResultId:null}}const Vm=a`<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`,Qm=a`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>`;let jt=class extends C{constructor(){super(...arguments),this.target={kind:"new-commit"},this.draft="",this.newLink="",this.newGoalId=null,this.newDate="",this.busy=!1,this.added=0,this.fixing=!1,this.ideaHidden=!1,this.closing=!1,this.onKey=t=>{t.key==="Escape"&&(t.preventDefault(),this.close())},this.onTitleKey=t=>{t.key!=="Enter"||t.shiftKey||t.isComposing||(t.preventDefault(),this.target.kind==="new-commit"||this.target.kind==="new-kr"?this.add():this.close())}}connectedCallback(){super.connectedCallback(),this.unsub=m.subscribe(()=>this.requestUpdate()),document.addEventListener("keydown",this.onKey);const t=this.target;t.kind==="commit"&&(this.draft=this.commit?.title??""),t.kind==="kr"&&(this.draft=this.kr?.kr.title??""),t.kind==="idea"&&(this.draft=t.text,this.ideaHidden=t.hidden),t.kind==="new-kr"&&(this.newGoalId=t.goalId??Us()[0]?.id??null),document.documentElement.classList.add("goals-sheet-open")}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),document.removeEventListener("keydown",this.onKey),document.documentElement.classList.remove("goals-sheet-open")}firstUpdated(){const t=this.titleEl;t&&(this.grow(t),(this.target.kind==="new-commit"||this.target.kind==="new-kr")&&t.focus())}get commit(){const t=this.target;return t.kind==="commit"?m.getState().commitments.find(e=>e.id===t.id):void 0}get kr(){const t=this.target;if(t.kind==="kr")for(const e of m.getState().goals){const i=e.keyResults.find(s=>s.id===t.id);if(i)return{kr:i,goal:e}}}grow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}async close(){this.closing||(this.closing=!0,await this.saveTitle(),this.slideAway())}slideAway(){this.closing=!0,this.classList.add("is-leaving"),setTimeout(()=>this.remove(),180)}async saveTitle(){const t=this.draft.trim(),e=m.getState();this.target.kind==="commit"&&this.commit&&t&&t!==this.commit.title&&await e.updateCommitment(this.commit.id,{title:t}).catch(n=>console.warn("[goals] save failed",n));const i=this.kr;this.target.kind==="kr"&&i&&t&&t!==i.kr.title&&await e.updateKeyResult(i.kr.id,{title:t}).catch(n=>console.warn("[goals] save failed",n));const s=this.target;if(s.kind==="idea"&&t&&t!==s.text)try{await We(`/api/ideas/${s.id}`,{text:t}),this.target={...s,text:t},document.dispatchEvent(new CustomEvent("mana-ideas-changed"))}catch(n){console.warn("[goals] save failed",n)}}async ask(){const t=this.draft.trim();if(!t)return;const e=this.target.kind==="idea"?"the parked list":cn(this.commit?hs(this.commit,m.getState().goals)?.title:null),i=this.target,s=i.kind==="commit"?`task:${i.id}`:i.kind==="idea"?`idea:${i.id}`:i.kind==="kr"?`kr:${i.id}`:void 0;await this.close(),ar(t,e,s)}async fix(){if(!(this.fixing||!this.draft.trim())){this.fixing=!0;try{await this.saveTitle();const t=this.target,e=this.commit,i=n=>{this.closing||(this.draft=n,this.target.kind==="idea"&&(this.target={...this.target,text:n}),this.updateComplete.then(()=>{this.titleEl&&this.grow(this.titleEl)}))},s=t.kind==="idea"?await Ad(t.id,t.text,i):e?await rr(e.id,e.title,i):null;s&&!this.closing&&(this.draft=s,t.kind==="idea"&&(this.target={...t,text:s}),await this.updateComplete,this.titleEl&&this.grow(this.titleEl))}finally{this.fixing=!1}}}moveIdeaToWeek(){const t=this.target;t.kind==="idea"&&(this.slideAway(),Qn(t.id,this.draft.trim()||t.text))}setIdeaHidden(t){const e=this.target;e.kind==="idea"&&(this.ideaHidden=t,We(`/api/ideas/${e.id}`,{hidden:t}).then(()=>document.dispatchEvent(new CustomEvent("mana-ideas-changed"))).catch(()=>{this.ideaHidden=!t}))}async add(){const t=this.draft.trim();if(!t||this.busy)return;const e=m.getState();this.busy=!0;try{if(this.target.kind==="new-commit"){const i=await e.createCommitment({title:t,...al(this.newLink)});Pd(i,t)}else this.newGoalId!=null&&await e.addKeyResult(this.newGoalId,t,this.newDate||null);this.draft="",this.added+=1,this.titleEl&&(this.titleEl.value="",this.grow(this.titleEl),this.titleEl.focus())}catch(i){console.warn("[goals] add failed",i)}finally{this.busy=!1}}toggleDone(){if(this.target.kind==="idea"){this.moveIdeaToWeek();return}const t=m.getState();this.commit&&t.updateCommitment(this.commit.id,{done:!this.commit.done});const e=this.kr;e&&t.updateKeyResult(e.kr.id,{done:!e.kr.done})}remove_(){const t=m.getState(),e=this.commit,i=this.kr;this.closing=!0,this.classList.add("is-leaving"),setTimeout(()=>this.remove(),180),e&&va(e),i&&Yn(`kr:${i.kr.id}`,"Key result deleted",()=>t.deleteKeyResult(i.kr.id));const s=this.target;s.kind==="idea"&&ya({id:s.id,hidden:this.ideaHidden})}renderTextActions(){return a`<button type="button" class="gs-field gs-action" @click=${()=>void this.ask()}>
        <span class="gs-label">Ask Mana about this</span><span class="gs-chev" aria-hidden="true">›</span>
      </button>
      <button type="button" class="gs-field gs-action" ?disabled=${this.fixing} aria-busy=${this.fixing} @click=${()=>void this.fix()}>
        <span class="gs-label">${this.fixing?"Fixing wording…":"Fix wording"}</span>
      </button>`}renderLinkSelect(t,e){return a`<label class="gs-field">
      <span class="gs-label">Goal</span>
      <select class="gs-select" .value=${t} @change=${i=>e(i.target.value)}>
        <option value="" ?selected=${t===""}>No goal</option>
        ${Us().map(i=>a`
          <option value=${`g:${i.id}`} ?selected=${t===`g:${i.id}`}>${i.title}</option>
          ${i.keyResults.filter(s=>!s.done||t===`k:${s.id}`).map(s=>a`<option value=${`k:${s.id}`} ?selected=${t===`k:${s.id}`}> ${s.title}</option>`)}
        `)}
      </select>
    </label>`}renderTitle(t,e){return a`<div class="gs-title-row">
      ${e?a`<button type="button" class="gs-check ${e.done?"is-done":""}" aria-label=${e.label??(e.done?"Mark incomplete":"Mark complete")} title=${e.label??d} @click=${this.toggleDone}>${e.done?Vm:d}</button>`:d}
      <textarea
        class="gs-title ${e?.done?"is-done":""}"
        rows="1"
        enterkeyhint=${e?"done":"send"}
        placeholder=${t}
        .value=${this.draft}
        @input=${i=>{const s=i.target;this.draft=s.value,this.grow(s)}}
        @keydown=${this.onTitleKey}
      ></textarea>
      ${e?d:a`<button type="button" class="gs-send" aria-label="Add" ?disabled=${!this.draft.trim()||this.busy} @click=${()=>this.add()}>${Qm}</button>`}
    </div>`}renderBody(){const t=this.target,e=m.getState();if(t.kind==="commit"){const i=this.commit;return i?a`
        ${this.renderTitle("Task name",i.publisher_count!=null?null:{done:i.done===1})}
        <div class="gs-fields">
          ${this.renderLinkSelect(Ym(i.goal_id,i.key_result_id),s=>void e.updateCommitment(i.id,al(s)))}
          <label class="gs-field">
            <span class="gs-label">Repeat every week</span>
            <input type="checkbox" class="gs-switch" .checked=${i.recurring===1} @change=${s=>void e.updateCommitment(i.id,{recurring:s.target.checked})} />
          </label>
          <label class="gs-field">
            <span class="gs-label">Target</span>
            <input class="gs-chip" type="number" min="1" max="999" .value=${String(pn(i))}
              @change=${s=>{const n=s.currentTarget;n.value&&n.validity.valid?e.updateCommitment(i.id,{weeklyTarget:n.valueAsNumber}):n.value=String(pn(i))}} />
          </label>
          ${this.renderTextActions()}
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>${i.hidden?"Delete task":"Hide task"}</button>`:a`<p class="gs-empty">This task is gone.</p>`}if(t.kind==="idea")return a`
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
        <button type="button" class="gs-delete" @click=${this.remove_}>${this.ideaHidden?"Delete idea":"Hide idea"}</button>`;if(t.kind==="kr"){const i=this.kr;if(!i)return a`<p class="gs-empty">This key result is gone.</p>`;const{kr:s,goal:n}=i;return a`
        <p class="gs-context">${n.title}</p>
        ${this.renderTitle("Key result",{done:s.done===1})}
        <div class="gs-fields">
          <label class="gs-field">
            <span class="gs-label">Due</span>
            <input type="date" class="gs-date" .value=${s.target_date??""} @change=${o=>void e.updateKeyResult(s.id,{targetDate:o.target.value||null})} />
          </label>
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>Delete key result</button>`}if(t.kind==="new-kr"){const i=Us();return i.length===0?a`<p class="gs-empty">Add a goal first, then its key results.</p>`:a`
        ${this.renderTitle("New key result",null)}
        <div class="gs-chips">
          <select class="gs-chip" aria-label="Goal" @change=${s=>this.newGoalId=Number(s.target.value)}>
            ${i.map(s=>a`<option value=${s.id} ?selected=${s.id===this.newGoalId}>${s.title}</option>`)}
          </select>
          <input type="date" class="gs-chip" aria-label="Due date" .value=${this.newDate} @change=${s=>this.newDate=s.target.value} />
        </div>
        ${this.added?a`<p class="gs-added">${this.added} added</p>`:d}`}return a`
      ${this.renderTitle("New task this week",null)}
      <div class="gs-chips">
        <select class="gs-chip" aria-label="Goal" @change=${i=>this.newLink=i.target.value}>
          <option value="" ?selected=${this.newLink===""}>Mana picks the goal</option>
          ${Us().map(i=>a`
            <option value=${`g:${i.id}`} ?selected=${this.newLink===`g:${i.id}`}>${i.title}</option>
            ${i.keyResults.filter(s=>!s.done).map(s=>a`<option value=${`k:${s.id}`} ?selected=${this.newLink===`k:${s.id}`}> ${s.title}</option>`)}
          `)}
        </select>
      </div>
      ${this.added?a`<p class="gs-added">${this.added} added</p>`:d}`}render(){return a`
      <div class="gs-backdrop" @click=${()=>this.close()}></div>
      <div class="gs-panel" role="dialog" aria-modal="true" aria-label="Edit">
        <div class="gs-grip" aria-hidden="true"></div>
        ${this.renderBody()}
      </div>
    `}};ne([v({attribute:!1})],jt.prototype,"target",2);ne([h()],jt.prototype,"draft",2);ne([h()],jt.prototype,"newLink",2);ne([h()],jt.prototype,"newGoalId",2);ne([h()],jt.prototype,"newDate",2);ne([h()],jt.prototype,"busy",2);ne([h()],jt.prototype,"added",2);ne([h()],jt.prototype,"fixing",2);ne([h()],jt.prototype,"ideaHidden",2);ne([V("textarea")],jt.prototype,"titleEl",2);jt=ne([$("goals-sheet")],jt);var Xm=Object.defineProperty,Jm=Object.getOwnPropertyDescriptor,Ci=(t,e,i,s)=>{for(var n=s>1?void 0:s?Jm(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Xm(e,i,n),n};const Zm=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function tf(t){const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(!e)return t;const i=Number(e[3]),s=Zm[Number(e[2])-1],n=e[1].slice(2);return`${i} ${s} ${n}`}function ef(t){if(!/^(\d{4})-(\d{2})-(\d{2})$/.exec(t))return null;const i=new Date(`${t}T00:00:00`).getTime();return Math.round((i-Date.now())/864e5)}let Ge=class extends C{constructor(){super(...arguments),this.index=0,this.highlight=!1,this.editing=!1,this.dragEnabled=!1,this.dragOverPos=null,this.onPendingDelete=()=>this.requestUpdate(),this.onRowTap=t=>{!ue()||this.editing||t.target.closest("button, input, textarea, mana-date-picker")||(this.clearHighlight(),yi({kind:"kr",id:this.kr.id}))},this.onHandleDown=()=>{this.dragEnabled=!0},this.onDragStart=t=>{if(!this.dragEnabled){t.preventDefault();return}t.dataTransfer&&(t.dataTransfer.setData("text/x-kr-id",String(this.kr.id)),t.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.dragEnabled=!1,this.dragOverPos=null},this.onDragOver=t=>{if(!t.dataTransfer?.types.includes("text/x-kr-id"))return;t.preventDefault(),t.dataTransfer.dropEffect="move";const e=t.currentTarget.getBoundingClientRect();this.dragOverPos=t.clientY<e.top+e.height/2?"before":"after"},this.onDragLeave=()=>{this.dragOverPos=null},this.onDrop=async t=>{const e=t.dataTransfer?.getData("text/x-kr-id"),i=e?Number(e):NaN,s=this.dragOverPos;if(this.dragOverPos=null,!Number.isFinite(i)||i===this.kr.id)return;t.preventDefault();const n=s==="after"?this.index+1:this.index;await m.getState().reorderKeyResult(i,n)},this.onEditKeydown=t=>{t.key==="Enter"?(t.preventDefault(),this.commitEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editing=!1)}}connectedCallback(){super.connectedCallback(),this.unsubFocused=H(this,m,t=>t.focusedRowKey),window.addEventListener(vi,this.onPendingDelete)}disconnectedCallback(){super.disconnectedCallback(),this.unsubFocused?.(),this.detachSwipe?.(),this.detachSwipe=void 0,window.removeEventListener(vi,this.onPendingDelete)}updated(){if(this.style.display=ir(`kr:${this.kr.id}`)?"none":"",this.detachSwipe)return;const t=this.querySelector("li.kr");t&&(this.detachSwipe=sr(t,{onRight:()=>{const e=this.kr.done===1;this.toggleDone(),Je(e?"Marked not done":"Completed",{onUndo:()=>void m.getState().updateKeyResult(this.kr.id,{done:e})})},onLeft:()=>{const e=this.kr.id;Yn(`kr:${e}`,"Key result deleted",()=>m.getState().deleteKeyResult(e))}}))}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("kr-touched",{detail:{id:this.kr.id},bubbles:!0,composed:!0}))}async toggleDone(){this.clearHighlight(),await m.getState().updateKeyResult(this.kr.id,{done:!this.kr.done})}async delete(){await m.getState().deleteKeyResult(this.kr.id)}startEdit(){if(!this.editing){if(this.clearHighlight(),ue()){yi({kind:"kr",id:this.kr.id});return}this.editing=!0}}async focusTitle(){this.editing||(this.clearHighlight(),this.editing=!0),await this.updateComplete;const t=this.querySelector("input.kr-title");t?.focus(),t?.select()}async commitEdit(t){const e=t.trim();this.editing=!1,!(!e||e===this.kr.title)&&await m.getState().updateKeyResult(this.kr.id,{title:e})}async pickDate(t){t.stopPropagation(),await this.querySelector("mana-date-picker.kr-date-picker")?.show(t.currentTarget)}async onDateChange(t){const e=t.target.value;await m.getState().updateKeyResult(this.kr.id,{targetDate:e||null})}renderDateChip(){if(this.kr.done===1)return a`<span
        class="kr-chip shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-full"
        style="color:var(--nsc-green);background:color-mix(in srgb, var(--nsc-green) 13%, transparent);"
        >Done</span
      >`;if(this.kr.target_date){const t=ef(this.kr.target_date);if(t!=null&&t<0)return a`<button
          type="button"
          class="kr-date-btn shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-full"
          style="color:var(--nsc-red);background:color-mix(in srgb, var(--nsc-red) 13%, transparent);"
          title="Change target date"
          @click=${this.pickDate}
        >
          Overdue
        </button>`;const e=t!=null&&t<=7;return a`<button
        type="button"
        class="kr-date-btn shrink-0 text-xs hover:opacity-80"
        style="color:${e?"var(--nsc-amber)":"var(--color-muted)"};"
        title="Change target date"
        @click=${this.pickDate}
      >
        ${tf(this.kr.target_date)}
      </button>`}return a`<button
      type="button"
      class="kr-date-btn empty shrink-0 text-xs text-muted opacity-0 group-hover/kr:opacity-60 hover:!opacity-100"
      title="Set target date"
      @click=${this.pickDate}
    >
      + date
    </button>`}render(){const t=this.kr.done===1,e=this.dragOverPos==="before"?"border-t-2 border-t-accent":this.dragOverPos==="after"?"border-b-2 border-b-accent":"border-t-2 border-b-2 border-transparent",i=`kr:${this.kr.id}`,n=m.getState().focusedRowKey===i?"bg-hover":"";return a`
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
          ${t?a`<svg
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
        ${this.editing?a`<input
              class="kr-title inline-edit flex-1 bg-transparent border-b border-line text-sm outline-none"
              .value=${this.kr.title}
              placeholder="Unnamed key result"
              aria-label="Key result title"
              autofocus
              @keydown=${this.onEditKeydown}
              @blur=${o=>this.commitEdit(o.target.value)}
            />`:a`<span
              class="kr-title flex-1 text-sm cursor-text ${t?"line-through":this.highlight?"font-medium":""} ${this.kr.title?"":"text-muted"}"
              style=${this.highlight&&!t?"color:var(--nsc-green);":""}
              @click=${this.startEdit}
              >${this.kr.title||"Unnamed key result"}</span
            >`}
        ${this.renderDateChip()}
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
    `}};Ci([v({attribute:!1})],Ge.prototype,"kr",2);Ci([v({attribute:!1})],Ge.prototype,"index",2);Ci([v({type:Boolean})],Ge.prototype,"highlight",2);Ci([h()],Ge.prototype,"editing",2);Ci([h()],Ge.prototype,"dragEnabled",2);Ci([h()],Ge.prototype,"dragOverPos",2);Ge=Ci([$("key-result-row")],Ge);const _d=["slate","red","orange","amber","green","teal","blue","indigo","violet","pink"],Id=["target","rocket","compass","flag","flame","lightbulb","heart","dumbbell","brain","book","briefcase","code","pen","megaphone","camera","mountain","globe","zap","star","sparkles"];let qs;function sf(t){qs?.();const{goal:e,anchor:i}=t,s=document.createElement("div");s.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",s.style.fontFamily=getComputedStyle(i).fontFamily,s.style.width=`${Math.min(256,window.innerWidth-16)}px`,s.style.maxHeight=`${window.innerHeight-16}px`,s.dataset.goalMenu=String(e.id),document.body.appendChild(s);let n=t.page??"main",o=!1,r="",l=!1;const c=(k=!1)=>{l||(l=!0,document.removeEventListener("pointerdown",p,!0),document.removeEventListener("keydown",x,!0),window.removeEventListener("scroll",g,!0),window.removeEventListener("resize",f),ut(d,s),s.remove(),qs===u&&(qs=void 0),k&&i.isConnected&&i.focus({preventScroll:!0}))},u=()=>c();qs=u;const p=k=>{k.composedPath().includes(s)||c()},g=k=>{(!(k.target instanceof Node)||!s.contains(k.target))&&c()},f=()=>c(),b=()=>[...s.querySelectorAll("button:not(:disabled)")],y=()=>b()[0]?.focus({preventScroll:!0}),x=k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),n!=="main"?S("main"):c(!0);return}if(k.key==="Tab"){c();return}if(!s.contains(document.activeElement)||!["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Home","End"].includes(k.key))return;k.preventDefault(),k.stopPropagation();const M=b(),ot=M.indexOf(document.activeElement),ei=k.key==="Home"?0:k.key==="End"?M.length-1:(ot+(["ArrowUp","ArrowLeft"].includes(k.key)?-1:1)+M.length)%M.length;M[ei]?.focus()},w=()=>{const k=i.getBoundingClientRect(),M=s.getBoundingClientRect(),ot=t.point?.x??k.left,ei=t.point?.y??(k.bottom+6+M.height>window.innerHeight-8?k.top-M.height-6:k.bottom+6);s.style.left=`${Math.max(8,Math.min(ot,window.innerWidth-M.width-8))}px`,s.style.top=`${Math.max(8,Math.min(ei,window.innerHeight-M.height-8))}px`},S=k=>{n=k,r="",Q(),y()},U=k=>{c(),t.onAction(k)},z=async k=>{if(!o){o=!0,r="",Q();try{await k(),c(!0)}catch(M){o=!1,r=M instanceof Error?M.message:"Could not update goal. Try again.",l||(Q(),y())}}},P=(k,M,ot=!1)=>a`<button
    type="button" role=${n==="status"?"menuitemradio":"menuitem"}
    aria-checked=${n==="status"?String(ot):d}
    class="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
    ?disabled=${o} @click=${M}><span class="flex-1">${k}</span>${ot?a`<span aria-hidden="true">✓</span>`:d}</button>`,Q=()=>{s.setAttribute("role",n==="main"||n==="status"?"menu":"dialog"),s.setAttribute("aria-label",n==="main"?`Actions for ${e.title}`:`Goal ${n}`),s.setAttribute("aria-busy",String(o)),ut(a`
      ${n!=="main"?a`<button type="button" role=${n==="status"?"menuitem":d} class="w-full rounded px-3 py-2 text-left text-sm font-medium hover:bg-hover" ?disabled=${o} @click=${()=>S("main")}>‹ Back</button>`:d}
      ${n==="main"?a`
        ${P("Rename",()=>U("rename"))}
        ${P("Add key result",()=>U("add-kr"))}
        ${P("Change target date",()=>U("target-date"))}
        ${P("Change color",()=>S("color"))}
        ${P("Change icon",()=>S("icon"))}
        ${P("Change status",()=>S("status"))}
        ${P(t.expanded?"Collapse key results":"Expand key results",()=>U("toggle"))}
        ${P("Edit details and history",()=>U("details"))}
        ${e.archived?P("Restore goal",()=>void z(()=>m.getState().updateGoal(e.id,{status:"active"}))):P("Archive goal",()=>void z(()=>m.getState().deleteGoal(e.id,!1)))}
      `:d}
      ${n==="color"?a`<div class="grid grid-cols-5 gap-2 p-2" role="group" aria-label="Color">
        ${[null,..._d].map(k=>a`<button type="button"
          class="grid h-8 w-8 place-items-center rounded-full text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style="background:${k?`var(--nsc-${k})`:"var(--color-hover)"};${(e.color??null)===k?"box-shadow:0 0 0 2px var(--color-ink);":""}"
          aria-label=${k??"No color"} aria-pressed=${(e.color??null)===k} title=${k??"No color"}
          ?disabled=${o} @click=${()=>void z(()=>m.getState().updateGoal(e.id,{color:k}))}
        >${k?d:"∅"}</button>`)}
      </div>`:d}
      ${n==="icon"?a`<div class="grid grid-cols-5 gap-1 p-2" role="group" aria-label="Icon">
        ${[null,...Id].map(k=>a`<button type="button"
          class="grid h-8 w-8 place-items-center rounded hover:bg-hover focus-visible:bg-hover outline-none"
          style=${(e.symbol??null)===k?"background:var(--color-hover);box-shadow:inset 0 0 0 1.5px var(--color-ink);":""}
          aria-label=${k??"No icon"} aria-pressed=${(e.symbol??null)===k} title=${k??"No icon"}
          ?disabled=${o} @click=${()=>void z(()=>m.getState().updateGoal(e.id,{symbol:k}))}
        ><span class="inline-flex h-4 w-4 items-center justify-center">${k?X(ci(di[k])):"∅"}</span></button>`)}
      </div>`:d}
      ${n==="status"?["active","paused","shipped"].map(k=>P({active:"Active",paused:"Paused",shipped:"Shipped"}[k],()=>void z(()=>m.getState().updateGoal(e.id,{status:k})),e.status===k)):d}
      ${r?a`<p role="alert" class="px-3 py-2 text-xs text-red-500">${r}</p>`:d}
    `,s),w()};return document.addEventListener("pointerdown",p,!0),document.addEventListener("keydown",x,!0),window.addEventListener("scroll",g,!0),window.addEventListener("resize",f),Q(),y(),u}var nf=Object.defineProperty,of=Object.getOwnPropertyDescriptor,ve=(t,e,i,s)=>{for(var n=s>1?void 0:s?of(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&nf(e,i,n),n};const lr="slmai.cockpit.collapsedGoals",af=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],rf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';function lf(t){if(!/^(\d{4})-(\d{2})-(\d{2})$/.exec(t))return"";const i=new Date(`${t}T00:00:00`),s=new Date,n=Math.round((i.getTime()-s.getTime())/864e5);if(n<0)return"overdue";if(n===0)return"due today";if(n<31)return`${n} day${n===1?"":"s"} left`;const o=Math.round(n/30.44);if(o<12)return`${o} month${o===1?"":"s"} left`;const r=n/365.25,l=r<2?r.toFixed(1):String(Math.round(r));return`${l} year${l==="1"||l==="1.0"?"":"s"} left`}function cf(t){const e=/^(\d{4})-(\d{2})-\d{2}$/.exec(t);return e?`${af[Number(e[2])-1]} ${e[1]}`:t}function rl(){try{const t=localStorage.getItem(lr);if(!t)return new Set;const e=JSON.parse(t);return Array.isArray(e)?new Set(e.filter(i=>typeof i=="number")):new Set}catch{return new Set}}function ll(t){try{localStorage.setItem(lr,JSON.stringify(Array.from(t)))}catch{}}let Qt=class extends C{constructor(){super(...arguments),this.northStars=[],this.highlight=!1,this.highlightKrIds=new Set,this.flashKrIds=new Set,this.editingTitle=!1,this.markerOpen=!1,this.creatingKR=!1,this.collapsed=rl(),this.onStorage=t=>{(t.key===lr||t.key==null)&&(this.collapsed=rl())},this.onDocClick=t=>{this.markerOpen&&!this.contains(t.target)&&(this.markerOpen=!1)},this.onTitleKeydown=t=>{t.key==="Enter"?(t.preventDefault(),this.commitTitle(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocClick),window.addEventListener("storage",this.onStorage),this.unsubFocused=H(this,m,t=>t.focusedRowKey)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocClick),window.removeEventListener("storage",this.onStorage),this.unsubFocused?.(),this.closeMenu?.()}get expanded(){return!this.collapsed.has(this.goal.id)}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("goal-touched",{detail:{id:this.goal.id},bubbles:!0,composed:!0}))}toggleExpand(t){if(t.target?.closest("[data-no-toggle]"))return;this.clearHighlight();const i=new Set(this.collapsed);this.expanded?i.add(this.goal.id):i.delete(this.goal.id),this.collapsed=i,ll(i)}onCardClick(t){const e=t.target;(!this.expanded||e.closest(".goal-head"))&&this.toggleExpand(t)}starFor(t){return t?this.northStars.find(e=>e.slug===t)??null:null}openModal(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("open-modal",{detail:{id:this.goal.id},bubbles:!0,composed:!0}))}async commitTitle(t){const e=t.trim();this.editingTitle=!1,!(!e||e===this.goal.title)&&await m.getState().updateGoal(this.goal.id,{title:e})}async pickDate(t){t.stopPropagation(),await this.querySelector("mana-date-picker.goal-date-picker")?.show(t.currentTarget)}async onDateChange(t){const e=t.target.value;await m.getState().updateGoal(this.goal.id,{targetDate:e||null})}async recategorize(t){this.markerOpen=!1,(this.goal.north_star??null)!==t&&await m.getState().updateGoal(this.goal.id,{northStar:t})}async beginAddKR(t){if(t?.stopPropagation(),this.creatingKR)return;if(this.clearHighlight(),ue()){yi({kind:"new-kr",goalId:this.goal.id});return}const e=new Set(this.collapsed);e.delete(this.goal.id),this.collapsed=e,ll(e),this.creatingKR=!0;try{const i=await m.getState().addKeyResult(this.goal.id,"");await this.updateComplete,await[...this.querySelectorAll("key-result-row")].find(n=>n.kr.id===i)?.focusTitle()}catch(i){Pt(i instanceof Error?i.message:"Couldn't add key result","error")}finally{this.creatingKR=!1}}get krProgress(){const t=this.goal.keyResults??[],e=t.length,i=t.filter(n=>n.done===1).length,s=e?Math.round(i/e*100):0;return{done:i,total:e,pct:s}}renderMarker(){const t=this.goal.symbol??null,e=this.goal.color??null,i=t?di[t]:void 0,s=Cm(e),{done:n,total:o,pct:r}=this.krProgress,l=i?a`<span
          style="display:inline-block;width:15px;height:15px;color:${s};position:relative;"
          >${X(ci(i))}</span
        >`:d;if(o===0)return i?a`
        <span
          class="goal-marker-slot inline-flex items-center justify-center shrink-0"
          title=${this.goal.title}
          style="width:18px;height:18px;"
        >
          ${l}
        </span>
      `:d;const c=97.39,u=c*(1-r/100);return a`
      <span
        class="goal-marker-slot relative inline-flex items-center justify-center shrink-0"
        title=${`${n}/${o} key results · ${r}%`}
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
            stroke="var(--color-line)" stroke-width="3.5"
          />
          <circle
            cx="18" cy="18" r="15.5" fill="none"
            stroke=${s} stroke-width="3.5" stroke-linecap="round"
            stroke-dasharray=${c} stroke-dashoffset=${u}
            style="transition:stroke-dashoffset .35s ease;"
          />
        </svg>
        ${l}
      </span>
    `}renderTargetLine(){if(this.goal.target_date){const t=lf(this.goal.target_date),e=t==="overdue";return a`<div
        class="goal-target-line flex items-center gap-1.5 text-sm text-muted"
      >
        <span style="width:13px;height:13px;display:inline-flex;opacity:.7;"
          >${X(rf)}</span
        >
        <button
          type="button"
          class="goal-date-btn hover:text-ink"
          title="Change target date"
          data-no-toggle
          @click=${this.pickDate}
        >
          ${cf(this.goal.target_date)}
        </button>
        ${t?a`<span class="opacity-50">·</span>
              <span style=${e?"color:var(--nsc-red)":""}>${t}</span>`:d}
      </div>`}return a`<button
      type="button"
      class="goal-date-btn empty text-sm text-muted opacity-0 group-hover:opacity-60 hover:!opacity-100"
      title="Set target date"
      data-no-toggle
      @click=${this.pickDate}
    >
      + set target date
    </button>`}renderStatusBadge(){if(!this.goal.archived)return d;const t=this.goal.status==="killed"?"archived":this.goal.status;return a`<span
      class="goal-status-badge ml-2 text-[10px] px-1.5 py-0.5 rounded border border-line text-muted"
      >${t}</span
    >`}openMenu(t,e="main"){if(t.target.closest("input, textarea, [contenteditable]"))return;t.preventDefault(),t.stopPropagation(),this.clearHighlight();const s=this.querySelector(".goal-kebab");if(!s)return;const n=t.type==="contextmenu"&&"clientX"in t&&(t.clientX||t.clientY)?{x:t.clientX,y:t.clientY}:void 0;this.closeMenu=sf({goal:this.goal,anchor:s,point:n,page:e,expanded:this.expanded,onAction:o=>{o==="details"?this.openModal(new Event("click")):o==="target-date"?this.pickDate(new Event("click")):o==="toggle"?this.toggleExpand(new Event("click")):o==="rename"?(this.editingTitle=!0,this.updateComplete.then(()=>{const r=this.querySelector("input.goal-title");r?.focus(),r?.select()})):o==="add-kr"&&this.beginAddKR()}})}onMenuKey(t){(t.key==="ContextMenu"||t.shiftKey&&t.key==="F10")&&this.openMenu(t)}statusChipMeta(t){switch(t){case"shipped":return{label:"Shipped",color:"var(--nsc-green)",always:!0};case"paused":return{label:"Paused",color:"var(--nsc-amber)",always:!0};case"killed":return{label:"Archived",color:"var(--color-muted)",always:!0};default:return{label:"Active",color:"var(--color-muted)",always:!1}}}renderStatusChip(){const t=this.goal.status??"active";if(t==="active")return d;const e=this.statusChipMeta(t);return a`<span class="goal-status-wrap relative" data-no-toggle>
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
    </span>`}render(){const t=this.goal.keyResults??[],e=this.expanded,i=this.goal.archived?"opacity-60":"",s=`goal:${this.goal.id}`,o=m.getState().focusedRowKey===s?"bg-hover":"";return a`
      <li
        class="goal group relative flex flex-col px-2 -mx-2 py-3 rounded-lg ${e?"":"cursor-pointer hover:bg-hover"} ${i} ${o}"
        data-id=${this.goal.id}
        data-row-key=${s}
        tabindex="0"
        @click=${this.onCardClick}
        @contextmenu=${r=>this.openMenu(r)}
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
            >${X(e?Ds:Ps)}</button
          >
          <span class="goal-marker-col mt-px">${this.renderMarker()}</span>
          <div class="flex-1 min-w-0 flex flex-col gap-0.5">
            <div class="flex items-center gap-2 flex-wrap">
              ${this.editingTitle?a`<input
                    class="goal-title inline-edit flex-1 bg-transparent border-b border-line outline-none text-base font-semibold"
                    .value=${this.goal.title}
                    autofocus
                    data-no-toggle
                    @keydown=${this.onTitleKeydown}
                    @blur=${r=>this.commitTitle(r.target.value)}
                  />`:a`<span
                    class="goal-title text-base font-semibold"
                    style=${this.highlight?"color:var(--nsc-green);":""}
                    >${this.goal.title}</span
                  >`}
              ${this.renderStatusChip()}
            </div>
            ${this.renderTargetLine()}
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
            <span class="inline-flex h-3.5 w-3.5" aria-hidden="true">${X(ba)}</span>
            New KR
          </button>
          <button
            type="button"
            class="goal-kebab text-muted hover:text-ink px-1 text-lg leading-none shrink-0"
            aria-label=${`Actions for ${this.goal.title}`}
            aria-haspopup="menu"
            data-no-toggle
            @click=${r=>this.openMenu(r)}
          >
            ⋮
          </button>
        </div>
        ${e&&t.length>0?a`<ul id=${`goal-krs-${this.goal.id}`} class="kr-list relative pl-[65px] lg:pl-[49px] mt-2 flex flex-col">
              ${e?t.map((r,l)=>a`<key-result-row class=${this.flashKrIds.has(r.id)?"agent-flash":""} data-flash=${`kr:${r.id}`} .kr=${r} .index=${l} .highlight=${this.highlightKrIds.has(r.id)}></key-result-row>`):d}
            </ul>`:d}
      </li>
    `}};ve([v({attribute:!1})],Qt.prototype,"goal",2);ve([v({attribute:!1})],Qt.prototype,"northStars",2);ve([v({type:Boolean})],Qt.prototype,"highlight",2);ve([v({attribute:!1})],Qt.prototype,"highlightKrIds",2);ve([v({attribute:!1})],Qt.prototype,"flashKrIds",2);ve([h()],Qt.prototype,"editingTitle",2);ve([h()],Qt.prototype,"markerOpen",2);ve([h()],Qt.prototype,"creatingKR",2);ve([h()],Qt.prototype,"collapsed",2);Qt=ve([$("goal-row")],Qt);var df=Object.defineProperty,hf=Object.getOwnPropertyDescriptor,Od=(t,e,i,s)=>{for(var n=s>1?void 0:s?hf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&df(e,i,n),n};let xa=class extends C{constructor(){super(...arguments),this.events=[]}fmt(t){return new Date(t*1e3).toLocaleDateString("en-CA")}render(){return this.events.length?a`
      <ul class="gm-history flex flex-col gap-1 text-xs">
        ${this.events.map(t=>a`
            <li class="grid grid-cols-[auto_auto_1fr] gap-2 items-baseline">
              <time class="text-muted">${this.fmt(t.changed_at)}</time>
              <span class="ev font-medium">${t.event}</span>
              <span class="text-muted">
                ${t.from_value||t.to_value?a`${t.from_value||""} → ${t.to_value||""}`:d}
              </span>
            </li>
          `)}
      </ul>
    `:a`<div class="text-xs text-muted italic">
        (no events yet)
      </div>`}};Od([v({attribute:!1})],xa.prototype,"events",2);xa=Od([$("goal-history-popover")],xa);var uf=Object.defineProperty,pf=Object.getOwnPropertyDescriptor,bt=(t,e,i,s)=>{for(var n=s>1?void 0:s?pf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&uf(e,i,n),n};const mf=[{value:"active",label:"active"},{value:"paused",label:"paused"},{value:"shipped",label:"shipped"},{value:"killed",label:"archived"}];let pt=class extends C{constructor(){super(...arguments),this.goalId=null,this.creating=!1,this.northStars=[],this.goal=null,this.keyResults=[],this.commitments=[],this.events=[],this.stats=null,this.loading=!1,this.completedOpen=!1,this.editTitle="",this.editNorthStar="",this.editTargetDate="",this.editStatus="active",this.editColor=null,this.editSymbol=null}updated(t){t.has("goalId")&&(this.goalId==null?this.reset():this.fetch(this.goalId)),t.has("creating")&&this.creating&&(this.reset(),this.editTitle="",this.editNorthStar="",this.editTargetDate="",this.editStatus="active",this.editColor=null,this.editSymbol=null)}reset(){this.goal=null,this.keyResults=[],this.commitments=[],this.events=[],this.stats=null}async fetch(t){this.loading=!0;try{const e=await Gt.goals.summary(t);this.goal=e.goal,this.keyResults=e.keyResults,this.commitments=e.commitments,this.events=e.events,this.stats=e.stats,this.editNorthStar=e.goal.north_star??"",this.editTargetDate=e.goal.target_date??"",this.editStatus=e.goal.status,this.editColor=e.goal.color??null,this.editSymbol=e.goal.symbol??null}finally{this.loading=!1}}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}async save(){this.goal&&(await m.getState().updateGoal(this.goal.id,{northStar:this.editNorthStar||null,targetDate:this.editTargetDate||null,status:this.editStatus,color:this.editColor,symbol:this.editSymbol}),this.close())}async archive(){this.goal&&confirm(`archive "${this.goal.title}"? it stays in history, hidden from the board.`)&&(await m.getState().deleteGoal(this.goal.id,!1),this.close())}async destroy(){this.goal&&confirm(`permanently delete "${this.goal.title}"? this cannot be undone — key results, commits' goal link, and event history all go.`)&&(await m.getState().deleteGoal(this.goal.id,!0),this.close())}async unarchive(){this.goal&&(await m.getState().updateGoal(this.goal.id,{status:"active"}),this.close())}renderStats(){return this.stats?a`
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
    `:d}renderCompleted(){const t=this.keyResults.filter(s=>s.done),e=this.commitments.filter(s=>s.done),i=t.length+e.length;return i===0?d:a`
      <div class="gm-field mb-3">
        <button
          type="button"
          class="flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          @click=${()=>this.completedOpen=!this.completedOpen}
        >
          <span style="width:11px;height:11px;display:inline-flex;"
            >${X(this.completedOpen?Ds:Ps)}</span
          >
          Completed (${i})
        </button>
        ${this.completedOpen?a`<div class="mt-2">
              ${t.length?a`<div class="mb-3">
                    <label class="block text-xs text-muted mb-1">achieved KRs</label>
                    <ul class="text-sm">
                      ${t.map(s=>a`<li>✓ ${s.title}</li>`)}
                    </ul>
                  </div>`:d}
              ${e.length?a`<div>
                    <label class="block text-xs text-muted mb-1"
                      >shipped commitments</label
                    >
                    <ul class="text-sm">
                      ${e.map(s=>a`
                          <li class="flex justify-between gap-2">
                            <span>✓ ${s.title}</span>
                            <span class="text-xs text-muted">${s.week}</span>
                          </li>
                        `)}
                    </ul>
                  </div>`:d}
            </div>`:d}
      </div>
    `}async createNew(){const t=this.editTitle.trim();t&&(await m.getState().createGoal({title:t,targetDate:this.editTargetDate||null,color:this.editColor,symbol:this.editSymbol}),this.close())}renderColorField(){return a`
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
          ${_d.map(t=>a`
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
    `}renderSymbolField(){return a`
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
          ${Id.map(t=>a`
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
    `}renderTargetDateField(){return a`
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
    `}renderCreateForm(){return a`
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
    `}render(){const t=this.goalId!=null||this.creating,e=this.goal?.status==="killed";return a`
      <sc-dialog
        ?open=${t}
        style="--sc-dialog-width: 624px;"
        .label=${this.creating?"New goal":this.goal?.title??""}
        @sc-hide=${()=>this.close()}
      >
        ${this.creating?this.renderCreateForm():this.loading||!this.goal?a`<div class="text-sm text-muted">loading…</div>`:a`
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
                  ${mf.map(i=>a`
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
                ${e?a`<button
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
                      </button>`:a`<button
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
    `}};bt([v({type:Number})],pt.prototype,"goalId",2);bt([v({type:Boolean})],pt.prototype,"creating",2);bt([v({attribute:!1})],pt.prototype,"northStars",2);bt([h()],pt.prototype,"goal",2);bt([h()],pt.prototype,"keyResults",2);bt([h()],pt.prototype,"commitments",2);bt([h()],pt.prototype,"events",2);bt([h()],pt.prototype,"stats",2);bt([h()],pt.prototype,"loading",2);bt([h()],pt.prototype,"completedOpen",2);bt([h()],pt.prototype,"editTitle",2);bt([h()],pt.prototype,"editNorthStar",2);bt([h()],pt.prototype,"editTargetDate",2);bt([h()],pt.prototype,"editStatus",2);bt([h()],pt.prototype,"editColor",2);bt([h()],pt.prototype,"editSymbol",2);pt=bt([$("goal-modal")],pt);function cr({open:t,label:e,onToggle:i,controls:s,align:n="row"}){return a`<button
    type="button"
    class="fold-toggle mt-3 flex items-center gap-2 py-1 ${n==="row"?"pl-4":"pl-2"} pr-2 -mx-2 rounded text-xs text-muted hover:text-ink"
    aria-expanded=${t}
    aria-controls=${s??""}
    @click=${i}
  >${n==="row"?a`<span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;" aria-hidden="true">⠿</span>`:""}<sc-icon name=${t?"lucide-chevron-down":"lucide-chevron-right"} class="w-4 h-4"></sc-icon
    ><span>${e}</span></button>`}var ff=Object.defineProperty,gf=Object.getOwnPropertyDescriptor,Re=(t,e,i,s)=>{for(var n=s>1?void 0:s?gf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&ff(e,i,n),n};const cl="slmai.cockpit.goalsSectionCollapsed",go="slmai.cockpit.goalsSection.title",bo="Goals";let pe=class extends C{constructor(){super(...arguments),this.tabbed=!1,this.sectionCollapsed=!1,this.editingTitle=!1,this.titleValue=bo,this.creatingGoal=!1,this.activeModalId=null,this.highlightGoalIds=new Set,this.highlightKrIds=new Set,this.flashGoals=new Sn(this,"goal"),this.flashKrs=new Sn(this,"kr"),this.onOpsEvent=t=>{const e=t.detail;e&&(e.action==="refresh"||e.action==="load-week")&&(this.flashGoals.take(e),this.flashKrs.take(e),e.action==="refresh"&&e.added?.kind==="goal"?this.highlightGoalIds=new Set(this.highlightGoalIds).add(e.added.id):e.action==="refresh"&&e.added?.kind==="kr"&&(this.highlightKrIds=new Set(this.highlightKrIds).add(e.added.id)),m.getState().loadGoals().catch(()=>{}))},this.onGoalTouched=t=>{const e=t.detail?.id;if(e==null||!this.highlightGoalIds.has(e))return;const i=new Set(this.highlightGoalIds);i.delete(e),this.highlightGoalIds=i},this.onKrTouched=t=>{const e=t.detail?.id;if(e==null||!this.highlightKrIds.has(e))return;const i=new Set(this.highlightKrIds);i.delete(e),this.highlightKrIds=i},this.toggleSection=()=>{const t=this.sectionCollapsed;if(this.sectionCollapsed=!this.sectionCollapsed,localStorage.setItem(cl,this.sectionCollapsed?"1":"0"),t&&!this.sectionCollapsed)try{localStorage.setItem("slmai.cockpit.collapsedGoals","[]"),window.dispatchEvent(new StorageEvent("storage",{key:"slmai.cockpit.collapsedGoals"}))}catch{}}}connectedCallback(){super.connectedCallback(),this.sectionCollapsed=localStorage.getItem(cl)==="1",this.titleValue=localStorage.getItem(go)??bo,fetch("/api/settings").then(t=>t.json()).then(t=>{const e=t["ui.section.goals.title"];e&&(this.titleValue=e,localStorage.setItem(go,e))}).catch(()=>{}),this.unsubGoals=H(this,m,t=>t.goals),this.unsubArchived=H(this,m,t=>`${t.goalsArchivedCount}:${t.includeArchivedGoals}`),this.unsubStars=H(this,m,t=>t.northStars),m.getState().loadGoals().catch(()=>{}),m.getState().loadNorthStars().catch(()=>{}),document.addEventListener("ops-event",this.onOpsEvent)}disconnectedCallback(){super.disconnectedCallback(),this.unsubGoals?.(),this.unsubArchived?.(),this.unsubStars?.(),document.removeEventListener("ops-event",this.onOpsEvent)}async toggleArchived(){const t=m.getState();await t.toggleArchivedGoals(!t.includeArchivedGoals)}openCreate(){this.creatingGoal=!0}startEditTitle(t){t.stopPropagation(),this.editingTitle=!0}commitTitleEdit(t){const e=t.trim()||bo;this.editingTitle=!1,this.titleValue=e,localStorage.setItem(go,e),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.goals.title":e})})}onTitleKey(t){t.key==="Enter"?(t.preventDefault(),this.commitTitleEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}renderGoalList(t,e){const i=m.getState().northStars;return a`
      <ul
        id=${e} class="goal-list flex flex-col"
        @goal-touched=${this.onGoalTouched}
        @kr-touched=${this.onKrTouched}
      >
        ${t.map(s=>a`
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
    `}render(){const t=m.getState(),e=t.goals,i=t.northStars,s=t.goalsArchivedCount,n=t.includeArchivedGoals,o=this.tabbed||!this.sectionCollapsed;return a`
      <section class="goals-section flex flex-col gap-1 ${this.tabbed?"":"pb-16"}">
        ${this.tabbed?d:a`<header
              class="goals-header flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleSection}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${X(this.sectionCollapsed?Ps:Ds)}</span
              >
              ${this.editingTitle?a`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${r=>r.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${r=>this.commitTitleEdit(r.target.value)}
                  />`:a`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
            </header>`}

        ${o?a`
              ${this.renderGoalList(e.filter(r=>!r.archived),"active-goals")}
              ${s>0?cr({open:n,label:`${s} archived`,controls:"archived-goals",align:"goal",onToggle:()=>void this.toggleArchived()}):d}
              ${n?this.renderGoalList(e.filter(r=>r.archived),"archived-goals"):d}
            `:d}

        <goal-modal
          .goalId=${this.activeModalId}
          .creating=${this.creatingGoal}
          .northStars=${i}
          @close=${()=>{this.activeModalId=null,this.creatingGoal=!1}}
        ></goal-modal>
      </section>
    `}};Re([v({type:Boolean})],pe.prototype,"tabbed",2);Re([h()],pe.prototype,"sectionCollapsed",2);Re([h()],pe.prototype,"editingTitle",2);Re([h()],pe.prototype,"titleValue",2);Re([h()],pe.prototype,"creatingGoal",2);Re([h()],pe.prototype,"activeModalId",2);Re([h()],pe.prototype,"highlightGoalIds",2);Re([h()],pe.prototype,"highlightKrIds",2);pe=Re([$("goals-section")],pe);var bf=Object.defineProperty,vf=Object.getOwnPropertyDescriptor,Ld=(t,e,i,s)=>{for(var n=s>1?void 0:s?vf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&bf(e,i,n),n};const dl=[{text:"Indeed, with hardship comes ease.",source:"Quran 94:6"},{text:"So verily, with every hardship there is ease.",source:"Quran 94:5"},{text:"Did We not expand for you your breast?",source:"Quran 94:1"},{text:"So when you have finished, then stand up for worship.",source:"Quran 94:7"},{text:"And to your Lord direct your longing.",source:"Quran 94:8"},{text:"And that there is nothing for man except what he strives for.",source:"Quran 53:39"},{text:"And that his effort is going to be seen.",source:"Quran 53:40"},{text:"Indeed, Allah will not change the condition of a people until they change what is in themselves.",source:"Quran 13:11"},{text:"Verily, in the remembrance of Allah do hearts find rest.",source:"Quran 13:28"},{text:"So remember Me; I will remember you, and be grateful to Me.",source:"Quran 2:152"},{text:"Seek help through patience and prayer. Indeed, Allah is with the patient.",source:"Quran 2:153"},{text:"And seek help through patience and prayer.",source:"Quran 2:45"},{text:"And when My servants ask you concerning Me — indeed I am near.",source:"Quran 2:186"},{text:"Our Lord, give us good in this world and good in the Hereafter.",source:"Quran 2:201"},{text:"Perhaps you hate a thing and it is good for you.",source:"Quran 2:216"},{text:"Our Lord, pour upon us patience and plant firmly our feet.",source:"Quran 2:250"},{text:"Allah does not burden a soul beyond what it can bear.",source:"Quran 2:286"},{text:"So race to all that is good.",source:"Quran 2:148"},{text:"And speak to people good words.",source:"Quran 2:83"},{text:"And give good tidings to the patient.",source:"Quran 2:155"},{text:"Whatever good you put forward for yourselves, you will find it with Allah.",source:"Quran 2:110"},{text:"A kind word and forgiveness are better than charity followed by injury.",source:"Quran 2:263"},{text:"Indeed, Allah loves those who are constantly repentant and those who purify themselves.",source:"Quran 2:222"},{text:"And do good; indeed, Allah loves the doers of good.",source:"Quran 2:195"},{text:"And whoever relies upon Allah — then He is sufficient for him.",source:"Quran 65:3"},{text:"And whoever fears Allah — He will make for him a way out.",source:"Quran 65:2"},{text:"My Lord, increase me in knowledge.",source:"Quran 20:114"},{text:"My Lord, expand for me my breast and ease for me my task.",source:"Quran 20:25"},{text:"Establish prayer for My remembrance.",source:"Quran 20:14"},{text:"Call upon Me; I will respond to you.",source:"Quran 40:60"},{text:"Do not despair of the mercy of Allah; indeed, Allah forgives all sins.",source:"Quran 39:53"},{text:"Are those who know equal to those who do not know?",source:"Quran 39:9"},{text:"The patient will be given their reward without measure.",source:"Quran 39:10"},{text:"Whoever does righteousness, We will surely cause them to live a good life.",source:"Quran 16:97"},{text:"Indeed, Allah orders justice and good conduct.",source:"Quran 16:90"},{text:"Indeed, Allah is with those who fear Him and those who do good.",source:"Quran 16:128"},{text:"And He found you lost and guided you.",source:"Quran 93:7"},{text:"And your Lord is going to give you, and you will be satisfied.",source:"Quran 93:5"},{text:"Indeed, my Lord is near and responsive.",source:"Quran 11:61"},{text:"And be patient, for Allah does not let the reward of those who do good be lost.",source:"Quran 11:115"},{text:"My success is not but through Allah; upon Him I rely.",source:"Quran 11:88"},{text:"Indeed, my Lord is Guardian over all things.",source:"Quran 11:57"},{text:"Perhaps you dislike a thing and Allah places much good in it.",source:"Quran 4:19"},{text:"When you are greeted with a greeting, greet in return with one better.",source:"Quran 4:86"},{text:"Worship Allah and be good to parents.",source:"Quran 4:36"},{text:"And put your trust in Allah; sufficient is Allah as a Disposer of affairs.",source:"Quran 33:3"},{text:"O you who believe, remember Allah with much remembrance.",source:"Quran 33:41"},{text:"The men and women who remember Allah often — Allah has prepared for them forgiveness and a great reward.",source:"Quran 33:35"},{text:"Fear Allah and speak words of appropriate justice.",source:"Quran 33:70"},{text:"So which of the favors of your Lord would you deny?",source:"Quran 55:13"},{text:"Is the reward for good anything but good?",source:"Quran 55:60"},{text:"If you are grateful, I will surely increase you.",source:"Quran 14:7"},{text:"And upon Allah let the believers rely.",source:"Quran 14:11"},{text:"My mercy encompasses all things.",source:"Quran 7:156"},{text:"Indeed, the mercy of Allah is near to the doers of good.",source:"Quran 7:56"},{text:"Allah will raise those who believe and those given knowledge by degrees.",source:"Quran 58:11"},{text:"Read in the name of your Lord who created.",source:"Quran 96:1"},{text:"Who taught by the pen — taught man that which he knew not.",source:"Quran 96:4"},{text:"By time, indeed mankind is in loss.",source:"Quran 103:1"},{text:"Except those who believe, do righteous deeds, and advise each other to truth and patience.",source:"Quran 103:3"},{text:"So whoever does an atom's weight of good will see it.",source:"Quran 99:7"},{text:"Repel evil by that which is better, and your enemy will become a devoted friend.",source:"Quran 41:34"},{text:"And none is granted it except one of great fortune.",source:"Quran 41:35"},{text:"Indeed, good deeds do away with misdeeds.",source:"Quran 11:114"},{text:"And do good, as Allah has done good to you.",source:"Quran 28:77"},{text:"Sufficient for us is Allah, and He is the best Disposer of affairs.",source:"Quran 3:173"},{text:"And when you have decided, then rely upon Allah.",source:"Quran 3:159"},{text:"Do not weaken and do not grieve, for you will be superior if you are believers.",source:"Quran 3:139"},{text:"And hold firmly to the rope of Allah all together, and do not become divided.",source:"Quran 3:103"},{text:"Those who restrain anger and pardon people — Allah loves the doers of good.",source:"Quran 3:134"},{text:"Be patient, endure, remain stationed, and fear Allah.",source:"Quran 3:200"},{text:"Every soul will taste death.",source:"Quran 3:185"},{text:"Indeed, Allah does not allow the reward of the believers to be lost.",source:"Quran 3:171"},{text:"And those who strive for Us — We will surely guide them to Our ways.",source:"Quran 29:69"},{text:"And whoever strives only strives for himself.",source:"Quran 29:6"},{text:"Indeed, prayer restrains from immorality and wrongdoing.",source:"Quran 29:45"},{text:"Whoever is grateful is grateful for the benefit of himself.",source:"Quran 31:12"},{text:"And be patient over what befalls you.",source:"Quran 31:17"},{text:"And be moderate in your pace and lower your voice.",source:"Quran 31:19"},{text:"Be grateful to Me and to your parents.",source:"Quran 31:14"},{text:"Indeed, my prayer, my rites, my living and my dying are for Allah, Lord of the worlds.",source:"Quran 6:162"},{text:"Whoever brings a good deed will have ten times the like of it.",source:"Quran 6:160"},{text:"They were commanded only to worship Allah, sincere to Him in faith.",source:"Quran 98:5"},{text:"Indeed, the most noble of you before Allah is the most righteous.",source:"Quran 49:13"},{text:"Avoid much suspicion; indeed, some suspicion is sin.",source:"Quran 49:12"},{text:"Do not ridicule others; perhaps they are better than you.",source:"Quran 49:11"},{text:"And cooperate in righteousness and piety.",source:"Quran 5:2"},{text:"And be patient; indeed, Allah is with the patient.",source:"Quran 8:46"},{text:"So be patient with beautiful patience.",source:"Quran 70:5"},{text:"And remember the name of your Lord and devote yourself to Him wholly.",source:"Quran 73:8"},{text:"And He is with you wherever you are.",source:"Quran 57:4"},{text:"So flee to Allah.",source:"Quran 51:50"},{text:"And in the heaven is your provision, and whatever you are promised.",source:"Quran 51:22"},{text:"Whoever purifies himself does so for the benefit of his own soul.",source:"Quran 35:18"},{text:"Indeed, this Qur'an guides to that which is most upright.",source:"Quran 17:9"},{text:"And do not walk upon the earth arrogantly.",source:"Quran 17:37"},{text:"Your Lord has decreed that you worship none but Him, and be good to parents.",source:"Quran 17:23"},{text:"And lower to them the wing of humility out of mercy.",source:"Quran 17:24"},{text:"The servants of the Most Merciful are those who walk upon the earth humbly.",source:"Quran 25:63"},{text:"And when they pass by idle talk, they pass by with dignity.",source:"Quran 25:72"},{text:"My Lord, forgive and have mercy, for You are the best of the merciful.",source:"Quran 23:118"},{text:"And worship your Lord until there comes to you certainty.",source:"Quran 15:99"},{text:"And lower your wing to the believers.",source:"Quran 15:88"},{text:"And say: Work, for Allah will see your work.",source:"Quran 9:105"},{text:"So fear Allah as much as you are able.",source:"Quran 64:16"},{text:"Whoever is patient and forgives — that is of the matters requiring determination.",source:"Quran 42:43"},{text:"And do not despair of relief from Allah.",source:"Quran 12:87"},{text:"Let them pardon and overlook. Would you not love that Allah should forgive you?",source:"Quran 24:22"},{text:"If you support Allah, He will support you and plant your feet firmly.",source:"Quran 47:7"},{text:"Why do you say that which you do not do?",source:"Quran 61:2"},{text:"Great is hatred in the sight of Allah that you say what you do not do.",source:"Quran 61:3"},{text:"Actions are but by intentions, and each person will have only what he intended.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The most beloved deeds to Allah are the most consistent, even if small.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Take benefit of five before five: your health before sickness, your free time before busyness, your youth before old age, your wealth before poverty, and your life before death.",source:"Muhammad ﷺ (Al-Hakim)"},{text:"Whoever treads a path seeking knowledge, Allah makes easy for him a path to Paradise.",source:"Muhammad ﷺ (Muslim)"},{text:"The strong believer is better and more beloved to Allah than the weak believer, though in both there is good.",source:"Muhammad ﷺ (Muslim)"},{text:"Strive for what benefits you, seek help from Allah, and do not feel helpless.",source:"Muhammad ﷺ (Muslim)"},{text:"None of you truly believes until he loves for his brother what he loves for himself.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of people are those most beneficial to people.",source:"Muhammad ﷺ (Al-Tabarani)"},{text:"Allah loves that when one of you does a task, he does it with excellence.",source:"Muhammad ﷺ (Al-Bayhaqi)"},{text:"Whoever believes in Allah and the Last Day, let him speak good or remain silent.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever believes in Allah and the Last Day, let him honor his neighbor.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever believes in Allah and the Last Day, let him honor his guest.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The Muslim is the one from whose tongue and hand people are safe.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Richness is not in many possessions; richness is the richness of the soul.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Be in this world as though you were a stranger or a traveler.",source:"Muhammad ﷺ (Bukhari)"},{text:"Whoever does not thank people has not thanked Allah.",source:"Muhammad ﷺ (Abu Dawud & Tirmidhi)"},{text:"The believer is not stung from the same hole twice.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Make things easy and do not make them difficult; give glad tidings and do not repel.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of you are those with the best character.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"A good word is charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Do not belittle any good deed, even meeting your brother with a cheerful face.",source:"Muhammad ﷺ (Muslim)"},{text:"Fear Allah wherever you are, follow a bad deed with a good one to erase it, and treat people with good character.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever relieves a believer's hardship in this world, Allah will relieve his hardship on the Day of Resurrection.",source:"Muhammad ﷺ (Muslim)"},{text:"Allah does not look at your appearance or wealth, but at your hearts and your deeds.",source:"Muhammad ﷺ (Muslim)"},{text:"The best of you is the one who is best to his family.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Truthfulness leads to righteousness, and righteousness leads to Paradise.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever guides another to good will have a reward like the one who does it.",source:"Muhammad ﷺ (Muslim)"},{text:"The upper hand is better than the lower hand.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"No one eats better food than that which he eats from the work of his own hands.",source:"Muhammad ﷺ (Bukhari)"},{text:"Seeking knowledge is an obligation upon every Muslim.",source:"Muhammad ﷺ (Ibn Majah)"},{text:"Whoever does not show mercy to people, Allah will not show mercy to him.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"How wonderful is the affair of the believer — all of his affairs are good for him.",source:"Muhammad ﷺ (Muslim)"},{text:"Tie your camel, then put your trust in Allah.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The most complete of believers in faith are those best in character.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Give the worker his wages before his sweat dries.",source:"Muhammad ﷺ (Ibn Majah)"},{text:"Whoever wakes secure in his home, healthy in body, with food for the day, has been given the whole world.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The best charity is that given when you are healthy and hopeful of wealth.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Cleanliness is half of faith.",source:"Muhammad ﷺ (Muslim)"},{text:"Purity is half of faith, and praise of Allah fills the scale.",source:"Muhammad ﷺ (Muslim)"},{text:"Modesty brings nothing but good.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Modesty is part of faith.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Verily Allah is beautiful and loves beauty.",source:"Muhammad ﷺ (Muslim)"},{text:"Patience is at the first strike.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"There are two blessings which many people lose: health and free time.",source:"Muhammad ﷺ (Bukhari)"},{text:"The strong man is not the good wrestler; the strong man is the one who controls himself when angry.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Kindness is not found in anything except that it beautifies it.",source:"Muhammad ﷺ (Muslim)"},{text:"He is not one of us who does not show mercy to our young and respect to our elders.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever is deprived of gentleness is deprived of all good.",source:"Muhammad ﷺ (Muslim)"},{text:"Part of the excellence of a person's Islam is his leaving what does not concern him.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"A believer to another believer is like a building whose parts support one another.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of you are those who learn the Qur'an and teach it.",source:"Muhammad ﷺ (Bukhari)"},{text:"There is no envy except in two: a man given wealth who spends it rightly, and a man given wisdom who acts by it and teaches it.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Beware of suspicion, for suspicion is the falsest of speech.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"A person is upon the religion of his close friend, so let each of you consider whom he befriends.",source:"Muhammad ﷺ (Abu Dawud & Tirmidhi)"},{text:"The example of a good companion and a bad one is like the seller of musk and the blacksmith's bellows.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Charity does not decrease wealth.",source:"Muhammad ﷺ (Muslim)"},{text:"Whoever conceals the faults of another, Allah will conceal his faults in this world and the next.",source:"Muhammad ﷺ (Muslim)"},{text:"The supplication of a Muslim for his brother in his absence is answered.",source:"Muhammad ﷺ (Muslim)"},{text:"The two feet of a servant will not move on the Day of Judgment until he is asked about his life and how he spent it, and his knowledge and what he did with it.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever seeks the pleasure of Allah though it displeases the people, Allah will suffice him.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"This world is enjoyment, and the best enjoyment of this world is a righteous spouse.",source:"Muhammad ﷺ (Muslim)"},{text:"Deeds are judged by their endings.",source:"Muhammad ﷺ (Bukhari)"},{text:"Whoever calls others to guidance will have a reward like the rewards of those who follow him.",source:"Muhammad ﷺ (Muslim)"},{text:"Whoever among you sees an evil, let him change it with his hand; if he cannot, then with his tongue; if he cannot, then with his heart.",source:"Muhammad ﷺ (Muslim)"},{text:"A man's spending on his family is a charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever suppresses his anger while able to enact it, Allah will fill his heart with security and faith.",source:"Muhammad ﷺ (Abu Dawud)"},{text:"The believer who mixes with people and bears their harm has greater reward than one who does not.",source:"Muhammad ﷺ (Tirmidhi & Ibn Majah)"},{text:"The best of people are those who live long and do good deeds.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The best of you are the best in paying off debts.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever loves to meet Allah, Allah loves to meet him.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Every act of kindness is charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Do not be people without minds of your own; if others do good, do good — and if they do wrong, do not be unjust.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The believer is a mirror to his brother.",source:"Muhammad ﷺ (Abu Dawud)"},{text:"Righteousness is good character.",source:"Muhammad ﷺ (Muslim)"},{text:"The believer is not one who eats his fill while his neighbor goes hungry.",source:"Muhammad ﷺ (Al-Bayhaqi)"},{text:"Take account of yourselves before you are taken to account, and weigh your deeds before they are weighed.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"May Allah have mercy on the one who shows me my faults.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Acquire knowledge before you become leaders.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"I have never regretted my silence; as for my speech, I have often regretted it.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Whoever does not know evil is more likely to fall into it.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Sit with those who repent often, for they have the tenderest hearts.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"I hate to see a man idle — working neither for this world nor the next.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"The worth of a person is measured by what he does well.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Knowledge guards you, while you guard wealth.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"People are of two kinds: your brothers in faith, or your equals in humanity.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Do not be a slave to another when Allah has created you free.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"The tongue of the wise is behind his heart, and the heart of the fool is behind his tongue.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Today is action without reckoning, and tomorrow is reckoning without action.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Anxiety over guaranteed provision, and neglect of required duty, are signs of a weak heart.",source:"Uthman ibn Affan رضي الله عنه"},{text:"Concern for this world is darkness in the heart; concern for the Hereafter is light in the heart.",source:"Uthman ibn Affan رضي الله عنه"},{text:"Knowledge without action is a tree without fruit.",source:"Abu Bakr as-Siddiq رضي الله عنه"}];let wa=class extends C{constructor(){super(...arguments),this.loaded=!1}connectedCallback(){super.connectedCallback(),this.unsubGoals=H(this,m,t=>t.goals),this.unsubCommits=H(this,m,t=>t.commitments),Promise.allSettled([m.getState().loadGoals(),m.getState().loadCommitments()]).then(()=>{this.loaded=!0})}disconnectedCallback(){super.disconnectedCallback(),this.unsubGoals?.(),this.unsubCommits?.()}todaysReminder(){const t=Math.floor(Date.now()/864e5);return dl[t%dl.length]}renderSource(t){const e=t.split("ﷺ");return e.length===1?t:e.flatMap((i,s)=>s===0?[i]:[a`<span class="inline-block text-[1.35em] leading-none align-[-0.15em]">\ufdfa</span>`,i])}render(){const t=m.getState(),e=t.goals.filter(n=>!n.archived),i=t.commitments;if(this.loaded&&e.length===0&&i.length===0)return d;const s=this.todaysReminder();return a`<section class="goals-metrics">
      <h1 class="sr-only">Goals</h1>
      <p class="goals-quote">
        <span class="goals-quote-text">${s.text}</span>
        <span class="goals-quote-source">${this.renderSource(s.source)}</span>
      </p>
    </section>`}};Ld([h()],wa.prototype,"loaded",2);wa=Ld([$("goals-metrics")],wa);var yf=Object.defineProperty,xf=Object.getOwnPropertyDescriptor,As=(t,e,i,s)=>{for(var n=s>1?void 0:s?xf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&yf(e,i,n),n};const Rd=["January","February","March","April","May","June","July","August","September","October","November","December"],Nd=["M","T","W","T","F","S","S"];function wf(t){const e=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())),i=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-i);const s=new Date(Date.UTC(e.getUTCFullYear(),0,1)),n=Math.ceil(((e.getTime()-s.getTime())/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function $f(t){const e=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())),i=e.getUTCDay()||7;return e.setUTCDate(e.getUTCDate()-(i-1)),e}function $a(t){const e=/^(\d{4})-W(\d{2})$/.exec(t);if(!e||!e[1]||!e[2])return null;const i=Number(e[1]),s=Number(e[2]),n=new Date(Date.UTC(i,0,4)),o=n.getUTCDay()||7,r=new Date(n.getTime()-(o-1)*864e5);return new Date(r.getTime()+(s-1)*7*864e5)}function Fd(t,e){const i=new Date(Date.UTC(t,e,1)),s=$f(i),n=[];for(let o=0;o<6;o++){const r=[];for(let c=0;c<7;c++)r.push(new Date(s.getTime()+(o*7+c)*864e5));const l=r[0];n.push({week:wf(l),days:r})}return n}let qi=class extends C{constructor(){super(...arguments),this.selected=Nt(),this.open=!1,this.viewYear=new Date().getUTCFullYear(),this.viewMonth=new Date().getUTCMonth(),this.outsideHandler=t=>{this.open&&(this.contains(t.target)||this.close())},this.keyHandler=t=>{t.key==="Escape"&&this.open&&this.close()}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.outsideHandler),document.addEventListener("keydown",this.keyHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.outsideHandler),document.removeEventListener("keydown",this.keyHandler)}willUpdate(t){if(t.has("open")&&this.open||t.has("selected")&&this.open){const e=$a(this.selected);if(e){const i=new Date(e.getTime()+2592e5);this.viewYear=i.getUTCFullYear(),this.viewMonth=i.getUTCMonth()}}}close(){this.open=!1,this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}select(t){this.selected=t,this.dispatchEvent(new CustomEvent("select",{detail:{week:t},bubbles:!0,composed:!0})),this.close()}shiftMonth(t){const e=new Date(Date.UTC(this.viewYear,this.viewMonth+t,1));this.viewYear=e.getUTCFullYear(),this.viewMonth=e.getUTCMonth()}goToday(){this.select(Nt())}render(){if(!this.open)return d;const t=Fd(this.viewYear,this.viewMonth),e=new Date,i=`${e.getUTCFullYear()}-${e.getUTCMonth()}-${e.getUTCDate()}`;return a`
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
            <div class="px-1 font-medium">${Rd[this.viewMonth]} ${this.viewYear}</div>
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
          ${Nd.map(s=>a`<div class="text-center">${s}</div>`)}
        </div>

        <div class="mt-1">
          ${t.map(s=>{const n=s.week===this.selected;return a`
              <button
                class="grid grid-cols-[28px_repeat(7,1fr)] w-full items-center rounded text-[12px] py-0.5 ${n?"bg-[var(--accent-soft)] text-ink":"hover:bg-[var(--hover)] text-muted"}"
                @click=${()=>this.select(s.week)}
                aria-label=${`Select week ${s.week}`}
              >
                <div class="text-center text-[10px] ${n?"text-[var(--accent)] font-medium":"text-muted"}">
                  ${Number(s.week.slice(-2))}
                </div>
                ${s.days.map(o=>{const r=o.getUTCMonth()===this.viewMonth,c=`${o.getUTCFullYear()}-${o.getUTCMonth()}-${o.getUTCDate()}`===i;return a`
                    <div
                      class="h-7 grid place-items-center rounded-sm ${c?"font-semibold text-[var(--accent)]":""} ${r?n?"text-ink":"":"opacity-40"}"
                    >${o.getUTCDate()}</div>
                  `})}
              </button>
            `})}
        </div>
      </div>
    `}};As([v()],qi.prototype,"selected",2);As([v({type:Boolean})],qi.prototype,"open",2);As([h()],qi.prototype,"viewYear",2);As([h()],qi.prototype,"viewMonth",2);qi=As([$("week-picker")],qi);var kf=Object.defineProperty,Sf=Object.getOwnPropertyDescriptor,dr=(t,e,i,s)=>{for(var n=s>1?void 0:s?Sf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&kf(e,i,n),n};function Nt(){const t=new Date,e=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())),i=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-i);const s=new Date(Date.UTC(e.getUTCFullYear(),0,1)),n=Math.ceil(((e.getTime()-s.getTime())/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function us(t,e){const i=/^(\d{4})-W(\d{2})$/.exec(t);if(!i||!i[1]||!i[2])return t;const s=Number(i[1]),n=Number(i[2]),o=new Date(Date.UTC(s,0,4)),r=o.getUTCDay()||7,l=new Date(o.getTime()-(r-4)*864e5),c=new Date(l.getTime()+(n-1+e)*7*864e5);return Tf(c)}function Tf(t){const e=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())),i=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-i);const s=new Date(Date.UTC(e.getUTCFullYear(),0,1)),n=Math.ceil(((e.getTime()-s.getTime())/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function Cf(t){const e=/^(\d{4})-W(\d{2})$/.exec(t);if(!e||!e[1]||!e[2])return null;const i=Number(e[1]),s=Number(e[2]),n=new Date(Date.UTC(i,0,4)),o=n.getUTCDay()||7,r=new Date(n.getTime()-(o-1)*864e5),l=new Date(r.getTime()+(s-1)*7*864e5),c=new Date(l.getTime()+6*864e5);return{start:l,end:c}}const hl=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function ri(t){const e=Cf(t);if(!e)return t;const i=hl[e.start.getUTCMonth()],s=hl[e.end.getUTCMonth()],n=e.start.getUTCDate(),o=e.end.getUTCDate();return i===s?`${i} ${n}–${o}`:`${i} ${n} – ${s} ${o}`}let En=class extends C{constructor(){super(...arguments),this.jump=!1,this.pickerOpen=!1}connectedCallback(){super.connectedCallback(),this.unsub=H(this,m,t=>t.currentWeek)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.()}async goto(t){await m.getState().setWeek(t)}togglePicker(t){t.stopPropagation(),this.pickerOpen=!this.pickerOpen}onPickerSelect(t){this.pickerOpen=!1,t.detail?.week&&this.goto(t.detail.week)}onPickerClose(){this.pickerOpen=!1}render(){const t=m.getState().currentWeek??Nt(),e=Nt(),i=t!==e,s=`week-nav-date rounded px-2 whitespace-nowrap tabular-nums font-medium hover:bg-hover ${i?"text-muted hover:text-ink":"text-ink"}`,n="week-nav-arrow w-6 h-6 grid place-items-center rounded text-muted hover:text-ink hover:bg-hover";return a`
      <div class="week-nav-controls flex items-center gap-2 text-sm" role="group" aria-label="Week navigation">
        ${i&&!this.jump?a`<button type="button" class="week-nav-reset rounded px-2 text-xs font-medium text-accent hover:bg-hover whitespace-nowrap" @click=${()=>void this.goto(e)}>This week</button>`:d}
        <div class="week-nav-range relative flex items-center gap-0.5">
          <button type="button" class=${n} aria-label="Previous week" title="Previous week" @click=${()=>void this.goto(us(t,-1))}>
            <sc-icon name="lucide-chevron-left" class="w-4 h-4"></sc-icon>
          </button>
          ${this.jump?a`<button
                type="button"
                class="week-nav-date rounded px-2 whitespace-nowrap tabular-nums font-medium ${i?"text-muted hover:text-ink hover:bg-hover":"text-ink cursor-default"}"
                aria-label=${i?`${ri(t)}, back to this week`:`${ri(t)}, this week`}
                title=${i?"Back to this week":d}
                aria-disabled=${i?"false":"true"}
                @click=${()=>{i&&this.goto(e)}}
              >${ri(t)}</button>`:a`<button
                type="button"
                class=${s}
                aria-label=${`Pick a week, ${ri(t)} selected`}
                aria-haspopup="dialog"
                aria-expanded=${this.pickerOpen}
                @click=${this.togglePicker}
              >${ri(t)}</button>`}
          <button type="button" class=${n} aria-label="Next week" title="Next week" @click=${()=>void this.goto(us(t,1))}>
            <sc-icon name="lucide-chevron-right" class="w-4 h-4"></sc-icon>
          </button>
          ${this.jump?d:a`<week-picker
                .selected=${t}
                .open=${this.pickerOpen}
                @select=${this.onPickerSelect}
                @close=${this.onPickerClose}
              ></week-picker>`}
        </div>
      </div>
    `}};dr([v({type:Boolean})],En.prototype,"jump",2);dr([h()],En.prototype,"pickerOpen",2);En=dr([$("week-nav")],En);const Dn=/\[([^\]]+)\]\((https?:\/\/[^)]+)\)|\[([^\]]+)\]\[(https?:\/\/[^\]\s]+)\]|https?:\/\/[^\s]+|\*\*([^*]+)\*\*|~~([^~]+)~~|\*([^*\n]+)\*|_([^_\n]+)_|`([^`]+)`/g;function Bd(t){const e=[];let i=0,s,n=0;for(Dn.lastIndex=0;(s=Dn.exec(t))!==null;){s.index>i&&e.push(t.slice(i,s.index));const[,o,r,l,c,u,p,g,f,b]=s,y=o??l;if(y||s[0].startsWith("http")){const x=y?r??c:s[0];e.push(a`<a
          href=${x}
          data-link-index=${n++}
          target="_blank"
          rel="noopener noreferrer"
          class="underline opacity-70 hover:opacity-100"
          @click=${w=>w.stopPropagation()}
          >${y??x}</a
        >`)}else u?e.push(a`<strong class="font-semibold">${u}</strong>`):p?e.push(a`<s class="opacity-70">${p}</s>`):g||f?e.push(a`<em class="italic">${g??f}</em>`):b&&e.push(a`<code
          class="font-mono text-[0.85em] px-1 py-0.5 rounded"
          style="background:color-mix(in srgb, var(--color-muted) 15%, transparent);"
          >${b}</code
        >`);i=s.index+s[0].length}return i<t.length&&e.push(t.slice(i)),e}function jd(t){const e=[];let i;for(Dn.lastIndex=0;(i=Dn.exec(t))!==null;){const s=i[1]??i[3];s?e.push({start:i.index,end:i.index+i[0].length,label:s,url:i[2]??i[4]}):i[0].startsWith("http")&&e.push({start:i.index,end:i.index+i[0].length,label:"",url:i[0]})}return e}function Ef(t,e,i,s){const n=jd(t)[e];if(!n)return t;const o=i.replace(/[[\]]/g,"").trim(),r=s.trim().replace(/\(/g,"%28").replace(/\)/g,"%29"),l=r?o?`[${o}](${r})`:r:o;return t.slice(0,n.start)+l+t.slice(n.end)}function Pn(t){const e=t.target,i=e.selectionStart??0,s=e.selectionEnd??0;if(i===s)return;const n=(t.clipboardData?.getData("text/plain")??"").trim();if(!/^https?:\/\/\S+$/.test(n))return;const o=e.value.slice(i,s).replace(/[[\]]/g,"");if(!o.trim())return;t.preventDefault();const r=n.replace(/\(/g,"%28").replace(/\)/g,"%29");e.setRangeText(`[${o}](${r})`,i,s,"end"),e.dispatchEvent(new Event("input",{bubbles:!0}))}function Ud(t){const e=document.getSelection();return!!e&&!e.isCollapsed&&!!e.toString().trim()&&!!e.anchorNode&&t.contains(e.anchorNode)}let Hs;function qd(t,e,i){const s=t.target.closest("a[data-link-index]");if(!s)return!1;const n=Number(s.dataset.linkIndex),o=jd(e)[n];return o?(t.preventDefault(),t.stopPropagation(),Df({point:{x:t.clientX,y:t.clientY},font:getComputedStyle(s).fontFamily,label:o.label,url:o.url,onSave:(r,l)=>{const c=Ef(e,n,r,l);c!==e&&i(c)}}),!0):!1}function Df(t){Hs?.();const e=document.createElement("div");e.className="link-editor fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-3 shadow-lg",e.style.fontFamily=t.font,e.style.width="320px",e.setAttribute("role","dialog"),e.setAttribute("aria-label","Edit link"),document.body.appendChild(e);let i=!1;const s=()=>{i||(i=!0,document.removeEventListener("pointerdown",n,!0),window.removeEventListener("resize",s),ut(d,e),e.remove(),Hs===s&&(Hs=void 0))};Hs=s;const n=f=>{f.composedPath().includes(e)||s()},o=f=>e.querySelector(`input[name=${f}]`),r=()=>{const f=o("label").value,b=o("url").value;s(),t.onSave(f,b)},l=f=>{f.stopPropagation(),f.key==="Enter"?(f.preventDefault(),r()):f.key==="Escape"&&(f.preventDefault(),s())},c="w-full rounded-md border border-line bg-transparent px-2.5 py-1.5 text-sm text-ink outline-none focus:border-accent",u="mb-1 block text-[11px] font-medium uppercase tracking-wide text-muted";ut(a`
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
      <button type="button" class="rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-white hover:opacity-90" @click=${r}>Save</button>
    </div>
  `,e);const p=e.getBoundingClientRect();e.style.left=`${Math.max(8,Math.min(t.point.x,window.innerWidth-p.width-8))}px`,e.style.top=`${Math.max(8,Math.min(t.point.y,window.innerHeight-p.height-8))}px`,document.addEventListener("pointerdown",n,!0),window.addEventListener("resize",s);const g=o("label");g.focus({preventScroll:!0}),g.select()}var Pf=Object.defineProperty,Af=Object.getOwnPropertyDescriptor,Ne=(t,e,i,s)=>{for(var n=s>1?void 0:s?Af(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Pf(e,i,n),n};let me=class extends C{constructor(){super(...arguments),this.grouped=!1,this.index=0,this.highlight=!1,this.editing=!1,this.dragOverPos=null,this.onPendingDelete=()=>this.requestUpdate(),this.onRowTap=t=>{!ue()||this.editing||t.target.closest("button, textarea, a")||(this.clearHighlight(),yi({kind:"commit",id:this.commit.id}))},this.onContextMenu=t=>{if(ue()||this.editing)return;const e=this.commit.id;if(qd(t,this.commit.title,s=>void m.getState().updateCommitment(e,{title:s}))||t.target.closest("a, textarea"))return;t.preventDefault(),this.clearHighlight();const i=this.commit;Md({anchor:t.currentTarget,point:{x:t.clientX,y:t.clientY},label:i.title,onQuote:()=>ar(i.title,cn(this.linkedGoal?.title),`task:${i.id}`),onFix:()=>rr(i.id,i.title),extra:[{label:"Change goal or key result",run:()=>this.openPicker()},{label:"Set target",run:()=>void this.editTarget()},{label:i.recurring?"Stop repeating":"Repeat weekly",run:()=>void m.getState().updateCommitment(i.id,{recurring:!i.recurring})}]})},this.editingTarget=!1,this.onDragStart=t=>{t.dataTransfer&&(t.dataTransfer.setData("text/x-commit-id",String(this.commit.id)),t.dataTransfer.setData("text/plain",this.commit.title),t.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.dragOverPos=null},this.onDragOver=t=>{if(!t.dataTransfer?.types.includes("text/x-commit-id"))return;t.preventDefault(),t.dataTransfer.dropEffect="move";const e=t.currentTarget.getBoundingClientRect();this.dragOverPos=t.clientY<e.top+e.height/2?"before":"after"},this.onDragLeave=()=>{this.dragOverPos=null},this.onDrop=async t=>{const e=t.dataTransfer?.getData("text/x-commit-id"),i=e?Number(e):NaN,s=this.dragOverPos;if(this.dragOverPos=null,!Number.isFinite(i)||i===this.commit.id)return;t.preventDefault();const n=m.getState(),o=n.commitments.findIndex(p=>p.id===i);let r=s==="after"?this.index+1:this.index;o>=0&&o<r&&(r-=1);const l=n.commitments[o],c=this.linkedGoal?.id??null,u=this.grouped&&l&&(hs(l,n.goals)?.id??null)!==c;l&&(u||l.hidden!==this.commit.hidden)&&await n.updateCommitment(i,{...l.hidden!==this.commit.hidden?{hidden:this.commit.hidden===1}:{},...u?{goalId:c}:{}}),await n.reorderCommitment(i,r)}}connectedCallback(){super.connectedCallback(),this.unsub=H(this,m,t=>t.goals),this.unsubFocused=H(this,m,t=>t.focusedRowKey),window.addEventListener(vi,this.onPendingDelete)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.unsubFocused?.(),this.detachSwipe?.(),this.detachSwipe=void 0,window.removeEventListener(vi,this.onPendingDelete)}updated(t){if(t.has("editing")&&this.editing&&this.editInput&&(this.editInput.focus(),this.editInput.select(),this.editInput.dataset.quoteSkip="1",this.autoGrow(this.editInput)),this.style.display=ir(`commit:${this.commit.id}`)?"none":"",!this.detachSwipe){const e=this.querySelector("li.commit-li");e&&(this.detachSwipe=sr(e,{onRight:()=>{const i=this.commit;if(i.publisher_count!=null)return;const s=i.done===1;this.clearHighlight(),m.getState().updateCommitment(i.id,{done:!s}),Je(s?"Marked not done":"Completed",{onUndo:()=>void m.getState().updateCommitment(i.id,{done:s})})},onLeft:()=>va(this.commit)}))}}autoGrow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}get linkedGoal(){return hs(this.commit,m.getState().goals)}async toggleDone(t){t.stopPropagation(),this.clearHighlight(),await m.getState().updateCommitment(this.commit.id,{done:!this.commit.done})}async toggleRecurring(t){t.stopPropagation(),this.clearHighlight(),await m.getState().updateCommitment(this.commit.id,{recurring:!this.commit.recurring})}onDelete(t){t.stopPropagation(),va(this.commit)}onShow(t){t.stopPropagation(),m.getState().updateCommitment(this.commit.id,{hidden:!1})}goalButton(){const t=this.linkedGoal,e=t?.symbol?di[t.symbol]:void 0,i=t?.title??"Assign goal or key result";return a`<button type="button" class="commit-goal-inline" title=${i}
      aria-label=${t?`Change goal: ${i}`:i}
      style=${t?.color?`color:var(--nsc-${t.color})`:""}
      @click=${s=>{s.stopPropagation(),this.openPicker()}}>
      ${e?X(ci(e)):t?a`<span class="w-2.5 h-2.5 rounded-full bg-current"></span>`:a`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5"/><path d="M8 12h8M12 8v8"/>
          </svg>`}
    </button>`}openPicker(){const t=this.querySelector(".commit-goal-inline")??this;this.dispatchEvent(new CustomEvent("open-picker",{detail:{commitId:this.commit.id,anchor:t},bubbles:!0,composed:!0}))}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("commit-touched",{detail:{id:this.commit.id},bubbles:!0,composed:!0}))}startEdit(t){if(t.stopPropagation(),this.clearHighlight(),!Ud(this)){if(ue()){if(t.target.closest("a"))return;yi({kind:"commit",id:this.commit.id});return}this.editing=!0}}async commitEdit(t){if(!this.editing)return;const i=(this.editInput?.value??"").trim(),s=this.commit.title;this.editing=!1,t&&i&&i!==s&&await m.getState().updateCommitment(this.commit.id,{title:i})}onEditKey(t){t.key==="Enter"?(t.preventDefault(),this.commitEdit(!0)):t.key==="Escape"&&(t.preventDefault(),this.commitEdit(!1))}async editTarget(){this.editingTarget=!0,await this.updateComplete;const t=this.querySelector(".week-counter input");t?.focus(),t?.select()}counter(t){const e=pn(t),i=t.publisher_count??(t.done?e:t.weekly_count??0),s=t.publisher_count!=null,n=o=>m.getState().updateCommitment(t.id,{weeklyDelta:o});return a`<span class="week-counter" @click=${o=>o.stopPropagation()}>
      ${s?d:a`<button aria-label="Decrease count" ?disabled=${!i} @click=${()=>n(-1)}>−</button>`}
      ${this.editingTarget?a`<input aria-label="Task target" type="number" min="1" max="999" .value=${String(e)}
        @keydown=${o=>{const r=o.currentTarget;o.key==="Escape"&&(r.value=String(e)),(o.key==="Escape"||o.key==="Enter")&&(o.preventDefault(),r.blur())}}
        @blur=${o=>{this.editingTarget=!1;const r=o.currentTarget;r.value&&r.validity.valid&&r.valueAsNumber!==e&&m.getState().updateCommitment(t.id,{weeklyTarget:r.valueAsNumber})}} />`:a`<button title=${s?"From Publisher · Change target":"Change target"} aria-label=${`${i} of ${e}. Change target`}
          @click=${this.editTarget}>${i}/${e}</button>`}
      ${s?d:a`<button aria-label="Increase count" ?disabled=${!!t.done} @click=${()=>n(1)}>+</button>`}
    </span>`}render(){const t=this.commit,e=this.linkedGoal,i=e?.keyResults.find(c=>c.id===t.key_result_id),s=t.done===1,n=s?"shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-accent border-accent":"shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-transparent border-line hover:border-ink",o=`commit:${t.id}`,l=m.getState().focusedRowKey===o?"bg-hover":"";return a`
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
          ${s?a`<svg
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
        <div class="commit-body flex-1 min-w-0 flex items-center gap-2">
        ${this.editing?a`
              <textarea
                class="inline-edit flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none p-0 resize-none overflow-hidden leading-snug"
                rows="1"
                data-quote-from=${cn(e?.title)}
                @pointerdown=${c=>delete c.currentTarget.dataset.quoteSkip}
                @keydown=${c=>{delete c.currentTarget.dataset.quoteSkip,this.onEditKey(c)}}
                .value=${t.title}
                @input=${c=>this.autoGrow(c.target)}
                @paste=${Pn}
                @blur=${()=>this.commitEdit(!0)}
              ></textarea>
            `:a`
              <span
                class="commit-title min-w-0 text-sm cursor-text ${s?"line-through text-muted":t.hidden?"text-muted":this.highlight?"font-medium":"text-ink"}"
                style=${this.highlight&&!s?"color:var(--nsc-green);":""}
                data-quote-from=${cn(e?.title)}
                @click=${this.startEdit}
                title=${i?.title??d}
              >${Bd(t.title)}${this.goalButton()}</span>
            `}
        ${""}
        ${!s&&!t.recurring&&(t.carried??0)>=2?a`<span class="commit-pulled ${(t.carried??0)>=3?"is-stuck":""}"
              title=${`Pulled forward ${t.carried} weeks without being done. Do it, park it in Backlog, or delete it.`}
              >Pulled ${t.carried}×</span>`:d}
        ${t.owner==="agent"?a`<span
              class="shrink-0 self-center text-[11px] text-muted px-1.5 py-0.5 rounded-full leading-none"
              style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
              title="An agent owns this task and may pick it up"
              >agent</span
            >`:d}
        ${t.recurring?a`<button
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
        ${this.editingTarget||pn(t)>1?this.counter(t):d}
        ${t.hidden?a`<button
          class="commit-show ml-auto w-5 h-5 grid place-items-center text-muted hover:text-ink opacity-0 group-hover/row:opacity-100 focus:opacity-100 transition-opacity"
          aria-label=${`Show task: ${t.title}`}
          title="Show in the week again"
          @click=${this.onShow}
        ><span style="width:14px;height:14px;display:inline-flex;">${X(ci(di.eye))}</span></button>`:d}
        <button
          class="commit-del ${t.hidden?"":"ml-auto"} w-5 h-5 grid place-items-center text-muted hover:text-ink opacity-0 group-hover/row:opacity-100 transition-opacity"
          aria-label=${t.hidden?"Delete for good":"Hide"}
          title=${t.hidden?"Delete for good":"Hide (Undo for a few seconds)"}
          @click=${this.onDelete}
        >×</button>
        </div>
      </li>
    `}};Ne([v({attribute:!1})],me.prototype,"commit",2);Ne([v({type:Boolean})],me.prototype,"grouped",2);Ne([v({attribute:!1})],me.prototype,"index",2);Ne([v({type:Boolean})],me.prototype,"highlight",2);Ne([h()],me.prototype,"editing",2);Ne([h()],me.prototype,"dragOverPos",2);Ne([V("textarea.inline-edit")],me.prototype,"editInput",2);Ne([h()],me.prototype,"editingTarget",2);me=Ne([$("commit-row")],me);var Mf=Object.defineProperty,_f=Object.getOwnPropertyDescriptor,Ei=(t,e,i,s)=>{for(var n=s>1?void 0:s?_f(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Mf(e,i,n),n};const If=448,_i=8;function zs(t,e,i=""){const s=di[t];return s?a`<span
    class="inline-flex items-center justify-center shrink-0 ${i}"
    style="width:${e}px;height:${e}px"
    >${X(ci(s))}</span
  >`:d}let Ye=class extends C{constructor(){super(...arguments),this.anchor=null,this.currentGoalId=null,this.currentKeyResultId=null,this.query="",this.expanded=null,this.outsideClickHandler=t=>{const e=t.target;e&&(this.contains(e)||this.anchor&&this.anchor.contains(e)||this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})))}}connectedCallback(){super.connectedCallback(),this.unsub=H(this,m,t=>t.goals),requestAnimationFrame(()=>{document.addEventListener("click",this.outsideClickHandler),this.searchEl?.focus()})}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),document.removeEventListener("click",this.outsideClickHandler)}updated(){this.positionToAnchor()}positionToAnchor(){if(!this.anchor)return;const t=this.anchor.getBoundingClientRect(),e=window.innerWidth,i=this.firstElementChild?.getBoundingClientRect().width||If;this.style.position="fixed",this.style.zIndex="1000";const s=e-t.right,n=Math.max(_i,e-i-_i);this.style.right=`${Math.min(Math.max(s,_i),n)}px`;const o=this.getBoundingClientRect().height||320,r=window.innerHeight-t.bottom,l=t.top;r>=o+_i||r>=l?(this.style.top=`${t.bottom+6}px`,this.style.bottom="",this.style.maxHeight=`${Math.max(160,r-_i)}px`):(this.style.top="",this.style.bottom=`${window.innerHeight-t.top+6}px`,this.style.maxHeight=`${Math.max(160,l-_i)}px`),this.style.display="flex",this.style.flexDirection="column"}activeGoals(){return m.getState().goals.filter(t=>t.status==="active")}expandedSet(t){if(this.expanded)return this.expanded;const e=new Set,i=this.currentKeyResultId!=null?t.find(s=>(s.keyResults??[]).some(n=>n.id===this.currentKeyResultId)):t.find(s=>s.id===this.currentGoalId);return i&&e.add(i.id),this.expanded=e,e}toggleGoal(t,e){e.stopPropagation();const i=new Set(this.expandedSet(this.activeGoals()));i.has(t)?i.delete(t):i.add(t),this.expanded=i}buildItems(){const t=this.query.trim().toLowerCase(),e=this.activeGoals(),i=this.expandedSet(e),s=[];t||s.push({kind:"none",label:"None",current:this.currentGoalId==null&&this.currentKeyResultId==null});for(const n of e){const o=n.keyResults??[],r=n.title.toLowerCase();if(!(!t||r.includes(t)||o.some(u=>u.title.toLowerCase().includes(t))))continue;const c=t?!0:i.has(n.id);if(s.push({kind:"goal",id:n.id,label:n.title,northStar:n.north_star,current:this.currentGoalId===n.id&&this.currentKeyResultId==null,krCount:o.length,expanded:c}),!!c)for(const u of o)t&&!r.includes(t)&&!u.title.toLowerCase().includes(t)||s.push({kind:"kr",id:u.id,parent:n.id,label:u.title,northStar:n.north_star,current:this.currentKeyResultId===u.id})}return s}pick(t){let e;t.kind==="none"?e={goalId:null,keyResultId:null}:t.kind==="goal"?e={goalId:t.id,keyResultId:null}:e={goalId:null,keyResultId:t.id},this.dispatchEvent(new CustomEvent("pick",{detail:e,bubbles:!0,composed:!0}))}onSearchKey(t){if(t.key==="Escape"){if(t.preventDefault(),this.query){this.query="";return}this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}));return}if(t.key==="Enter"&&this.query.trim()){const e=this.buildItems(),i=e.find(s=>s.kind==="kr")??e.find(s=>s.kind==="goal");i&&(t.preventDefault(),this.pick(i))}}renderNsMarker(t,e){if(!t)return d;const i=m.getState().northStars.find(u=>u.slug===t),s=i?.symbol??null,n=i?.color??null,o=e==="goal"?15:13,r=e==="goal"?1:.8,l=s?di[s]:void 0,c=n?`color:var(--nsc-${n});opacity:${r}`:`opacity:${r}`;return s&&l?a`<span
        class="inline-flex items-center justify-center shrink-0"
        style="width:${o}px;height:${o}px;${c}"
        >${X(ci(l))}</span
      >`:a`<span
      class="inline-block rounded-full shrink-0"
      style="width:8px;height:8px;background:${n?`var(--nsc-${n})`:"var(--muted)"};opacity:${r}"
    ></span>`}renderCheck(t){return t?zs("check",14,"text-accent ml-auto"):d}renderRow(t){const e="flex items-center gap-2 min-h-8 px-2 py-1.5 rounded-md cursor-pointer text-sm select-none transition-colors",i=t.current?"bg-accent-soft":"hover:bg-hover";if(t.kind==="none")return a`
        <li
          class="${e} ${i} text-muted"
          role="option"
          aria-selected=${t.current?"true":"false"}
          @click=${()=>this.pick(t)}
        >
          <span class="w-5 shrink-0"></span>
          <span
            class="inline-block w-3 h-3 rounded-full border border-dashed border-muted/70 shrink-0"
          ></span>
          <span class="truncate flex-1">${t.label}</span>
          ${this.renderCheck(t.current)}
        </li>
      `;if(t.kind==="goal"){const s=t.krCount>0;return a`
        <li
          class="${e} ${i} mt-1 font-semibold text-ink"
          role="option"
          aria-selected=${t.current?"true":"false"}
          @click=${()=>this.pick(t)}
        >
          ${s?a`<button
                type="button"
                class="w-5 h-5 grid place-items-center rounded text-muted hover:text-ink hover:bg-hover shrink-0 transition-transform ${t.expanded?"rotate-90":""}"
                aria-label=${t.expanded?"Collapse key results":"Expand key results"}
                aria-expanded=${t.expanded?"true":"false"}
                @click=${n=>this.toggleGoal(t.id,n)}
              >
                ${zs("chevron-right",14)}
              </button>`:a`<span class="w-5 shrink-0"></span>`}
          ${this.renderNsMarker(t.northStar,"goal")}
          <span class="flex-1 min-w-0 line-clamp-2 leading-snug">${t.label}</span>
          ${s&&!t.expanded?a`<span class="text-[11px] font-normal text-muted tabular-nums shrink-0"
                >${t.krCount} KR${t.krCount===1?"":"s"}</span
              >`:d}
          ${this.renderCheck(t.current)}
        </li>
      `}return a`
      <li
        class="${e} ${i} pl-9 text-ink/85"
        role="option"
        aria-selected=${t.current?"true":"false"}
        @click=${()=>this.pick(t)}
      >
        ${this.renderNsMarker(t.northStar,"kr")}
        <span class="flex-1 min-w-0 line-clamp-2 leading-snug">${t.label}</span>
        ${this.renderCheck(t.current)}
      </li>
    `}render(){const t=this.buildItems(),e=t.some(i=>i.kind!=="none");return a`
      <div
        class="w-[28rem] max-w-[calc(100vw-1rem)] min-h-0 flex flex-col bg-popover rounded-xl overflow-hidden"
        style="box-shadow: var(--popover-shadow)"
        role="dialog"
        aria-label="Assign to goal or key result"
        @click=${i=>i.stopPropagation()}
      >
        <div class="flex items-center gap-2 h-9 px-3 border-b border-line text-muted shrink-0">
          ${zs("search",14)}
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
          ${this.query?a`<button
                type="button"
                class="w-5 h-5 grid place-items-center rounded hover:bg-hover hover:text-ink shrink-0"
                aria-label="Clear search"
                @click=${()=>{this.query="",this.searchEl?.focus()}}
              >
                ${zs("x",12)}
              </button>`:d}
        </div>
        <ul class="flex-1 min-h-0 overflow-y-auto p-1" role="listbox">
          ${t.map(i=>this.renderRow(i))}
          ${e?d:a`<li class="px-3 py-6 text-sm text-muted text-center">
                No goals or KRs match “${this.query.trim()}”
              </li>`}
        </ul>
      </div>
    `}};Ei([v({attribute:!1})],Ye.prototype,"anchor",2);Ei([v({type:Number})],Ye.prototype,"currentGoalId",2);Ei([v({type:Number})],Ye.prototype,"currentKeyResultId",2);Ei([h()],Ye.prototype,"query",2);Ei([h()],Ye.prototype,"expanded",2);Ei([V(".cp-search")],Ye.prototype,"searchEl",2);Ye=Ei([$("category-picker")],Ye);var Of=Object.defineProperty,Lf=Object.getOwnPropertyDescriptor,Fe=(t,e,i,s)=>{for(var n=s>1?void 0:s?Lf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Of(e,i,n),n};let fe=class extends C{constructor(){super(...arguments),this.grouped=!1,this.mode="open",this.matchingIds=null,this.pickerCommitId=null,this.pickerAnchor=null,this.dragOverIdea=!1,this.highlightIds=Cn("commitment"),this.onFresh=()=>{this.highlightIds=Cn("commitment")},this.flash=new Sn(this,"commitment"),this.onOpsEvent=t=>{const e=t.detail;this.flash.take(e),this.mode==="open"&&e?.action==="refresh"&&e.added?.kind==="commitment"&&Vn("commitment",e.added.id)},this.onCommitTouched=t=>{const e=t.detail?.id;e!=null&&Ed("commitment",e)},this.onIdeaDragOver=t=>{if(t.dataTransfer?.types.includes("text/x-commit-id")){t.preventDefault(),t.dataTransfer.dropEffect="move";return}this.mode==="open"&&t.dataTransfer?.types.includes("text/x-idea-id")&&(t.preventDefault(),t.dataTransfer.dropEffect="move",this.dragOverIdea=!0)},this.onIdeaDragLeave=()=>{this.dragOverIdea=!1},this.onIdeaDrop=async t=>{if(t.defaultPrevented)return;const e=t.target.closest("[data-week-goal]"),i=this.grouped&&e?Number(e.dataset.weekGoal)||null:void 0,s=Number(t.dataTransfer?.getData("text/x-commit-id"));if(s){t.preventDefault();const r=m.getState(),l=r.commitments.find(p=>p.id===s),c=this.mode==="hidden",u=i!==void 0&&l&&l.goal_id!==i;l&&(u||l.hidden===1!==c)&&await r.updateCommitment(s,{...l.hidden===1!==c?{hidden:c}:{},...u?{goalId:i}:{}});return}if(this.mode!=="open")return;const n=t.dataTransfer?.getData("text/x-idea-id");if(!n)return;t.preventDefault(),this.dragOverIdea=!1;const o=(t.dataTransfer?.getData("text/plain")||"").trim();o&&await Qn(Number(n),o,i)}}connectedCallback(){super.connectedCallback(),this.unsubCommits=H(this,m,t=>t.commitments),this.unsubGoals=H(this,m,t=>t.goals),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener(ds,this.onFresh),this.onFresh()}disconnectedCallback(){document.removeEventListener(ds,this.onFresh),super.disconnectedCallback(),this.unsubCommits?.(),this.unsubGoals?.(),document.removeEventListener("ops-event",this.onOpsEvent)}onOpenPicker(t){if(this.pickerCommitId===t.detail.commitId){this.closePicker();return}this.pickerCommitId=t.detail.commitId,this.pickerAnchor=t.detail.anchor}closePicker(){this.pickerCommitId=null,this.pickerAnchor=null}async onPick(t){const e=this.pickerCommitId;if(e==null)return;this.closePicker();const i=m.getState(),s=i.commitments.find(r=>r.id===e),{goalId:n,keyResultId:o}=t.detail;await i.updateCommitment(e,n&&n!==s?.goal_id?{goalId:n}:{goalId:n,keyResultId:o})}row(t,e){return a`<commit-row .grouped=${this.grouped} class=${this.flash.cls(t.id)} data-flash=${this.flash.key(t.id)} .commit=${t} .index=${e.indexOf(t)} .highlight=${this.highlightIds.has(t.id)}></commit-row>`}async focusAdd(t){this.addGoal=t,await this.updateComplete,this.querySelector(".new-commit-title")?.focus()}async add(t,e){const i=t.value.trim();if(i){t.value="";try{const s=m.getState(),n=e===void 0?Ah(i,s.goals.filter(r=>r.status==="active"&&!r.archived).flatMap(r=>r.keyResults)):null,o=await s.createCommitment({title:i,goalId:e,keyResultId:n,keepOther:e===null});Pd(o,i)}catch{t.value||(t.value=i),Pt(`Couldn't add: ${i}`,"error")}}}groups(t,e){const i=m.getState().goals,s=new Map;for(const r of t){const l=hs(r,i)?.id??null;s.has(l)||s.set(l,[]),s.get(l).push(r)}const n=i.filter(r=>s.has(r.id)).map(r=>r.id),o=this.mode==="open"&&!this.matchingIds;return Fi([...n,...s.has(null)?[null]:[]],r=>r,r=>{const l=i.find(u=>u.id===r),c=l?.title??"Other";return a`<li class="week-group" data-week-goal=${r??""}>
        <h3 class="text-sm font-semibold text-ink">${c}
          ${o&&(!l||l.status==="active"&&!l.archived)?a`
            <button type="button" aria-label=${`Add a task to ${c}`}
              @click=${()=>this.focusAdd(r)}>+</button>`:d}
        </h3>
        <ul>
          ${Fi(s.get(r)??[],u=>u.id,u=>this.row(u,e))}
          ${o&&this.addGoal===r?this.addField(r):d}
        </ul>
      </li>`})}addField(t){return a`<li class="week-add" data-week-goal=${t??""}>
      <label class="flex items-center gap-2 text-muted text-sm">
        <span aria-hidden="true">+</span>
        <input type="text" class="new-commit-title flex-1 min-w-0 bg-transparent text-ink focus:outline-none"
          placeholder="Add a task" aria-label="Add a task"
          @paste=${Pn} @blur=${e=>{this.add(e.currentTarget,t),this.addGoal=void 0}}
          @keydown=${e=>{const i=e.currentTarget;e.key==="Enter"&&!e.isComposing&&(e.preventDefault(),this.add(i,t)),e.key==="Escape"&&(i.value="",i.blur())}} />
      </label>
    </li>`}render(){const t=m.getState().commitments,e=t.filter(n=>(this.mode==="hidden"?n.hidden:!n.hidden&&(this.mode==="done"?n.done:!n.done))&&(!this.matchingIds||this.matchingIds.has(n.id))),i=this.grouped&&this.addGoal!==void 0&&e.some(n=>(hs(n,m.getState().goals)?.id??null)===this.addGoal),s=e.find(n=>n.id===this.pickerCommitId)??null;return a`
      <ul
        class="commits"
        style=${this.mode==="open"&&this.dragOverIdea?"min-height:32px;box-shadow:inset 0 0 0 1.5px var(--accent);border-radius:12px;":"min-height:8px;"}
        @open-picker=${this.onOpenPicker}
        @commit-touched=${this.onCommitTouched}
        @dragover=${this.onIdeaDragOver}
        @dragleave=${this.onIdeaDragLeave}
        @drop=${this.onIdeaDrop}
      >
        ${this.grouped?this.groups(e,t):Fi(e,n=>n.id,n=>this.row(n,t))}
        ${this.mode==="open"&&!this.matchingIds?this.flash.ghosts.map(n=>a`<li class="wk-row agent-flash agent-flash-removed flex items-center gap-2 py-1 pl-4 pr-2 -mx-2 border-t-2 border-b-2 border-transparent"
              data-flash=${this.flash.key(n.id)} title="Removed by the agent. Click to dismiss.">${n.title}</li>`):d}
        ${this.mode==="open"&&!this.matchingIds&&!i?this.addField():d}
      </ul>
      ${s&&this.pickerAnchor?a`
            <category-picker
              .anchor=${this.pickerAnchor}
              .currentGoalId=${s.goal_id}
              .currentKeyResultId=${s.key_result_id}
              @pick=${this.onPick}
              @close=${this.closePicker}
            ></category-picker>
          `:d}
    `}};Fe([v({type:Boolean})],fe.prototype,"grouped",2);Fe([v()],fe.prototype,"mode",2);Fe([v({attribute:!1})],fe.prototype,"matchingIds",2);Fe([h()],fe.prototype,"pickerCommitId",2);Fe([h()],fe.prototype,"pickerAnchor",2);Fe([h()],fe.prototype,"dragOverIdea",2);Fe([h()],fe.prototype,"highlightIds",2);Fe([h()],fe.prototype,"addGoal",2);fe=Fe([$("weekly-commits")],fe);function hr(t){const e=t.trim().toLocaleLowerCase();if(!e)return null;const i=e.split(/\s+/);return s=>{const n=s.toLocaleLowerCase();return i.every(o=>n.includes(o))}}var Rf=Object.defineProperty,Nf=Object.getOwnPropertyDescriptor,Ms=(t,e,i,s)=>{for(var n=s>1?void 0:s?Nf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Rf(e,i,n),n};let Hi=class extends C{constructor(){super(...arguments),this.selected=Nt(),this.year=new Date().getFullYear(),this.month=new Date().getMonth(),this.open=!1}willUpdate(t){if(t.has("selected")||t.has("open")&&!this.open){const e=$a(this.selected);if(e){const i=new Date(e.getTime()+2592e5);this.year=i.getUTCFullYear(),this.month=i.getUTCMonth()}}}shift(t){const e=new Date(Date.UTC(this.year,this.month+t,1));this.year=e.getUTCFullYear(),this.month=e.getUTCMonth()}toggle(){this.dispatchEvent(new CustomEvent("toggle",{detail:{open:!this.open},bubbles:!0,composed:!0}))}pick(t){this.dispatchEvent(new CustomEvent("select",{detail:{week:t},bubbles:!0,composed:!0}))}render(){const t=new Date,e=r=>r.getUTCFullYear()===t.getFullYear()&&r.getUTCMonth()===t.getMonth()&&r.getUTCDate()===t.getDate(),i=$a(this.selected),s=this.open||!i?Fd(this.year,this.month):[{week:this.selected,days:Array.from({length:7},(r,l)=>new Date(i.getTime()+l*864e5))}],n=r=>this.open?this.shift(r):this.pick(us(this.selected,r)),o=this.open?"month":"week";return a`<div class="week-month ${this.open?"is-open":"is-folded"}">
      <div class="week-month-head">
        <span class="week-month-name">${Rd[this.month]} ${this.year}</span>
        <button type="button" class="week-month-arrow" aria-label=${`Previous ${o}`} @click=${()=>n(-1)}>
          <sc-icon name="lucide-chevron-left" aria-hidden="true"></sc-icon>
        </button>
        <button type="button" class="week-month-arrow" aria-label=${`Next ${o}`} @click=${()=>n(1)}>
          <sc-icon name="lucide-chevron-right" aria-hidden="true"></sc-icon>
        </button>
        <button type="button" class="week-month-arrow week-month-toggle" aria-expanded=${this.open?"true":"false"}
          aria-label=${this.open?"Show this week only":"Show the whole month"} title=${this.open?"Show this week only":"Show the whole month"}
          @click=${()=>this.toggle()}>
          <sc-icon name=${this.open?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon>
        </button>
      </div>
      <div class="week-month-days" aria-hidden="true">${Nd.map(r=>a`<span>${r}</span>`)}</div>
      ${s.map(r=>a`<button type="button"
          class="week-month-row ${r.week===this.selected?"is-open":""}"
          aria-label=${`Open the week of ${ri(r.week)}`}
          aria-current=${r.week===this.selected?"true":"false"}
          @click=${()=>this.pick(r.week)}>
          ${r.days.map(l=>a`<span class="week-month-day ${!this.open||l.getUTCMonth()===this.month?"":"is-out"} ${e(l)?"is-today":""}">${l.getUTCDate()}</span>`)}
        </button>`)}
    </div>`}};Ms([v()],Hi.prototype,"selected",2);Ms([h()],Hi.prototype,"year",2);Ms([h()],Hi.prototype,"month",2);Ms([v({type:Boolean})],Hi.prototype,"open",2);Hi=Ms([$("week-month")],Hi);var Ff=Object.defineProperty,Bf=Object.getOwnPropertyDescriptor,Ze=(t,e,i,s)=>{for(var n=s>1?void 0:s?Bf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Ff(e,i,n),n};const jf=600,Uf=new Intl.DateTimeFormat("en-GB",{weekday:"short"}),qf=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),vo=t=>qf.format(t).replace(":00",""),ul=t=>new Date(t).setHours(0,0,0,0);function Hf(t){const e=t.attendees.filter(i=>!i.self).map(i=>(i.name||i.email.split("@")[0]||"").split(/[ .]/)[0]).filter(Boolean);return e.length?e.length<=2?e.join(", "):`${e.slice(0,2).join(", ")}, +${e.length-2}`:""}const ka="mana.meetings.",pl="mana.weekCard.open";function zf(t){try{return JSON.parse(localStorage.getItem(ka+t)||"null")}catch{return null}}function Wf(t){try{localStorage.setItem(ka+t.week,JSON.stringify(t));const e=Object.keys(localStorage).filter(i=>i.startsWith(ka)).sort();for(const i of e.slice(0,-4))localStorage.removeItem(i)}catch{}}let Ie=class extends C{constructor(){super(...arguments),this.events=!0,this.taskQuery="",this.data=null,this.narrow=!1,this.unfolded=!1,this.showEarlier=!1,this.showAll=localStorage.getItem(pl)==="1",this.sizer=new ResizeObserver(([t])=>{t&&(this.narrow=t.contentRect.width<=jf)}),this.loadedFor=null,this.onOps=t=>{t.detail?.action==="refresh"&&this.load(!0)},this.scrolledFor="",this.markOverflow=()=>{const t=this.querySelector(".week-card-scroll");t&&t.classList.toggle("has-more",t.scrollTop+t.clientHeight<t.scrollHeight-2)}}setShowAll(t){this.showAll=t,t||(this.showEarlier=!1);try{localStorage.setItem(pl,t?"1":"0")}catch{}}connectedCallback(){super.connectedCallback(),this.unsub=H(this,m,t=>t.currentWeek),this.sizer.observe(this.closest(".planner-panel")??this),document.addEventListener("ops-event",this.onOps),this.timer=window.setInterval(()=>{document.visibilityState==="visible"&&this.load(!0)},10*6e4)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.sizer.disconnect(),document.removeEventListener("ops-event",this.onOps),window.clearInterval(this.timer),this.request?.abort(),this.loadedFor=null}updated(){const t=m.getState().currentWeek??Nt();this.events&&t!==this.loadedFor&&this.load(!1),this.scrollToNext(),this.markOverflow()}scrollToNext(){const t=this.querySelector(".week-card-scroll"),e=this.data?`${this.data.week}:${this.data.fetchedAt}`:"";if(!t||!e||e===this.scrolledFor)return;this.scrolledFor=e;const i=s=>{if(t.clientHeight===0&&s>0){setTimeout(()=>i(s-1),30);return}const n=t.querySelector(".meeting-row:not(.is-over)");t.scrollTop=n?Math.max(0,n.offsetTop-4):0,this.markOverflow()};setTimeout(()=>i(20),0)}async load(t){if(!this.events)return;const e=m.getState().currentWeek??Nt();e!==this.loadedFor&&(this.loadedFor=e,this.data=zf(e),this.unfolded=!1,this.showEarlier=!1),this.request?.abort();const i=new AbortController;this.request=i;const s=()=>!i.signal.aborted&&e===(m.getState().currentWeek??Nt());try{const n=await fetch(`/api/calendar?week=${encodeURIComponent(e)}`,{cache:"no-store",signal:i.signal});if(n.status===401||n.status===403){s()&&(this.data=null);return}if(!n.ok)throw new Error(String(n.status));const o=await n.json();s()&&o.week===e&&(this.data=o,o.error||Wf(o))}catch{s()&&(!t||!this.data)&&(this.data={week:e,source:"live",events:[],error:"Couldn't reach the calendar",fetchedAt:Date.now()})}}renderRow(t,e){const i=Date.parse(t.start),s=Date.parse(t.end),n=s<=e,o=!t.allDay&&!n&&i<=e,r=Hf(t),l=Math.round((s-i)/6e4),c=t.allDay?"":l>=120?`${Math.round(l/60)} h`:`${l} min`,u=t.meetUrl&&!n?t.meetUrl:"",p=u||t.htmlLink||"",g=u?`Join ${t.title}`:`Open ${t.title} in Calendar`,f=`${Uf.format(i)} ${new Date(i).getDate()}`;return a`<li class="meeting-row ${o?"meeting-row-live":""} ${n?"is-over":""}">
      <span class="meeting-time">${t.allDay?`${f} · All day`:a`<time datetime=${t.start} aria-label=${`${f}, ${vo(i)} to ${vo(s)}`}>${f} · ${vo(i)}</time>`}</span>
      <span class="meeting-details">
        ${p?a`<a class="meeting-title" href=${p} title=${g} aria-label=${g} target="_blank" rel="noopener">${t.title}</a>`:a`<span class="meeting-title">${t.title}</span>`}
        ${o||c||r||!n&&t.myResponse==="needsAction"?a`<span class="meeting-meta">
              ${o?a`<span class="meeting-now">Now</span>`:d}
              ${c||r?a`<span class="meeting-who">${[c,r].filter(Boolean).join(", ")}</span>`:d}
              ${!n&&t.myResponse==="needsAction"?a`<span class="meeting-rsvp">RSVP pending</span>`:d}
            </span>`:d}
      </span>
    </li>`}render(){const t=m.getState().currentWeek??Nt(),e=this.events&&this.data?.week===t?this.data:null,i=Date.now(),s=ul(i),n=t===Nt(),o=e&&e.source!=="off"?hr(this.taskQuery):null,r=e&&e.source!=="off"?e.events.filter(S=>{if(S.myResponse==="declined")return!1;if(!o)return!n||ul(Date.parse(S.start))>=s;const U=S.attendees.filter(z=>!z.self).map(z=>z.name||z.email);return o([S.title,...U].join(" "))}):[],l=S=>Date.parse(S.end)<=i,c=r.filter(S=>!l(S)),u=r.filter(l),p=2,g=!o&&!this.narrow&&!this.showAll&&c.length>p,f=g?c.slice(0,p):c,b=o||this.showEarlier&&!g?[...f,...u]:f,y=!o&&this.narrow&&!this.unfolded,x=e?.error&&(!this.narrow||o||r.length);let w="";return o?!r.length&&!x&&(w="No matching meetings this week."):r.length&&!c.length?w="No more meetings this week.":!r.length&&!this.narrow&&e&&e.source!=="off"&&!x&&(w="No meetings this week."),a`<section class="week-card ${r.length?"":"is-empty"}" aria-label=${`Week of ${ri(t)}`}>
      ${this.narrow?a`<div class="week-card-head"><week-nav></week-nav>
        ${!o&&r.length>0?a`<button type="button" class="week-card-more ${this.unfolded?"is-open":""}" aria-expanded=${this.unfolded?"true":"false"}
              aria-label=${this.unfolded?"Hide meetings":`Show ${r.length} meetings`} title=${this.unfolded?"Hide meetings":`${r.length} meetings`}
              @click=${()=>{this.unfolded=!this.unfolded}}><sc-icon name="lucide-chevron-down" aria-hidden="true"></sc-icon></button>`:d}</div>`:d}
      ${y?d:a`<div class="week-card-agenda"><div class="week-card-scroll" @scroll=${this.markOverflow}>
        ${x?a`<p class="meeting-error" role="status">Couldn’t refresh the calendar.</p>`:d}
        ${w?a`<p class="meeting-empty" role="status">${w}</p>`:d}
        ${b.length?a`<ul class="meeting-list" aria-label="Meetings">${b.map(S=>this.renderRow(S,i))}</ul>`:d}
        ${!o&&!this.narrow&&c.length>p?a`<button type="button" class="meeting-earlier" aria-expanded=${this.showAll?"true":"false"}
              @click=${()=>this.setShowAll(!this.showAll)}>${this.showAll?"Show less":`${c.length-p} more`}
              <sc-icon name=${this.showAll?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon></button>`:d}
        ${!o&&u.length&&!g?a`<button type="button" class="meeting-earlier" aria-expanded=${this.showEarlier?"true":"false"}
              @click=${()=>{this.showEarlier=!this.showEarlier}}>${this.showEarlier?"Hide earlier":`${u.length} earlier`}
              <sc-icon name=${this.showEarlier?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon></button>`:d}
      </div></div>`}
      <week-month class="week-card-cal" .selected=${t} .open=${this.showAll}
        @toggle=${S=>this.setShowAll(S.detail.open)}
        @select=${S=>{S.detail?.week&&m.getState().setWeek(S.detail.week)}}></week-month>
    </section>`}};Ze([v({type:Boolean})],Ie.prototype,"events",2);Ze([v({attribute:!1})],Ie.prototype,"taskQuery",2);Ze([h()],Ie.prototype,"data",2);Ze([h()],Ie.prototype,"narrow",2);Ze([h()],Ie.prototype,"unfolded",2);Ze([h()],Ie.prototype,"showEarlier",2);Ze([h()],Ie.prototype,"showAll",2);Ie=Ze([$("week-meetings")],Ie);var Kf=Object.getOwnPropertyDescriptor,Gf=(t,e,i,s)=>{for(var n=s>1?void 0:s?Kf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=r(n)||n);return n};let ml=class extends C{connectedCallback(){super.connectedCallback(),this.unsubCommits=H(this,m,t=>t.commitments),this.unsubWeek=H(this,m,t=>t.currentWeek)}disconnectedCallback(){super.disconnectedCallback(),this.unsubCommits?.(),this.unsubWeek?.()}render(){const t=m.getState().commitments.filter(n=>!n.hidden),e=t.length;if(e===0)return d;const i=t.filter(n=>n.done).length,s=Math.round(i/e*100);return a`<div class="bg-surface px-4 py-3 flex items-center gap-3 text-sm">
      <span class="tabular-nums whitespace-nowrap"
        ><span class="font-medium text-ink">${i}</span><span class="text-muted"> of ${e} done</span
        ></span
      >
      <div
        class="w-40 max-w-[40%] overflow-hidden rounded-full"
        style="height:4px;background:var(--color-line);"
        role="progressbar"
        aria-label="Weekly task progress"
        aria-valuemin="0"
        aria-valuemax=${e}
        aria-valuenow=${i}
      >
        <div style="height:100%;width:${s}%;background:var(--accent);border-radius:9999px;transition:width .35s ease;"></div>
      </div>
    </div>`}};ml=Gf([$("week-progress")],ml);var Yf=Object.defineProperty,Vf=Object.getOwnPropertyDescriptor,ye=(t,e,i,s)=>{for(var n=s>1?void 0:s?Vf(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Yf(e,i,n),n};const Qf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4H6"/><polyline points="8 5 4 9 8 13"/></svg>',fl="slmai.cockpit.weekSectionCollapsed",yo="slmai.cockpit.weekSection.title",gl="slmai.cockpit.weekSection.hideDone",xo="Shipping this week",Hd="mana.week.stuckDismissed",Ws=t=>`${t.id}:${t.carried??0}`;function wo(){try{const t=JSON.parse(localStorage.getItem(Hd)??"[]");return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}catch{return[]}}function bl(t){try{localStorage.setItem(Hd,JSON.stringify([...new Set(t)].slice(-100)))}catch{}}let Xt=class extends C{constructor(){super(...arguments),this.tabbed=!1,this.showMeetings=!1,this.grouped=!1,this.taskQuery="",this.collapsed=!1,this.hideDone=!0,this.editingTitle=!1,this.titleValue=xo,this.leftoverCount=0,this.leftoverForWeek=null,this.opsHandler=t=>{const i=t.detail;i&&(i.action==="load-week"?m.getState().setWeek(i.week):i.action==="refresh"&&m.getState().loadCommitments(i.week))}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(fl)==="1",this.hideDone=localStorage.getItem(gl)!=="0",this.titleValue=localStorage.getItem(yo)??xo,fetch("/api/settings").then(e=>e.json()).then(e=>{const i=e["ui.section.week.title"];i&&(this.titleValue=i,localStorage.setItem(yo,i))}).catch(()=>{}),this.unsub=H(this,m,e=>e.currentWeek),this.unsubCommits=H(this,m,e=>e.commitments),document.addEventListener("ops-event",this.opsHandler);const t=m.getState();t.goals.length||t.loadGoals().catch(()=>{}),t.currentWeek==null&&t.loadCommitments().catch(()=>{})}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.unsubCommits?.(),document.removeEventListener("ops-event",this.opsHandler)}updated(){const t=Nt();m.getState().currentWeek===t&&this.leftoverForWeek!==t&&(this.leftoverForWeek=t,this.refreshLeftover(t))}async refreshLeftover(t){try{this.leftoverCount=(await Gt.commitments.carryable(us(t,-1),t)).count}catch{this.leftoverCount=0}}async doCarry(t){t.stopPropagation();const e=Nt();try{await Gt.commitments.carryOver(us(e,-1),e)}catch{}this.leftoverCount=0,await m.getState().loadCommitments(e)}startEditTitle(t){t.stopPropagation(),this.editingTitle=!0}commitTitleEdit(t){const e=t.trim()||xo;this.editingTitle=!1,this.titleValue=e,localStorage.setItem(yo,e),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.week.title":e})})}onTitleKey(t){t.key==="Enter"?(t.preventDefault(),this.commitTitleEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}toggleCollapsed(){this.collapsed=!this.collapsed;try{localStorage.setItem(fl,this.collapsed?"1":"0")}catch{}}toggleHideDone(t){t.stopPropagation(),this.hideDone=!this.hideDone;try{localStorage.setItem(gl,this.hideDone?"1":"0")}catch{}}renderStuck(){const t=wo(),e=m.getState().commitments.filter(o=>!o.hidden&&!o.done&&!o.recurring&&(o.carried??0)>=3&&!t.includes(Ws(o)));if(!e.length)return d;const i=e[0],s=i.title.length>60?`${i.title.slice(0,57)}…`:i.title,n=()=>{bl([...t,...e.map(Ws)]),this.requestUpdate()};return a`<div class="week-stuck" role="status">
      <sc-icon name="lucide-info" aria-hidden="true"></sc-icon>
      <span>${e.length===1?a`“${s}” has been pulled ${i.carried} weeks running. Do it, park it, or drop it.`:a`${e.length} tasks have been pulled 3+ weeks running. Do them, park them, or drop them.`}</span>
      <button type="button" class="week-stuck-close" aria-label="Close this alert" title="Close" @click=${n}>
        <sc-icon name="lucide-x" aria-hidden="true"></sc-icon>
      </button>
    </div>`}closedStuck(){const t=wo();return m.getState().commitments.filter(e=>!e.hidden&&!e.done&&!e.recurring&&(e.carried??0)>=3&&t.includes(Ws(e)))}renderClosedStuck(t){if(!t.length)return d;const e=i=>{bl(wo().filter(s=>s!==Ws(i))),this.requestUpdate()};return a`<ul class="week-stuck-closed">
      ${t.map(i=>{const s=i.title.length>60?`${i.title.slice(0,57)}…`:i.title;return a`<li class="week-stuck-note">
          <sc-icon name="lucide-info" aria-hidden="true"></sc-icon>
          <span>Alert closed: “${s}”, pulled ${i.carried} weeks running.</span>
          <button type="button" @click=${()=>e(i)}>Show again</button>
        </li>`})}
    </ul>`}render(){const{currentWeek:t,commitments:e}=m.getState(),i=t===Nt(),s=hr(this.taskQuery),n=s?e.filter(f=>s(f.title)):e,o=s?new Set(n.map(f=>f.id)):null,r=n.filter(f=>!f.hidden),l=n.length-r.length,c=r.filter(f=>f.done).length,u=r.length,p=s?[]:this.closedStuck(),g=this.tabbed||!this.collapsed;return a`
      <section class="group/section-header flex flex-col gap-1">
        ${this.tabbed?d:a`<header
              class="flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleCollapsed}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${X(this.collapsed?Ps:Ds)}</span
              >
              ${this.editingTitle?a`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${f=>f.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${f=>this.commitTitleEdit(f.target.value)}
                  />`:a`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
              <span class="flex-1"></span>
            </header>`}

        ${g?a`
              ${!this.tabbed&&this.showMeetings?a`<week-meetings></week-meetings>`:d}
              ${!s&&i&&this.leftoverCount>0?a`<div class="flex justify-end pb-1">
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
                      @click=${this.doCarry}
                    ><span style="width:14px;height:14px;display:inline-flex;">${X(Qf)}</span
                    >Pull ${this.leftoverCount} open task${this.leftoverCount===1?"":"s"} from last week</button>
                  </div>`:d}
              ${s?d:this.renderStuck()}
              <weekly-commits .grouped=${this.grouped} .mode=${"open"} .matchingIds=${o}></weekly-commits>
              ${s?a`
                    <p class=${u?"sr-only":"px-4 py-2 text-sm text-muted"} role="status">${u?`${u} matching task${u===1?"":"s"}`:"No matching tasks this week"}</p>
                    ${c>0?a`
                      <div class="mt-3 px-4 text-xs text-muted">Done</div>
                      <weekly-commits .grouped=${this.grouped} .mode=${"done"} .matchingIds=${o}></weekly-commits>
                    `:d}
                    ${l>0?a`
                      <div class="mt-3 px-4 text-xs text-muted">Hidden</div>
                      <weekly-commits .grouped=${this.grouped} .mode=${"hidden"} .matchingIds=${o}></weekly-commits>
                    `:d}
                  `:u>0||p.length>0||l>0?a`
                    ${""}
                    <div class="week-done-row">
                      ${""}
                      ${c>0||p.length>0||l>0?cr({open:!this.hideDone,label:c>0?l>0?`Done · ${l} hidden`:"Done":l>0?`${l} hidden`:`${p.length} closed alert${p.length===1?"":"s"}`,onToggle:f=>this.toggleHideDone(f)}):a`<span></span>`}
                      <week-progress></week-progress>
                    </div>
                    ${this.hideDone?d:a`${this.renderClosedStuck(p)}${c>0?a`<weekly-commits .grouped=${this.grouped} .mode=${"done"}></weekly-commits>`:d}
                          ${""}
                          ${l>0?a`
                            ${c>0||p.length>0?a`<div class="mt-3 px-4 text-xs text-muted">Hidden</div>`:d}
                            <weekly-commits .grouped=${this.grouped} id="hidden-commits" .mode=${"hidden"}></weekly-commits>`:d}`}
                  `:d}
            `:d}
      </section>
    `}};ye([v({type:Boolean})],Xt.prototype,"tabbed",2);ye([v({type:Boolean})],Xt.prototype,"showMeetings",2);ye([v({type:Boolean})],Xt.prototype,"grouped",2);ye([v({attribute:!1})],Xt.prototype,"taskQuery",2);ye([h()],Xt.prototype,"collapsed",2);ye([h()],Xt.prototype,"hideDone",2);ye([h()],Xt.prototype,"editingTitle",2);ye([h()],Xt.prototype,"titleValue",2);ye([h()],Xt.prototype,"leftoverCount",2);Xt=ye([$("week-section")],Xt);let zd=!1,vl=!1;function yl(t){zd=t.composedPath().some(e=>e instanceof Element&&e.classList.contains("mana-chat-card"))}function Xf(){return!vl&&typeof document<"u"&&(vl=!0,document.addEventListener("pointerdown",yl,!0),document.addEventListener("focusin",yl,!0)),zd}const Ii="mana.note:";class Jf{constructor(){this.mem=new Map,this.store=null,this.opened=!1,this.ready=(typeof indexedDB>"u"?Promise.resolve(null):Nh(Ii)).then(e=>{this.store=e}).catch(()=>{}).finally(()=>{this.opened=!0})}get isReady(){return this.opened}get(e){const i=this.mem.get(e);if(i)return i;const s=this.store?.getItem(Ii+e);if(s)try{const n=JSON.parse(s);return typeof n.content!="string"?void 0:(this.mem.set(e,n),n)}catch{return}}set(e,i,s,n=!1){const o={content:i,...s?{version:s}:{},...n?{unsaved:n}:{}},r=this.get(e);this.mem.set(e,o),!(r&&r.content===i&&r.version===s&&!!r.unsaved===n)&&this.store?.setItem(Ii+e,JSON.stringify(o))}delete(e){this.mem.delete(e),this.store?.removeItem(Ii+e)}move(e,i){const s=this.get(e);this.delete(e),s&&this.set(i,s.content,s.version,s.unsaved)}keepOnly(e){const i=this.store,s=new Set(this.mem.keys());if(i)for(let n=0;n<i.length;n++){const o=i.key(n);o?.startsWith(Ii)&&s.add(o.slice(Ii.length))}for(const n of s)!e.has(n)&&!this.get(n)?.unsaved&&this.delete(n)}}const at=new Jf,Zf="mana.demo.notes.published.v1";function tg(t){if(!t)return!1;if(t.blog?.published)return!0;try{return t.name in JSON.parse(localStorage.getItem(Zf)||"{}")}catch{return!1}}function eg(t){const e=t.split(/\s+/).filter(Boolean).length;return Math.max(1,Math.ceil(e/230))}function ig(t){return t?new Date(t*1e3).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):""}var sg=Object.defineProperty,ng=Object.getOwnPropertyDescriptor,F=(t,e,i,s)=>{for(var n=s>1?void 0:s?ng(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&sg(e,i,n),n};const dn=[.85,.92,1,1.08,1.16,1.25,1.35,1.5],Sa=3,Wd="mana.notes.textStep";function og(){try{const t=localStorage.getItem(Wd),e=Number(t);return t!==null&&Number.isInteger(e)&&e>=0&&e<dn.length?e:Sa}catch{return Sa}}let xi=null;const $o=(...t)=>xi.getMarkdown(...t),Ji=(...t)=>xi.setMarkdown(...t),ag=(...t)=>xi.alignSelectedImage(...t),rg=(...t)=>xi.startTitledNote(...t),ko=(...t)=>xi.isBlankNote(...t);let So=null;function xl(t,e){return t.replace(/^([ \t]*#{1,6}\s+)?([^\r\n]*)/,(i,s,n)=>`${s||""}${n||"Untitled"} ${e}`)}const lg=640,wl="mana.notes.sidebarHidden",$l="mana.notes.sidebarWidth",To=864e5,Lt=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘":"Ctrl+",Co=`New note (${Lt}N)`,cg=[{name:"Default",v:null},{name:"Gray",v:"#6b7280"},{name:"Red",v:"#e5484d"},{name:"Orange",v:"#e8590c"},{name:"Amber",v:"#bd8400"},{name:"Green",v:"#2f9e44"},{name:"Blue",v:"#1971c2"},{name:"Violet",v:"#7048e8"},{name:"Pink",v:"#c2255c"}],dg=[{name:"Yellow",v:"#fff3a3"},{name:"Green",v:"#c3f0ca"},{name:"Blue",v:"#c5e2ff"},{name:"Pink",v:"#ffd6e7"},{name:"Orange",v:"#ffe0b8"},{name:"Purple",v:"#ecd5ff"}],hg="about-serdar-salim.md",oi=(t,e)=>t===hg||e?.kind==="about",kl="This note is your website's About page. Changes go live when you choose Update About page.",Z=(t,e="w-4 h-4")=>a`<sc-icon name="lucide-${t}" class=${e}></sc-icon>`,Zi=(t,e,i,s="text-muted hover:text-ink")=>a`
  <button type="button" title=${e} aria-label=${e}
    class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg hover:bg-hover ${s}"
    @click=${n=>{n.stopPropagation(),i()}}>${Z(t)}</button>`,ct=t=>t instanceof Error?t.message:String(t),ug=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");let L=class extends C{constructor(){super(...arguments),this.files=[],this.trashCount=0,this.activeName=null,this.isDraft=!1,this.error=null,this.initialized=!1,this.wide=!0,this.view="list",this.sidebarHidden=!1,this.sidebarWidth=256,this.sidebarDrag=null,this.onSidebarDown=t=>{if(t.button!==0)return;t.preventDefault();const e=t.currentTarget;e.focus(),e.setPointerCapture(t.pointerId),this.sidebarDrag={pointerId:t.pointerId,x:t.clientX,width:Math.min(this.sidebarWidth,this.sidebarMaxWidth),hidden:this.sidebarHidden,moved:!1}},this.onSidebarMove=t=>{const e=this.sidebarDrag;if(!e||e.pointerId!==t.pointerId||!e.moved&&Math.abs(t.clientX-e.x)<4)return;e.moved=!0;const i=(e.hidden?0:e.width)+t.clientX-e.x;this.sidebarHidden=i<120,this.sidebarHidden||(this.sidebarWidth=Math.max(192,Math.min(this.sidebarMaxWidth,i)))},this.onSidebarUp=t=>{const e=this.sidebarDrag;!e||e.pointerId!==t.pointerId||(this.sidebarDrag=null,!e.moved&&this.sidebarHidden&&(this.sidebarHidden=!1),this.saveSidebar())},this.onSidebarCancel=()=>{this.sidebarDrag&&(this.sidebarWidth=this.sidebarDrag.width,this.sidebarHidden=this.sidebarDrag.hidden,this.sidebarDrag=null)},this.resetSidebar=()=>{this.sidebarHidden=!1,this.sidebarWidth=256,this.saveSidebar()},this.onSidebarKey=t=>{if(t.key==="Escape"&&this.sidebarDrag){this.onSidebarCancel();return}if(["ArrowLeft","ArrowRight","Home","End","Enter"," "].includes(t.key)){if(t.preventDefault(),t.key==="Enter"||t.key===" "){this.toggleSidebar();return}t.key==="Home"?this.sidebarHidden=!0:t.key==="End"||t.key==="ArrowRight"&&this.sidebarHidden?this.sidebarHidden=!1:t.key==="ArrowLeft"&&this.sidebarWidth<=192?this.sidebarHidden=!0:this.sidebarWidth=Math.max(192,Math.min(this.sidebarMaxWidth,this.sidebarWidth+(t.key==="ArrowLeft"?-16:16))),this.saveSidebar()}},this.searchQ="",this.hits=null,this.trashOpen=!1,this.trashItems=[],this.toast=null,this.tbMenu=null,this.tbTrigger=null,this.toolbarPortal=null,this.blogEnabled=!1,this.blogConnected=!1,this.blogBusy=!1,this.tagSaving=!1,this.syncingBlog=!1,this.activeBlog=null,this.blogLocalDirty=!1,this.noteFilter="all",this.allBlogTags=[],this.blogDeleteName=null,this.publishConfirm=null,this.rowMenuName=null,this.rowMenuPoint=null,this.duplicating=!1,this.pinnedCollapsed=!1,this.closeToolbar=()=>{this.tbMenu=null},this.onToolbarScroll=t=>{t.target instanceof Node&&this.toolbarPortal?.contains(t.target)||this.closeToolbar()},this.onToolbarMenuKey=t=>{if(t.key==="Escape"){t.preventDefault(),this.closeToolbar(),this.tbTrigger?.focus();return}if(t.target instanceof HTMLInputElement||!["ArrowDown","ArrowUp","Home","End"].includes(t.key))return;const e=[...this.toolbarPortal.querySelectorAll("button:not(:disabled)")];if(!e.length)return;const i=e.indexOf(document.activeElement),s=t.key==="Home"?0:t.key==="End"?e.length-1:(i+(t.key==="ArrowUp"?-1:1)+e.length)%e.length;t.preventDefault(),e[s]?.focus()},this.editorTick=0,this.liveTitle="",this.dragName=null,this.dropAt=null,this.mediaOpen=!1,this.mediaPurpose="body",this.mediaNote=null,this.mediaReplacement=null,this.uploading=0,this.uploadPct=0,this.suppressClick=!1,this.hostReady=!1,this.cur=null,this.dirty=!1,this.pending=0,this.queue=Promise.resolve(),this.mutGen=0,this.selfNames=new Set,this.renamed=new Map,this.pollFailed=!1,this.selectionText="",this.onDocDown=t=>{if(!this.tbMenu)return;!t.composedPath().some(i=>i instanceof HTMLElement&&i.hasAttribute("data-tb-root"))&&!t.composedPath().includes(this.toolbarPortal)&&this.closeToolbar()},this.onKey=t=>{if(t.defaultPrevented||t.isComposing||!this.getClientRects().length||this.mediaOpen)return;const e=t.target instanceof HTMLElement?t.target:null;if(e&&!this.contains(e)&&!this.toolbarPortal?.contains(e)&&(e.isContentEditable||e.closest("input, textarea, select, [role=dialog], [role=menu]")))return;if(t.key==="Escape"&&this.tbMenu){t.preventDefault(),this.closeToolbar(),this.tbTrigger?.focus();return}const i=(t.metaKey||t.ctrlKey)&&!t.altKey,s=i&&!t.shiftKey&&t.code==="KeyN"&&!Xf()||t.altKey&&!t.metaKey&&!t.ctrlKey&&!t.shiftKey&&t.code==="KeyN",n=i&&t.shiftKey&&t.code==="KeyF",o=i&&!t.shiftKey&&t.code==="Backslash",r=i&&!t.shiftKey&&t.code==="KeyS",l=i?t.code==="Equal"||t.code==="NumpadAdd"?1:t.code==="Minus"||t.code==="NumpadSubtract"?-1:t.code==="Digit0"||t.code==="Numpad0"?2:0:0;if(l){t.preventDefault(),t.stopPropagation(),this.setTextStep(l===2?Sa:this.textStep+l);return}!s&&!n&&!o&&!r||(t.preventDefault(),t.stopPropagation(),!t.repeat&&(s?(this.closeToolbar(),this.newNote()):n?this.focusNotesSearch():o?(this.closeToolbar(),this.wide?this.toggleSidebar():this.view=this.view==="note"?"list":this.cur?"note":"list",(this.wide?!this.sidebarHidden:this.view==="list")?this.focusNotesSearch():this.updateComplete.then(()=>this.editor?.commands.focus())):r&&this.flush()))},this.textStep=og(),this.onVisibility=()=>{if(document.visibilityState!=="hidden")return;this.flush();const t=this.cur;t?.touched&&(t.touched=!1,this.queueRetitle(t))},this.onNoteHash=()=>{const t=ea(location.hash);!t||t===this.cur?.name||!this.files.some(e=>e.name===t)||(this.clearSearch(),this.matchesNoteFilter(t)||(this.noteFilter="all"),this.open(t))},this.onSettle=t=>{this.flush(),t.detail?.wait?.(this.enqueue(async()=>{}))},this.onNoteChanged=t=>{const e=t.detail,i=e?.change;i?.from&&this.cur?.name===i.from&&!this.dirty?(at.delete(i.from),this.files=this.files.filter(s=>s.name!==i.from),this.mutGen++,i.to?(this.cur.name=i.to,this.cur.mtime=0,this.cur.touched=!1,this.selfNames.add(i.to),this.syncActive(),this.loadContent(this.cur)):this.closeCurrent()):this.cur?.name&&this.cur.name===e?.file&&!this.dirty&&this.loadContent(this.cur),this.loadFiles()},this.onOpenNote=t=>{const e=t.detail;!e?.file||!/^(?!\.)[^/\\\0]+\.md$/.test(e.file)||(e.ack?.(),this.clearSearch(),this.matchesNoteFilter(e.file)||(this.noteFilter="all"),this.open(e.file))}}get sidebarMaxWidth(){return Math.max(192,Math.min(480,this.clientWidth-328))}saveSidebar(){try{localStorage.setItem(wl,this.sidebarHidden?"1":"0"),localStorage.setItem($l,String(this.sidebarWidth))}catch{}}async loadBlogStatus(){try{const t=await this.api("GET","/api/notes/blog/status");this.blogEnabled=t.enabled,this.blogConnected=t.connected,t.connected&&Date.now()-t.lastSync>6e4&&this.syncBlogLibrary(!0)}catch{}}async syncBlogLibrary(t=!1){if(!this.syncingBlog){this.syncingBlog=!0;try{this.flush(),await this.queue;const e=await this.api("POST","/api/notes/blog/sync",{activeName:this.cur?.name});await this.loadFiles(),(!t||e.conflicts)&&this.showToast(e.conflicts?`${e.conflicts} article(s) have changes on both sides`:`Blog synced: ${e.imported} imported, ${e.updated} updated`)}catch(e){this.showToast(ct(e))}finally{this.syncingBlog=!1}}}async savedNote(){const t=this.cur;if(this.flush(),await this.queue,!t?.name||t===this.cur&&this.dirty)throw new Error("Save a note with a title and content first.");return t}async blogAction(t){if(!(this.blogBusy||this.tagSaving||this.uploading)){this.blogBusy=!0;try{const e=await this.savedNote(),i=await this.api("POST",`/api/notes/blog/${t==="save-draft"?"publish":t}`,{name:e.name,published:t!=="save-draft"});e===this.cur&&(this.activeBlog=i.blog,this.blogLocalDirty=this.dirty||i.blog.dirty),t==="pull"&&e===this.cur&&(at.delete(e.name),await this.loadContent(e)),await this.loadFiles(),this.showToast(t==="publish"&&i.blog.kind==="about"?"About page updated on serdarsalim.com":t==="publish"?"Published to blog":t==="save-draft"?"Draft saved to blog":t==="unpublish"?"Unpublished from blog":"Latest blog version pulled. Any local edits were kept as a separate note.")}catch(e){this.showToast(ct(e))}finally{this.blogBusy=!1}}}async saveTags(t){if(!this.tagSaving){this.tagSaving=!0;try{await this.enqueue(async()=>{});const e=await this.savedNote(),i=await this.enqueue(()=>this.api("PATCH","/api/notes/blog/tags",{name:e.name,categories:t}));e===this.cur&&(this.activeBlog=i.blog),this.loadFiles()}catch(e){this.showToast(ct(e))}finally{this.tagSaving=!1}}}async openTags(t=!1){try{this.allBlogTags=(await this.api("GET","/api/notes/blog/tags")).tags}catch{this.allBlogTags=[]}this.isConnected&&(this.tbMenu=t?"manage-tags":"tags")}async renameTag(t,e){if(e=e.trim(),!(!e||e===t)&&!this.blogBusy){this.blogBusy=!0;try{const i=await this.api("POST","/api/notes/blog/rename-tag",{from:t,to:e});await this.loadFiles(),this.allBlogTags=(await this.api("GET","/api/notes/blog/tags")).tags,this.showToast(i.failed?`${i.updated} articles updated; ${i.failed} could not be updated`:"Tag renamed across the blog")}catch(i){this.showToast(ct(i))}finally{this.blogBusy=!1}}}async confirmBlogDelete(){const t=this.blogDeleteName;if(!(!t||this.blogBusy)){this.blogBusy=!0;try{await this.api("POST","/api/notes/blog/delete",{name:t,confirm:!0}),this.blogDeleteName=null,this.trashNote(t),this.cur?.name===t&&(this.activeBlog=null),this.showToast("Article deleted from the blog")}catch(e){this.showToast(ct(e))}finally{this.blogBusy=!1}}}matchesNoteFilter(t){return this.noteFilter==="all"||!!this.files.find(e=>e.name===t)?.blog?.published}openRowMenu(t,e){t.preventDefault(),t.stopPropagation(),this.closeToolbar();const s=t.currentTarget.closest("[data-drop-row]")?.querySelector("button");if(!s)return;const n=s.getBoundingClientRect();this.rowMenuName=e,this.rowMenuPoint="clientX"in t&&(t.clientX||t.clientY)?{x:t.clientX,y:t.clientY}:{x:n.left+16,y:n.top+24},this.tbTrigger=s,this.tbMenu="row",this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}openDraftMenu(t){const e=this.querySelector('[data-notes-header] [aria-label="Note actions"]');e&&(t.preventDefault(),this.rowMenuPoint={x:t.clientX,y:t.clientY},this.tbTrigger=e,this.tbMenu="more")}async noteMarkdown(t){return await this.queue,t=this.renamed.get(t)??t,this.cur?.name===t&&this.cur.loaded&&this.editor?$o(this.editor):(await this.api("GET",`/api/notes/files/${encodeURIComponent(t)}`)).content}async duplicateNote(t){if(!this.duplicating){this.duplicating=!0;try{const e=await this.noteMarkdown(t),i=xl(e,"(copy)"),s=await this.enqueue(()=>this.api("POST","/api/notes/files",{content:i}));this.selfNames.add(s.name),at.set(s.name,i,s.version),this.mutGen++,await this.loadFiles(),this.open(s.name),this.showToast("Note duplicated")}catch(e){this.error=ct(e)}finally{this.duplicating=!1}}}async copyNote(t){try{await navigator.clipboard.writeText(await this.noteMarkdown(t)),this.showToast("Note copied")}catch{this.showToast("Could not copy note")}}paintToolbarPortal(){if(!this.tbMenu||!this.tbTrigger?.isConnected||!this.editor){this.toolbarPortal&&(ut(d,this.toolbarPortal),this.toolbarPortal.remove(),this.toolbarPortal=null);return}this.toolbarPortal||(this.toolbarPortal=document.createElement("div"),this.toolbarPortal.className="fixed z-[100] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",this.toolbarPortal.id="notes-toolbar-menu",this.toolbarPortal.setAttribute("role","dialog"),document.body.appendChild(this.toolbarPortal)),this.toolbarPortal.setAttribute("role",this.tbMenu==="row"?"menu":"dialog"),this.toolbarPortal.setAttribute("aria-label",{format:"Text formatting",list:"Lists",more:"Note actions",shortcuts:"Keyboard shortcuts",row:"Note actions",tags:"Article tags","manage-tags":"Manage blog tags","featured-image":"Featured image"}[this.tbMenu]),this.toolbarPortal.style.fontFamily=getComputedStyle(this).fontFamily,this.toolbarPortal.style.width=`${Math.min(272,window.innerWidth-16)}px`,this.toolbarPortal.style.maxHeight=`${window.innerHeight-16}px`,ut(this.renderToolbarMenu(),this.toolbarPortal);const t=this.tbTrigger.getBoundingClientRect(),e=this.toolbarPortal.getBoundingClientRect(),i=this.rowMenuPoint&&(this.tbMenu==="row"||this.tbMenu==="more"),s=i?this.rowMenuPoint.x:t.left;this.toolbarPortal.style.left=`${Math.max(8,Math.min(s,window.innerWidth-e.width-8))}px`;const n=i?this.rowMenuPoint.y:t.bottom+6+e.height>window.innerHeight-8?t.top-e.height-6:t.bottom+6;this.toolbarPortal.style.top=`${Math.max(8,Math.min(n,window.innerHeight-e.height-8))}px`}focusNotesSearch(){this.closeToolbar(),this.wide?(this.sidebarHidden=!1,this.saveSidebar()):this.view="list",this.updateComplete.then(()=>{const t=this.querySelector("[data-notes-search]");t?.focus(),t?.select()})}setTextStep(t){this.textStep=Math.max(0,Math.min(dn.length-1,t)),this.style.setProperty("--notes-scale",String(dn[this.textStep]));try{localStorage.setItem(Wd,String(this.textStep))}catch{}}connectedCallback(){super.connectedCallback(),this.style.setProperty("--notes-scale",String(dn[this.textStep]));try{this.sidebarHidden=localStorage.getItem(wl)==="1";const t=Number(localStorage.getItem($l));Number.isFinite(t)&&t>=192&&(this.sidebarWidth=Math.min(480,t))}catch{}this.resizeObs=new ResizeObserver(()=>{this.onSidebarCancel();const t=this.clientWidth>=lg;t!==this.wide?this.wide=t:this.requestUpdate()}),this.resizeObs.observe(this),this.loadFiles(),this.loadBlogStatus(),this.pollTimer=setInterval(()=>{document.hidden||this.loadFiles()},4e3),window.addEventListener("pointerdown",this.onDocDown,!0),window.addEventListener("keydown",this.onKey,!0),document.addEventListener("visibilitychange",this.onVisibility),document.addEventListener("scroll",this.onToolbarScroll,!0),window.addEventListener("resize",this.closeToolbar),window.addEventListener("mana:notes-settle",this.onSettle),window.addEventListener("mana:note-changed",this.onNoteChanged),window.addEventListener("mana:open-note",this.onOpenNote),window.addEventListener("hashchange",this.onNoteHash)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("mana:notes-settle",this.onSettle),window.removeEventListener("mana:note-changed",this.onNoteChanged),window.removeEventListener("mana:open-note",this.onOpenNote),window.removeEventListener("hashchange",this.onNoteHash),window.removeEventListener("pointerdown",this.onDocDown,!0),window.removeEventListener("keydown",this.onKey,!0),document.removeEventListener("visibilitychange",this.onVisibility),document.removeEventListener("scroll",this.onToolbarScroll,!0),window.removeEventListener("resize",this.closeToolbar),this.tbMenu=null,this.paintToolbarPortal(),this.resizeObs?.disconnect(),this.onSidebarCancel(),this.pollTimer&&clearInterval(this.pollTimer),this.searchTimer&&clearTimeout(this.searchTimer),this.toastTimer&&clearTimeout(this.toastTimer),this.closeMedia(),this.leave(),this.editor?.destroy(),this.editor=void 0}get holdReload(){return this.dirty||this.pending>0||(this.editor?.isFocused??!1)}async api(t,e,i){const s=await fetch(e,{method:t,credentials:"include",headers:i===void 0?void 0:{"content-type":"application/json"},body:i===void 0?void 0:JSON.stringify(i)});if(!s.ok){const n=await s.json().catch(()=>({}));throw new Error(n.error||`Request failed (${s.status})`)}return await s.json()}enqueue(t){const e=this.queue.then(t);return this.queue=e.catch(()=>{}),e}async loadFiles(){if(this.dragName)return;const t=this.mutGen;try{const e=await this.api("GET","/api/notes/files");if(t!==this.mutGen)return;this.pollFailed&&(this.pollFailed=!1,this.error=null);const i=new Set(this.files.map(r=>r.name));if(this.files=e.files,at.keepOnly(new Set(e.files.map(r=>r.name))),this.trashCount=e.trashCount??0,this.cur?.name&&(this.activeBlog=this.files.find(r=>r.name===this.cur.name)?.blog??null,!this.dirty&&!this.pending&&(this.blogLocalDirty=!!this.activeBlog?.dirty)),!this.initialized){this.initialized=!0;const r=ea(location.hash);!this.cur&&r&&e.files.some(l=>l.name===r)?this.open(r):this.wide&&!this.cur&&e.files[0]&&this.open(e.files[0].name);return}const s=e.files.filter(r=>!i.has(r.name)&&!this.selfNames.has(r.name));if(s.length&&!this.holdReload&&!this.syncingBlog){const r=s.reduce((l,c)=>c.modifiedAt>l.modifiedAt?c:l);this.open(r.name);return}const n=this.cur;if(!n?.name||this.holdReload)return;const o=e.files.find(r=>r.name===n.name);o?o.modifiedAt>n.mtime&&this.loadContent(n):this.closeCurrent()}catch(e){this.error=ct(e),this.pollFailed=!0}}async loadContent(t){if(t.name)try{const e=await this.api("GET",`/api/notes/files/${encodeURIComponent(t.name)}`),i=at.get(t.name);if(i?.unsaved&&e.version&&i.content!==e.content){if(t!==this.cur||!this.editor||this.dirty)return;this.error=null,t.mtime=e.modifiedAt??0,i.version===e.version?(t.version=e.version,t.loaded&&t.shown===i.content&&this.onEdit()):(await this.enqueue(()=>this.onSaveRefused(t,i.content,{content:e.content,version:e.version,modifiedAt:e.modifiedAt??0})),t===this.cur&&this.editor&&!this.dirty&&(t.shown!==e.content&&(Ji(this.editor,e.content),t.shown=e.content),t.loaded=!0,this.setEditable(!0)));return}if(at.set(t.name,e.content,e.version),t!==this.cur||!this.editor||this.dirty)return;t.mtime=e.modifiedAt??0,t.version=e.version,this.error=null,t.loaded&&t.shown===e.content||(Ji(this.editor,e.content),t.shown=e.content),t.loaded=!0,this.setEditable(!0)}catch(e){this.error=ct(e)}}open(t){if(this.trashOpen=!1,this.activeBlog=this.files.find(i=>i.name===t)?.blog??null,this.blogLocalDirty=!!this.activeBlog?.dirty,this.cur?.name===t){this.view="note";return}this.leave(),t.replace(/\.md$/,""),window.dispatchEvent(new CustomEvent("mana:note-opened",{detail:{name:t}}));const e={name:t,mtime:0,touched:!1,loaded:!1};this.cur=e,this.syncActive(),this.view="note",this.dirty=!1,this.showCached(e),this.loadContent(e)}showCached(t){const e=this.editor;if(!e||!t.name)return;const i=at.get(t.name);!i&&!at.isReady&&at.ready.then(()=>{t===this.cur&&!t.loaded&&at.get(t.name)&&this.showCached(t)}),Ji(e,i?.content??""),t.shown=i?.content,t.version=i?.version,t.loaded=i!=null&&!!i.version,this.setEditable(t.loaded)}newNote(){this.activeBlog=null,this.blogLocalDirty=!1,this.noteFilter="all";const t=this.editor;t&&(this.trashOpen=!1,this.clearSearch(),this.cur&&!this.cur.name&&ko(t)||(this.leave(),this.cur={name:null,mtime:0,touched:!1,loaded:!0},this.syncActive(),rg(t),this.setEditable(!0),this.dirty=!1),this.view="note",this.updateComplete.then(()=>this.editor?.commands.focus("start")))}setEditable(t){this.editor?.setEditable(t,!1)}closeCurrent(){this.saveTimer&&clearTimeout(this.saveTimer),this.dirty=!1,this.cur=null,this.syncActive(),this.editor&&Ji(this.editor,""),this.wide&&this.files[0]?this.open(this.files[0].name):this.view="list"}back(){this.leave(),this.view="list"}syncActive(){this.activeName=this.cur?.name??null,this.isDraft=!!this.cur&&!this.cur.name,this.updateViewContext()}onEdit(){this.activeBlog?.url&&(this.blogLocalDirty=!0),this.cur||(this.cur={name:null,mtime:0,touched:!1,loaded:!0},this.syncActive()),this.cur.touched=!0,this.dirty=!0,this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.flush(),900)}flush(){this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=void 0);const t=this.cur,e=this.editor;if(!t||!e||!this.dirty)return;this.dirty=!1;const i=$o(e).replace(/\n*$/,`
`),s=ko(e);t.name&&at.set(t.name,i,t.version,!0);const n=t.epoch??0;this.pending++,this.enqueue(async()=>{try{if((t.epoch??0)!==n)return;if(t.name){const o=await this.putNote(t.name,i,t.version);if(!o.ok){await this.onSaveRefused(t,i,o);return}t.mtime=o.modifiedAt,t.version=o.version,t.shown=i;const r=at.get(t.name);r?.unsaved&&r.content!==i?at.set(t.name,r.content,o.version,!0):at.set(t.name,i,o.version)}else{if(s)return;const o=await this.api("POST","/api/notes/files",{content:i});t.name=o.name,t.mtime=o.modifiedAt,t.version=o.version,this.selfNames.add(o.name),at.set(o.name,i,o.version),t===this.cur&&this.syncActive(),this.mutGen++,this.loadFiles()}this.error=null}catch(o){t===this.cur&&(this.dirty=!0),this.error=ct(o)}finally{this.pending--}})}async putNote(t,e,i){const s=await fetch(`/api/notes/files/${encodeURIComponent(t)}`,{method:"PUT",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify(i?{content:e,baseVersion:i}:{content:e})}),n=await s.json().catch(()=>({}));if(s.status===409&&typeof n.content=="string"&&n.version)return{ok:!1,content:n.content,version:n.version,modifiedAt:n.modifiedAt??0};if(!s.ok)throw new Error(n.error||`Request failed (${s.status})`);return{ok:!0,version:n.version,modifiedAt:n.modifiedAt??0}}async onSaveRefused(t,e,i){const s=t.name,n=this.editor,o=!!n&&t===this.cur&&t.loaded;o&&n.setEditable(!1,!1);try{const r=o?$o(n).replace(/\n*$/,`
`):e;if(r!==i.content){const l=xl(r,"(conflict copy)"),c=await this.api("POST","/api/notes/files",{content:l});this.selfNames.add(c.name),at.set(c.name,l,c.version),this.mutGen++,this.loadFiles(),this.showToast("This note changed elsewhere. Your version is saved as a conflict copy.")}t.epoch=(t.epoch??0)+1,t.version=i.version,t.mtime=i.modifiedAt,at.set(s,i.content,i.version),o&&t===this.cur&&(this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=void 0),this.dirty=!1,Ji(n,i.content),t.shown=i.content)}finally{o&&t===this.cur&&this.setEditable(!0)}}leave(){const t=this.cur,e=this.editor;if(t&&e){this.flush();const i=t.loaded&&ko(e),s=t.touched;t.touched=!1,i?this.enqueue(async()=>{if(t.name){try{await this.api("DELETE",`/api/notes/files/${encodeURIComponent(t.name)}?ifEmpty=1`),at.delete(t.name)}catch(n){this.error=ct(n)}this.mutGen++,this.loadFiles()}}):s&&this.queueRetitle(t)}this.cur=null,this.syncActive()}queueRetitle(t){this.enqueue(async()=>{if(!t.name)return;const e=t.name;try{const i=await this.api("POST","/api/notes/retitle",{name:e});if(i.name===e)return;t.name=i.name,this.selfNames.add(i.name),this.renamed.set(e,i.name),at.move(e,i.name),t===this.cur&&this.syncActive(),this.mutGen++,this.loadFiles()}catch(i){this.error=ct(i)}})}get pinnedNames(){return this.files.filter(t=>t.pinned).map(t=>t.name)}togglePin(t){const e=this.files.find(s=>s.name===t);if(!e)return;e.pinned||(this.pinnedCollapsed=!1);const i=this.pinnedNames.filter(s=>s!==t);this.setPins(e.pinned?i:[t,...i])}setPins(t){const e=new Map(this.files.map(n=>[n.name,n])),i=t.map(n=>e.get(n)).filter(n=>!!n).map(n=>({...n,pinned:!0})),s=this.files.filter(n=>!t.includes(n.name)).map(n=>({...n,pinned:!1})).sort((n,o)=>o.modifiedAt-n.modifiedAt);this.files=[...i,...s],this.mutGen++,this.enqueue(async()=>{try{await this.api("PUT","/api/notes/pins",{order:t.map(n=>this.renamed.get(n)??n)})}catch(n){this.error=ct(n)}this.mutGen++,this.loadFiles()})}onRowPointerDown(t,e){if(t.button!==0)return;const i=t.clientX,s=t.clientY,n=t.pointerType==="touch";let o=!1;const r=()=>{o=!0,this.dragName=e,this.pinnedCollapsed=!1,this.suppressClick=!0,n&&navigator.vibrate?.(10)},l=n?setTimeout(r,350):void 0,c=b=>{o&&b.preventDefault()},u=b=>{if(!o){if(Math.hypot(b.clientX-i,b.clientY-s)<6)return;if(n){f();return}r()}this.trackDrop(b.clientY)},p=()=>{const b=o;f(),b&&this.drop()},g=()=>{f(),this.dragName=null,this.dropAt=null,this.suppressClick=!1},f=()=>{l&&clearTimeout(l),window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",g),window.removeEventListener("touchmove",c)};window.addEventListener("pointermove",u),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",g),window.addEventListener("touchmove",c,{passive:!1})}trackDrop(t){let e=null;for(const i of this.querySelectorAll("[data-drop-row]")){const s=i.getBoundingClientRect();if(!(t<s.top||t>s.bottom)){e={name:i.dataset.dropRow||null,pos:t<s.top+s.height/2?"before":"after"};break}}(e?.name!==this.dropAt?.name||e?.pos!==this.dropAt?.pos)&&(this.dropAt=e)}drop(){const t=this.dragName,e=this.dropAt;if(this.dragName=null,this.dropAt=null,setTimeout(()=>{this.suppressClick=!1},0),!t)return;const i=this.pinnedNames;if(e&&(e.name===null||i.includes(e.name))){if(e.name===t)return;const s=i.filter(o=>o!==t);let n=e.name===null?s.length:s.indexOf(e.name)+(e.pos==="after"?1:0);n<0&&(n=s.length),s.splice(n,0,t),this.setPins(s)}else i.includes(t)&&this.setPins(i.filter(s=>s!==t))}trashNote(t){if(oi(t,this.files.find(e=>e.name===t)?.blog)){this.showToast("This note is your website's About page, so it can't be deleted.");return}if(this.cur?.name===t){this.trashCurrent();return}this.files=this.files.filter(e=>e.name!==t),this.mutGen++,this.enqueue(()=>this.doTrash(this.renamed.get(t)??t))}trashCurrent(){const t=this.cur;if(t){if(oi(t.name,this.activeBlog)){this.showToast("This note is your website's About page, so it can't be deleted.");return}this.flush(),t.name&&(this.files=this.files.filter(e=>e.name!==t.name)),this.mutGen++,this.closeCurrent(),this.enqueue(async()=>{t.name&&await this.doTrash(t.name)})}}async doTrash(t){try{const e=await this.api("DELETE",`/api/notes/files/${encodeURIComponent(t)}`);at.delete(t);const i=e.trashed;i&&this.showToast("Moved to Recently deleted",()=>void this.restore(i))}catch(e){this.error=ct(e)}this.mutGen++,this.loadFiles()}async restore(t){this.toast=null;try{const e=await this.enqueue(()=>this.api("POST","/api/notes/restore",{name:t}));this.selfNames.add(e.name),this.mutGen++,await this.loadFiles(),this.open(e.name)}catch(e){this.error=ct(e)}}async openTrash(){this.clearSearch(),this.trashOpen=!0;try{this.trashItems=(await this.api("GET","/api/notes/trash")).items}catch(t){this.error=ct(t)}}showToast(t,e){this.toast={text:t,undo:e},this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null},6e3)}onSearchInput(t){if(this.searchQ=t,this.trashOpen=!1,t.trim()&&this.wide&&this.sidebarHidden&&(this.sidebarHidden=!1,this.saveSidebar()),this.searchTimer&&clearTimeout(this.searchTimer),!t.trim()){this.hits=null;return}this.searchTimer=setTimeout(()=>{this.runSearch(t)},180)}async runSearch(t){try{const e=await this.api("GET",`/api/notes/search?q=${encodeURIComponent(t)}`);t===this.searchQ&&(this.hits=e.results)}catch(e){this.error=ct(e)}}clearSearch(){this.searchTimer&&clearTimeout(this.searchTimer),this.searchQ="",this.hits=null}updateViewContext(){const t=this.cur?.name,e=t?`Note "${t}" is open in the notes pane (vault path: Notes/${t}). It's a Markdown file. Edit it with Read/Edit/Write and the cockpit re-renders live.`:this.cur?"A new note is open in the notes pane. It gets a file under Notes/ once the user has typed something.":"The notes list is open in the notes pane; no note is selected.",i=this.selectionText?` The user has selected this text: "${this.selectionText.slice(0,600)}". When they say "this" or ask to rewrite/expand/fix something, they mean the selected passage. Edit that part of the file.`:"";m.getState().setViewContext({tool:"notes",summary:e+i,note:t??null})}updated(){if(this.paintToolbarPortal(),this.hostReady||this.editor)return;const t=this.querySelector("#note-host");t&&(this.hostReady=!0,this.mountEditor(t))}async mountEditor(t){if(xi??=await tt(()=>import("./notes-editor-D5B3tLfb.js"),[]),!this.isConnected||this.editor)return;this.editor=xi.createNotesEditor({host:t,uploadImage:i=>this.uploadImage(i),onReplaceImage:i=>{this.openMedia("body",i)},onUpdate:()=>this.onEdit(),onTransaction:()=>{this.editorTick++;let i="";this.editor?.state.doc.forEach(s=>{i||(i=s.textContent.trim())}),this.liveTitle=i},onSelection:i=>{i!==this.selectionText&&(this.selectionText=i,this.updateViewContext())}});const e=this.cur;e?.name&&(this.showCached(e),this.loadContent(e))}async uploadImage(t){So??=await tt(()=>import("./notes-media-DVJdL_lT.js"),__vite__mapDeps([13,7,8,9,10,6])),this.uploading++,this.uploadPct=0;try{const e=await So.uploadMedia(t,i=>{this.uploadPct=i});return{url:e.url,alt:e.name}}catch(e){throw this.error=ct(e),e}finally{this.uploading--}}async openMedia(t="body",e=null){this.mediaReplacement?.release(),this.mediaReplacement=e,this.editor?.commands.blur(),this.mediaPurpose=t,this.mediaNote=this.cur,this.tbMenu=null;try{So??=await tt(()=>import("./notes-media-DVJdL_lT.js"),__vite__mapDeps([13,7,8,9,10,6]))}catch(i){this.closeMedia(),this.error=ct(i);return}this.mediaOpen=!0}closeMedia(){this.mediaOpen=!1,this.mediaReplacement?.release(),this.mediaReplacement=null}onMediaInsert(t){const e=this.mediaReplacement;if(this.mediaReplacement=null,this.mediaOpen=!1,this.mediaNote!==this.cur||!this.cur?.loaded){e?.release();return}if(this.mediaPurpose==="featured"){this.saveFeaturedImage(t.url);return}if(!this.editor){e?.release();return}const i=t.credit?{type:"paragraph",content:[{type:"text",text:"Photo: ",marks:[{type:"italic"}]},{type:"text",text:t.credit.name,marks:[{type:"italic"},{type:"link",attrs:{href:t.credit.url}}]},{type:"text",text:" on ",marks:[{type:"italic"}]},{type:"text",text:"Pexels",marks:[{type:"italic"},{type:"link",attrs:{href:t.credit.page}}]}]}:void 0;if(e){e.replace({src:t.url,alt:t.name},i)||(this.error="The original image is no longer available. Select an image and try again.");return}const s=this.editor.chain().focus().setImage({src:t.url,alt:t.name});i&&s.insertContent(i),s.run()}async saveFeaturedImage(t){if(!(this.blogBusy||this.tagSaving)){this.tagSaving=!0;try{const e=await this.savedNote(),i=await this.api("PATCH","/api/notes/blog/featured-image",{name:e.name,source:t});e===this.cur&&(this.activeBlog=i.blog),await this.loadFiles(),this.showToast(t?"Featured image selected. Publish or update the blog post to apply it.":"Featured image removed. The first image in the note will be used.")}catch(e){this.showToast(ct(e))}finally{this.tagSaving=!1}}}toggleSidebar(){this.sidebarHidden=!this.sidebarHidden,this.saveSidebar()}bucket(t){const e=t*1e3,i=new Date,s=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime();if(e>=s)return"Today";if(e>=s-To)return"Yesterday";if(e>=s-7*To)return"Previous 7 days";if(e>=s-30*To)return"Previous 30 days";const n=new Date(e);return n.getFullYear()===i.getFullYear()?n.toLocaleDateString("en-GB",{month:"long"}):String(n.getFullYear())}dateLabel(t){const e=new Date(t*1e3),i=e.getFullYear()!==new Date().getFullYear();return e.toLocaleDateString("en-GB",{day:"numeric",month:"short",...i?{year:"numeric"}:{}})}mark(t){const e=this.searchQ.trim().split(/\s+/).filter(Boolean).map(ug);return e.length?t.split(new RegExp(`(${e.join("|")})`,"gi")).map((i,s)=>s%2?a`<mark class="bg-accent-soft text-ink rounded-sm">${i}</mark>`:i):t}renderSearch(){const t=this.searchQ.trim();return a`
      <label class="flex items-center gap-1.5 ${this.wide?"w-44 min-w-[7.5rem] shrink":"flex-1 min-w-0"} h-8 px-3 rounded-full border border-line bg-hover text-muted transition-colors focus-within:bg-surface focus-within:border-accent">
        ${Z("search","w-3.5 h-3.5 shrink-0")}
        <input data-notes-search type="text" placeholder=${this.noteFilter==="published"?"Search published":"Search"} aria-label="Search notes" title=${`Search notes (${Lt}Shift+F)`} .value=${this.searchQ}
          class="flex-1 min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          @input=${e=>this.onSearchInput(e.target.value)}
          @keydown=${e=>{e.key==="Escape"&&this.clearSearch(),e.key==="Enter"&&this.hits?.[0]&&this.open(this.hits[0].name)}} />
        ${t?a`<button type="button" title="Clear search" aria-label="Clear search" class="shrink-0 text-muted hover:text-ink"
          @click=${()=>this.clearSearch()}>${Z("x","w-3.5 h-3.5")}</button>`:d}
      </label>`}renderSidebar(){const t=this.searchQ.trim(),e=this.files.filter(s=>this.matchesNoteFilter(s.name)).length,i=this.hits?.filter(s=>this.matchesNoteFilter(s.name)).length;return a`
      ${this.wide?d:a`<div class="flex items-center px-3 pt-3 shrink-0">${this.renderSearch()}</div>`}
      <div class="flex items-center gap-1.5 pl-4 pr-3 pt-3 pb-2 shrink-0">
        ${""}
        <div class="flex-1 min-w-0 flex items-center gap-1.5">
          <div class="text-sm font-semibold text-ink truncate">${t?"Search":this.noteFilter==="published"?"Published":"Notes"}</div>
          ${t&&i===void 0?a`<span class="shrink-0 text-xs text-muted" role="status">Searching…</span>`:a`<span class="shrink-0 text-[11px] text-muted px-1.5 py-0.5 rounded-full leading-none tabular-nums" style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
                role=${t?"status":d} aria-label=${t?`Found ${i} ${i===1?"note":"notes"}`:`${e} ${e===1?"note":"notes"}`}>${t?i:e}</span>`}
        </div>
        ${""}
        ${this.blogEnabled?a`<button type="button" aria-pressed=${this.noteFilter==="published"}
            title=${this.noteFilter==="published"?"Show all notes":"Show only published articles"} aria-label="Only published articles"
            class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg ${this.noteFilter==="published"?"bg-accent-soft text-accent":"text-muted hover:text-ink hover:bg-hover"}"
            @click=${()=>{this.noteFilter=this.noteFilter==="published"?"all":"published",this.clearSearch()}}>${Z("globe")}</button>`:d}
        ${""}
        ${this.wide?d:Zi("square-pen",Co,()=>this.newNote(),"text-accent")}
        ${""}
        ${this.wide?Zi("layout-sidebar","Hide notes list",()=>this.toggleSidebar()):d}
      </div>
      <div class="notes-list-scroll flex-1 min-h-0 overflow-y-auto px-2 pb-2" style="scrollbar-gutter:stable;">
        ${this.trashOpen?this.renderTrash():t?this.renderHits():this.renderList()}
      </div>
      ${!this.trashOpen&&this.trashCount?a`
        <button type="button" class="flex items-center gap-2 mx-2 mb-2 px-3 py-2 rounded-lg text-xs text-muted hover:text-ink hover:bg-hover shrink-0"
          @click=${()=>void this.openTrash()}>
          ${Z("trash-2","w-3.5 h-3.5")} Recently deleted <span class="ml-auto">${this.trashCount}</span>
        </button>`:d}`}groupLabel(t,e=!1){return e?a`<button type="button" class="notes-group-heading flex items-center justify-between w-full text-left" aria-expanded=${!this.pinnedCollapsed}
          @click=${()=>{this.pinnedCollapsed=!this.pinnedCollapsed}}><span>${t}</span>${Z(this.pinnedCollapsed?"chevron-right":"chevron-down","w-3.5 h-3.5 text-muted")}</button>`:a`<h3 class="notes-group-heading">${t}</h3>`}renderList(){if(!this.files.length&&!this.isDraft)return this.initialized?a`<div class="px-3 py-8 text-center text-sm text-muted">No notes yet</div>`:d;const t=[];for(const i of this.files.filter(s=>this.matchesNoteFilter(s.name))){const s=i.pinned?"Pinned":"",n=t[t.length-1];n?.label===s?n.items.push(i):t.push({label:s,items:[i]})}const e=this.files.find(i=>i.name===this.dragName);return a`
      ${e&&!e.pinned&&!t.some(i=>i.label==="Pinned")?a`
        <div data-drop-row=""
          class="mx-1 mt-2 px-3 py-3 rounded-lg border-2 border-dashed text-xs text-center ${this.dropAt?.name===null?"border-accent text-accent":"border-line text-muted"}">
          Drop here to pin</div>`:d}
      ${this.isDraft?a`
        <div class="px-3 py-2 mt-1 rounded-lg bg-accent-soft" @contextmenu=${i=>this.openDraftMenu(i)}>
          <div class="text-sm font-semibold text-ink leading-snug line-clamp-2 break-words">${this.liveTitle||"New note"}</div>
          <div class="mt-0.5 text-xs text-muted">Now</div>
        </div>`:d}
      ${t.map(i=>a`<section class="notes-list-group">${i.label?this.groupLabel(i.label,i.label==="Pinned"):d}${i.label==="Pinned"&&this.pinnedCollapsed?d:i.items.map(s=>this.renderRow(s))}</section>`)}`}onRowArrow(t){if(t.key!=="ArrowDown"&&t.key!=="ArrowUp"||t.altKey||t.metaKey||t.ctrlKey||t.shiftKey)return;const e=[...this.querySelectorAll("#notes-list .notes-list-row")],i=e[e.indexOf(t.currentTarget)+(t.key==="ArrowDown"?1:-1)];t.preventDefault(),i&&(i.focus(),i.scrollIntoView({block:"nearest"}),i.click())}renderRow(t){const e=t.name===this.activeName,i=(e?this.liveTitle:"")||t.title||"Untitled",s=this.dragName&&t.pinned&&this.dropAt?.name===t.name&&this.dragName!==t.name?`box-shadow: inset 0 ${this.dropAt.pos==="before"?"2px":"-2px"} 0 var(--accent);`:"";return a`
      <div class="group relative select-none rounded-lg ${this.dragName===t.name?"opacity-40":""}"
        style="-webkit-touch-callout:none;${s}"
        data-drop-row=${t.name}
        @contextmenu=${n=>this.openRowMenu(n,t.name)}
        @pointerdown=${n=>this.onRowPointerDown(n,t.name)}>
        <button type="button" class="notes-list-row w-full text-left rounded-lg ${e?"bg-accent-soft":"hover:bg-hover"}"
          aria-current=${e?"true":d}
          @keydown=${n=>{n.key==="ContextMenu"||n.shiftKey&&n.key==="F10"?this.openRowMenu(n,t.name):this.onRowArrow(n)}}
          @click=${n=>{this.suppressClick||(n.currentTarget.focus({preventScroll:!0}),this.open(t.name))}}>
          <div class="notes-list-title flex items-center gap-1.5 min-w-0"><span class="truncate">${i}</span>${oi(t.name,t.blog)?a`<span class="shrink-0 text-accent" title=${kl}>${Z("star","w-3 h-3")}</span>`:t.blog?.url?a`<span class="shrink-0 ${t.blog.published?"text-nsc-green":"text-muted"}" title=${t.blog.published?"Published on blog":"Blog draft"}>${Z("globe","w-3 h-3")}</span>`:d}</div>
          <div class="notes-list-preview flex gap-2 min-w-0">
            <span class="shrink-0">${this.dateLabel(t.modifiedAt)}</span>
            <span class="truncate">${t.preview||"No additional text"}</span>
          </div>
        </button>
        <button type="button" aria-label=${`Actions for ${i}`} title="Note actions"
          class="notes-row-menu absolute right-1 top-2 flex items-center justify-center w-7 h-7 rounded-md bg-surface text-muted hover:text-ink hover:bg-hover opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
          @pointerdown=${n=>n.stopPropagation()}
          @click=${n=>this.openRowMenu(n,t.name)}>${Z("ellipsis","w-4 h-4")}</button>
      </div>`}renderHits(){return this.hits===null?a`<div class="px-3 py-6 text-center text-xs text-muted">Searching…</div>`:this.hits.length?a`
      ${this.hits.filter(t=>this.matchesNoteFilter(t.name)).map(t=>a`
        <button type="button" class="w-full text-left px-3 py-2 rounded-lg ${t.name===this.activeName?"bg-accent-soft":"hover:bg-hover"}"
          @click=${()=>this.open(t.name)}>
          <div class="text-sm font-semibold text-ink leading-snug line-clamp-2 break-words">${this.mark(t.title||"Untitled")}</div>
          ${t.snippet?a`<div class="mt-0.5 text-xs text-muted line-clamp-2 break-words">${this.mark(t.snippet)}</div>`:d}
        </button>`)}`:a`<div class="px-3 py-6 text-center text-sm text-muted">No matches</div>`}renderTrash(){return a`
      <button type="button" class="flex items-center gap-0.5 mt-1 px-2 py-1 rounded-md text-xs text-muted hover:text-ink hover:bg-hover"
        @click=${()=>{this.trashOpen=!1}}>${Z("chevron-left","w-3.5 h-3.5")} Notes</button>
      ${this.groupLabel("Recently deleted")}
      <div class="px-3 pb-2 text-xs text-muted">Deleted notes stay here for 30 days.</div>
      ${this.trashItems.length?d:a`<div class="px-3 py-6 text-center text-sm text-muted">Nothing here</div>`}
      ${this.trashItems.map(t=>a`
        <div class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-hover">
          <div class="flex-1 min-w-0">
            <div class="text-sm text-ink truncate">${t.title||"Untitled"}</div>
            <div class="text-xs text-muted">${this.dateLabel(t.deletedAt)}</div>
          </div>
          <button type="button" class="shrink-0 px-2 py-1 rounded-md text-xs font-semibold text-accent hover:bg-accent-soft"
            @click=${()=>void this.restore(t.name)}>Restore</button>
        </div>`)}`}renderNoteHeader(){return a`
      <div data-notes-header class="grid grid-cols-[minmax(0,1fr)_auto_minmax(max-content,1fr)] items-center px-2 sm:px-3 py-2 shrink-0 min-w-0">
        <div class="flex items-center justify-start min-w-0">${this.wide?this.sidebarHidden?Zi("layout-sidebar","Show notes list",()=>this.toggleSidebar()):d:a`<button type="button" aria-label="Back to notes" class="flex items-center justify-center w-8 h-8 rounded-lg text-accent hover:bg-hover shrink-0"
              @click=${()=>this.back()}>${Z("chevron-left")}</button>`}
          ${oi(this.activeName,this.activeBlog)?a`<a class="notes-blog-status text-accent" href="https://serdarsalim.com/" target="_blank" rel="noopener noreferrer"
            title=${kl} aria-label="Your website's About page. Open serdarsalim.com">
            ${Z("star","w-4 h-4")}<span class="notes-blog-status-label">${this.activeBlog?.conflict?"About page changed":this.activeBlog?.published?this.blogLocalDirty||this.activeBlog.dirty?"About page: changes not live":"Live on About page":"About page, not live yet"}</span></a>`:this.activeBlog?.url?a`<a class="notes-blog-status ${this.activeBlog.published?"text-nsc-green":"text-muted"}" href=${this.activeBlog.published?this.activeBlog.url:d} target="_blank" rel="noopener noreferrer"
            aria-label=${this.activeBlog.published?"Published. Open blog article":"Blog draft"}
            title=${this.activeBlog.conflict?"Changed on both sides. Open blog article":this.blogLocalDirty||this.activeBlog.dirty?"Unpublished changes. Open blog article":this.activeBlog.published?"Published. Open blog article":"Unpublished. Open blog article"}>
            ${Z("globe","w-4 h-4")}<span class="notes-blog-status-label">${this.activeBlog.missing?"Removed":this.activeBlog.conflict?"Blog changed":this.blogLocalDirty||this.activeBlog.dirty?"Unpublished changes":this.activeBlog.published?"Published":"Blog draft"}</span></a>`:d}
          ${""}
          ${d}
        </div>
        ${this.renderToolbar()}
        <div data-tb-root class="flex items-center justify-end gap-1 min-w-0">
          ${this.wide?d:Zi("square-pen",Co,()=>this.newNote(),"text-accent")}
          ${this.editor&&(this.activeName||this.isDraft)?this.renderToolbarTrigger("more","Note actions",Z("ellipsis")):d}
          ${this.wide?a`${Zi("square-pen",Co,()=>this.newNote(),"text-accent")}${this.renderSearch()}`:d}
        </div>
      </div>`}renderToolbarTrigger(t,e,i){return a`
      <button type="button" title=${e} aria-label=${e} aria-haspopup="dialog"
        aria-expanded=${this.tbMenu===t} aria-controls=${this.tbMenu===t?"notes-toolbar-menu":d}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-ink hover:bg-hover ${this.tbMenu===t?"bg-hover":""}"
        @pointerdown=${s=>s.preventDefault()}
        @click=${s=>{if(this.tbMenu===t){this.closeToolbar();return}this.tbTrigger=s.currentTarget,this.rowMenuPoint=null,this.tbMenu=t,s.detail===0&&this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}}>${i}</button>`}renderToolbar(){if(this.editorTick,!this.editor||!this.activeName&&!this.isDraft)return a`<div></div>`;const t=this.editor,e=(i,s,n,o=!1)=>a`
      <button type="button" title=${i} aria-label=${i} aria-pressed=${o}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-ink hover:bg-hover ${o?"bg-accent-soft text-accent":""}"
        @pointerdown=${r=>r.preventDefault()}
        @click=${()=>{this.closeToolbar(),n()}}>${Z(s)}</button>`;return a`<div data-tb-root role="toolbar" aria-label="Note tools" class="flex items-center justify-center gap-1">
      <div class="flex items-center gap-0.5 rounded-full bg-hover px-1">
        ${this.renderToolbarTrigger("format","Text formatting",a`<span class="text-lg leading-none">Aa</span>`)}
        <div class="flex items-center">
          ${e("Checklist","list-todo",()=>{t.chain().focus().toggleTaskList().run()},t.isActive("taskList"))}
          <button type="button" title="List styles" aria-label="List styles" aria-haspopup="dialog"
            aria-expanded=${this.tbMenu==="list"} aria-controls=${this.tbMenu==="list"?"notes-toolbar-menu":d}
            class="flex items-center justify-center w-4 h-8 shrink-0 rounded-md text-ink hover:bg-hover"
            @pointerdown=${i=>i.preventDefault()}
            @click=${i=>{if(this.tbMenu==="list"){this.closeToolbar();return}this.tbTrigger=i.currentTarget,this.tbMenu="list",i.detail===0&&this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}}>${Z("chevron-down","w-3 h-3")}</button>
        </div>
        ${e("Insert table","table",()=>{t.chain().focus().insertTable({rows:3,cols:3,withHeaderRow:!0}).run()})}
        ${e("Images","image",()=>void this.openMedia())}
      </div>
    </div>`}renderToolbarMenu(){const t=this.editor,e=l=>{this.closeToolbar(),l()},i=(l,c,u,p,g=!1)=>a`
      <button type="button" title=${l} aria-label=${l} aria-pressed=${u} ?disabled=${g}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-md text-sm ${u?"bg-accent-soft text-accent":"text-ink hover:bg-hover"} ${g?"opacity-30":""}"
        @pointerdown=${f=>f.preventDefault()} @click=${()=>e(p)}>${c}</button>`,s=(l,c,u,p=!1)=>a`
      <button type="button" role=${this.tbMenu==="row"?"menuitem":d} ?disabled=${p} class="flex items-center gap-3 w-full px-2 py-2 text-sm rounded-lg text-left hover:bg-hover ${p?"opacity-30":""}"
        @pointerdown=${g=>g.preventDefault()} @click=${()=>e(u)}>${Z(c)}<span>${l}</span></button>`,n=(l,c)=>a`<div class="mb-2 last:mb-0"><div class="px-1 mb-1 text-xs font-medium text-muted">${l}</div><div class="flex flex-wrap gap-1">${c}</div></div>`,o=l=>{l!=="justify"&&ag(t,l)||t.chain().focus().setTextAlign(l).run()};let r=d;if(this.tbMenu==="format"){const l=t.isActive("heading",{level:1})?1:t.isActive("heading",{level:2})?2:t.isActive("heading",{level:3})?3:0,c=t.isActive("image"),u=c?String(t.getAttributes("image").align||"center"):t.isActive({textAlign:"center"})?"center":t.isActive({textAlign:"right"})?"right":t.isActive({textAlign:"justify"})?"justify":"left",p=t.getAttributes("textStyle").color||null,g=t.getAttributes("highlight").color||null;r=a`
        ${n("Style",[0,1,2,3].map(f=>{const b=["Body","Title","Heading","Subheading"][f];return a`<button type="button" aria-label=${b} aria-pressed=${l===f}
            class="w-full text-left px-2 py-1 rounded-lg hover:bg-hover ${l===f?"bg-accent-soft text-accent":"text-ink"}"
            style=${`font-size:${[13,22,17,15][f]}px;font-weight:${f?600:400};`}
            @pointerdown=${y=>y.preventDefault()}
            @click=${()=>e(()=>{(f?t.chain().focus().setHeading({level:f}):t.chain().focus().setParagraph()).run()})}>${b}</button>`}))}
        ${n("Text",a`
          ${i("Bold (⌘B)",a`<b>B</b>`,t.isActive("bold"),()=>{t.chain().focus().toggleBold().run()})}
          ${i("Italic (⌘I)",a`<i>I</i>`,t.isActive("italic"),()=>{t.chain().focus().toggleItalic().run()})}
          ${i("Underline (⌘U)",a`<u>U</u>`,t.isActive("underline"),()=>{t.chain().focus().toggleUnderline().run()})}
          ${i("Strikethrough",a`<s>S</s>`,t.isActive("strike"),()=>{t.chain().focus().toggleStrike().run()})}`)}
        ${n("Blocks",a`
          ${i("Quote",Z("quote"),t.isActive("blockquote"),()=>{t.chain().focus().toggleBlockquote().run()})}
          ${i("Code block",Z("code"),t.isActive("codeBlock"),()=>{t.chain().focus().toggleCodeBlock().run()})}`)}
        ${n("Alignment",["left","center","right","justify"].map(f=>i(`Align ${f}`,Z(`align-${f}`),u===f,()=>o(f),c&&f==="justify")))}
        ${n("Text color",cg.map(f=>i(f.name,a`<span class="flex items-center justify-center w-5 h-5 rounded-full text-xs font-semibold ${f.v?"text-white":"text-ink"}" style=${f.v?`background:${f.v}`:""}>A</span>`,p===f.v,()=>{(f.v?t.chain().focus().setColor(f.v):t.chain().focus().unsetColor()).run()})))}
        ${n("Highlight",[null,...dg].map(f=>i(f?`${f.name} highlight`:"No highlight",a`<span class="w-5 h-5 rounded-md ${f?"":"border border-line"}" style=${f?`background:${f.v}`:""}></span>`,g===(f?.v??null),()=>{(f?t.chain().focus().setHighlight({color:f.v}):t.chain().focus().unsetHighlight()).run()})))}`}else if(this.tbMenu==="list")r=a`
        ${s("Bullet list","list",()=>{t.chain().focus().toggleBulletList().run()})}
        ${s("Numbered list","list-ordered",()=>{t.chain().focus().toggleOrderedList().run()})}
        ${s("Checklist","list-todo",()=>{t.chain().focus().toggleTaskList().run()})}`;else if(this.tbMenu==="more"){const l=this.files.some(c=>c.name===this.activeName&&c.pinned);r=a`
        ${s("Undo","undo-2",()=>{t.chain().focus().undo().run()},!t.can().undo())}
        ${s("Redo","redo-2",()=>{t.chain().focus().redo().run()},!t.can().redo())}
        ${this.activeName?s(l?"Unpin":"Pin",l?"pin-off":"pin",()=>this.togglePin(this.activeName)):d}
        ${oi(this.activeName,this.activeBlog)?a`
          ${s(this.blogBusy?"Updating…":"Update About page","star",()=>void this.blogAction("publish"),this.blogBusy||!!this.uploading||!this.blogConnected||!this.blogEnabled)}
          ${this.activeBlog?.url?s("Pull latest from website","redo-2",()=>void this.blogAction("pull"),this.blogBusy):d}`:this.blogEnabled?a`
          ${s(this.blogBusy?"Publishing…":this.activeBlog?.published?"Update blog post":"Publish to blog","globe",()=>{this.activeBlog?.published?this.blogAction("publish"):this.publishConfirm=this.liveTitle||this.files.find(c=>c.name===this.activeName)?.title||"this note"},this.blogBusy||this.tagSaving||!!this.uploading||!this.blogConnected)}
          ${this.activeBlog?.published?d:s("Save draft to blog","file-text",()=>void this.blogAction("save-draft"),this.blogBusy||this.tagSaving||!!this.uploading||!this.blogConnected)}
          ${s("Featured image","image",()=>{this.tbMenu="featured-image"},this.blogBusy||this.tagSaving)}
          ${this.activeBlog?.url?a`
            ${this.activeBlog.published?s("Unpublish from blog","eye-off",()=>void this.blogAction("unpublish"),this.blogBusy):d}
            ${s("Pull latest from blog","redo-2",()=>void this.blogAction("pull"),this.blogBusy)}
            ${s("Delete article from blog","trash-2",()=>{this.blogDeleteName=this.activeName})}`:d}`:d}
        ${!this.activeBlog?.url&&!oi(this.activeName,this.activeBlog)?s("Delete note","trash-2",()=>this.trashCurrent()):d}
        ${s("Keyboard shortcuts","type",()=>{this.tbMenu="shortcuts"})}`}if(this.tbMenu==="row"&&this.rowMenuName){const l=this.renamed.get(this.rowMenuName)??this.rowMenuName,c=this.files.find(u=>u.name===l);r=a`
        ${s("Open note","file-text",()=>this.open(l))}
        ${s(c?.pinned?"Unpin note":"Pin note",c?.pinned?"pin-off":"pin",()=>this.togglePin(l))}
        ${s("Duplicate note","file-text",()=>void this.duplicateNote(l),this.duplicating)}
        ${s("Copy note","file-text",()=>void this.copyNote(l))}
        ${s("New note","square-pen",()=>this.newNote())}
        ${oi(l,c?.blog)?d:c?.blog?.url?s("Delete article from blog","trash-2",()=>{this.blogDeleteName=l}):s("Delete note","trash-2",()=>this.trashNote(l))}`}if(this.tbMenu==="featured-image"){const l=this.activeBlog?.featuredImage;r=a`<div class="px-1 text-sm font-semibold mb-2">Featured image</div>
        ${l?a`<img src=${l} alt="Featured image" class="w-full rounded-lg mb-2" style="max-height:160px;object-fit:cover" />`:d}
        ${s(l?"Change image":"Choose image","image",()=>void this.openMedia("featured"),this.tagSaving||this.blogBusy)}
        ${l?s("Remove image","trash-2",()=>void this.saveFeaturedImage(""),this.tagSaving||this.blogBusy):d}
        <p class="px-1 mt-2 text-xs text-muted">Used for the blog preview and sharing. Without one, the first image in the note is used.</p>`}if(this.tbMenu==="tags"){const l=this.activeBlog?.categories??[],c=u=>{const p=u.trim();p&&!l.some(g=>g.toLocaleLowerCase()===p.toLocaleLowerCase())&&this.saveTags([...l,p])};r=a`<div class="text-sm font-semibold mb-2">Tags</div>
        <div class="flex flex-wrap gap-1 mb-2">${l.map(u=>a`<button type="button" class="px-2 py-1 rounded-full bg-accent-soft text-sm" aria-label=${`Remove tag ${u}`} ?disabled=${this.tagSaving} @click=${()=>void this.saveTags(l.filter(p=>p!==u))}>${u} ×</button>`)}</div>
        <input type="text" aria-label="Add tag" ?disabled=${this.tagSaving} placeholder="Add tag" class="w-full rounded-lg border border-line px-2 py-1.5 text-base"
          @blur=${u=>{const p=u.target;p.value.trim()&&(c(p.value),p.value="")}} @keydown=${u=>{u.key==="Enter"&&(u.preventDefault(),u.stopPropagation(),c(u.target.value),u.target.value="")}} />
        <div class="mt-2 flex flex-wrap gap-1">${this.allBlogTags.filter(u=>!l.includes(u.name)).map(u=>a`<button type="button" class="px-2 py-1 rounded-full text-sm hover:bg-hover" ?disabled=${this.tagSaving} @click=${()=>c(u.name)}>${u.name}</button>`)}</div>
        ${this.allBlogTags.length?a`<button type="button" class="mt-2 px-1 text-xs text-muted hover:text-ink" @click=${()=>{this.tbMenu="manage-tags"}}>Rename tags across articles</button>`:d}`}if(this.tbMenu==="manage-tags"&&(r=a`<div class="text-sm font-semibold mb-2">Blog tags</div>
        ${this.allBlogTags.length?this.allBlogTags.map(l=>a`<div class="flex items-center gap-2 mb-2"><input type="text" aria-label=${`Rename tag ${l.name}`} title="Rename this tag across all blog articles" class="w-full min-w-0 rounded-lg border border-line px-2 py-1 text-base" .value=${l.name} ?disabled=${this.blogBusy}
          @blur=${c=>void this.renameTag(l.name,c.target.value)} @keydown=${c=>{c.key==="Enter"&&c.target.blur(),c.key==="Escape"&&(c.target.value=l.name)}} /><span class="text-xs text-muted">${l.count}</span></div>`):a`<p class="text-sm text-muted">Add tags from an article’s actions menu.</p>`}`),this.tbMenu==="shortcuts"){const l=[["New note",`${Lt}N`],["Search notes",`${Lt}Shift+F`],["Show / hide list",`${Lt}\\`],["Save now",`${Lt}S`],["Bold / italic / underline",`${Lt}B / I / U`],["Undo",`${Lt}Z`],["Redo",`${Lt}Shift+Z`],["Checklist",`${Lt}Shift+9`],["Bullet list",`${Lt}Shift+8`],["Numbered list",`${Lt}Shift+7`],["Heading 1, 2, 3",`${Lt}Alt+1 / 2 / 3`]];r=a`<div class="px-1"><div class="text-sm font-semibold mb-2">Keyboard shortcuts</div>
        <dl class="space-y-2">${l.map(([c,u])=>a`<div class="flex items-center justify-between gap-3 text-xs"><dt>${c}</dt><dd class="shrink-0 font-mono text-muted">${u}</dd></div>`)}</dl>
      </div>`}return a`<div @keydown=${this.onToolbarMenuKey}>${r}</div>`}renderArticleMeta(){this.editorTick;const t=this.files.find(o=>o.name===this.cur?.name);if(!tg(t))return d;const e=this.editor?.state.doc,i=eg(e?e.textBetween(0,e.content.size," "," "):""),s=t?.modifiedAt||this.cur?.mtime||0,n=ig(s);return a`<div class="notes-article-meta">
      ${n?a`<time datetime=${new Date(s*1e3).toISOString()}>${n}</time><span aria-hidden="true">·</span>`:d}
      <span>${i} min read</span>
    </div>`}renderEmpty(){return a`
      <div class="h-full flex flex-col items-center justify-center gap-3">
        <div class="text-sm text-muted">${this.files.length?"Pick a note, or start a new one.":"No notes yet."}</div>
        <button type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          @click=${()=>this.newNote()}>${Z("square-pen")} New note</button>
      </div>`}render(){const t=this.activeName!==null||this.isDraft,e=this.wide?!this.sidebarHidden:this.view==="list",i=this.wide||this.view==="note";return a`
      <div class="relative flex flex-1 min-h-0 h-full ${this.dragName?"cursor-grabbing":""}">
        <aside id="notes-list" aria-label="Notes list"
          class="${e?"flex":"hidden"} flex-col min-h-0 ${this.wide?"shrink-0":"flex-1 min-w-0"}"
          style=${this.wide?`width: ${Math.min(this.sidebarWidth,this.sidebarMaxWidth)}px;`:""}>
          ${this.renderSidebar()}
        </aside>
        ${this.wide?a`<div class="notes-sidebar-divider group relative flex shrink-0 items-center justify-center w-2 cursor-col-resize select-none touch-none focus-visible:outline-2 focus-visible:outline-accent"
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
          ${this.error?a`<div class="px-4 pt-1 text-xs font-mono" style="color:#c87a3a;">notes error: ${this.error}</div>`:d}
          <div class="notes-content-scroll flex-1 min-h-0 overflow-y-auto flex flex-col">
            ${t?this.renderArticleMeta():d}
            <div id="note-host" class="flex-1 ${t?"":"hidden"}"></div>
            ${!t&&this.initialized?this.renderEmpty():d}
          </div>
        </section>
        <sc-dialog label="Publish to the blog?" .open=${this.publishConfirm!==null} @sc-hide=${()=>{this.publishConfirm=null}}>
          <p class="text-sm">“${this.publishConfirm}” will go live on the blog, its home page and RSS feed, and serdarsalim.com within a minute.</p>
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
        ${this.mediaOpen?a`
          <notes-media-library .heading=${this.mediaPurpose==="featured"?"Featured image":this.mediaReplacement?"Replace image":"Images"} .pickLabel=${this.mediaPurpose==="featured"?"Select":this.mediaReplacement?"Replace":"Insert"}
            @close=${()=>this.closeMedia()}
            @insert=${s=>this.onMediaInsert(s.detail)}></notes-media-library>`:d}
        ${this.uploading?a`
          <div class="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-surface shadow-md text-xs text-ink">
            <span class="w-3 h-3 rounded-full border-2 border-accent border-t-transparent animate-spin"></span>
            Uploading ${this.uploading>1?`${this.uploading} images`:"image"}… ${this.uploadPct}%
          </div>`:d}
        ${this.toast?a`
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 px-4 py-2 rounded-xl bg-ink text-surface text-sm shadow-lg text-center" style="max-width:calc(100% - 2rem)">
            <span>${this.toast.text}</span>
            ${this.toast.undo?a`<button type="button" class="font-semibold hover:underline" @click=${this.toast.undo}>Undo</button>`:d}
          </div>`:d}
      </div>
    `}};F([h()],L.prototype,"files",2);F([h()],L.prototype,"trashCount",2);F([h()],L.prototype,"activeName",2);F([h()],L.prototype,"isDraft",2);F([h()],L.prototype,"error",2);F([h()],L.prototype,"initialized",2);F([h()],L.prototype,"wide",2);F([h()],L.prototype,"view",2);F([h()],L.prototype,"sidebarHidden",2);F([h()],L.prototype,"sidebarWidth",2);F([h()],L.prototype,"searchQ",2);F([h()],L.prototype,"hits",2);F([h()],L.prototype,"trashOpen",2);F([h()],L.prototype,"trashItems",2);F([h()],L.prototype,"toast",2);F([h()],L.prototype,"tbMenu",2);F([h()],L.prototype,"blogEnabled",2);F([h()],L.prototype,"blogConnected",2);F([h()],L.prototype,"blogBusy",2);F([h()],L.prototype,"tagSaving",2);F([h()],L.prototype,"syncingBlog",2);F([h()],L.prototype,"activeBlog",2);F([h()],L.prototype,"blogLocalDirty",2);F([h()],L.prototype,"noteFilter",2);F([h()],L.prototype,"allBlogTags",2);F([h()],L.prototype,"blogDeleteName",2);F([h()],L.prototype,"publishConfirm",2);F([h()],L.prototype,"pinnedCollapsed",2);F([h()],L.prototype,"editorTick",2);F([h()],L.prototype,"liveTitle",2);F([h()],L.prototype,"dragName",2);F([h()],L.prototype,"dropAt",2);F([h()],L.prototype,"mediaOpen",2);F([h()],L.prototype,"uploading",2);F([h()],L.prototype,"uploadPct",2);L=F([$("companion-notes")],L);var pg=Object.getOwnPropertyDescriptor,mg=(t,e,i,s)=>{for(var n=s>1?void 0:s?pg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=r(n)||n);return n};let Sl=class extends C{render(){return a`<companion-notes class="flex flex-col flex-1 min-h-0"></companion-notes>`}};Sl=mg([$("companion-workspace")],Sl);const Kd="mana.owl.hidden",Ta="mana-owl-visibility";function fg(){try{const e=localStorage.getItem(Kd);return e===null?!0:e==="1"}catch{return!0}}function Tl(t){try{localStorage.setItem(Kd,t?"1":"0")}catch{}window.dispatchEvent(new CustomEvent(Ta,{detail:{hidden:t}}))}var gg=Object.defineProperty,bg=Object.getOwnPropertyDescriptor,Xn=(t,e,i,s)=>{for(var n=s>1?void 0:s?bg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&gg(e,i,n),n};let ps=class extends C{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label=""}toggle(){this.disabled||(this.checked=!this.checked,this.dispatchEvent(new CustomEvent("sc-change",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){return a`
      <button
        type="button"
        role="switch"
        aria-label=${this.label||d}
        aria-checked=${this.checked?"true":"false"}
        ?disabled=${this.disabled}
        @click=${this.toggle}
        class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${this.disabled?"opacity-50 cursor-not-allowed":"cursor-pointer"} ${this.checked?"bg-accent":"bg-line"}"
      >
        <span
          class="inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${this.checked?"translate-x-[22px]":"translate-x-[2px]"}"
        ></span>
      </button>
    `}};Xn([v({type:Boolean})],ps.prototype,"checked",2);Xn([v({type:Boolean})],ps.prototype,"disabled",2);Xn([v({type:String})],ps.prototype,"label",2);ps=Xn([$("sc-toggle")],ps);var vg=Object.defineProperty,yg=Object.getOwnPropertyDescriptor,Di=(t,e,i,s)=>{for(var n=s>1?void 0:s?yg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&vg(e,i,n),n};const Cl="inline-flex items-center px-3 py-1.5 rounded border border-line text-sm text-ink cursor-pointer hover:bg-hover disabled:opacity-50 disabled:cursor-default",xg=t=>t?` (${t[0].toUpperCase()}${t.slice(1)})`:"";let Ve=class extends C{constructor(){super(...arguments),this.status=null,this.url="",this.code="",this.busy=!1,this.message="",this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.status=await Fa("/api/claude-login")}catch{this.status=null,this.message="Couldn't check Claude's sign-in.",this.failed=!0}}async start(){this.busy=!0,this.message="",this.failed=!1,this.code="";try{this.url=(await Yt("/api/claude-login/start")).url,window.open(this.url,"_blank","noopener,noreferrer")}catch(t){this.message=t instanceof Error?t.message:"Couldn't start the sign-in.",this.failed=!0}finally{this.busy=!1}}async finish(){if(this.code.trim()){this.busy=!0,this.message="";try{const t=await Yt("/api/claude-login/code",{code:this.code});this.message=t.message,this.failed=!t.ok,t.ok&&(this.url="",this.code=""),await this.load()}catch(t){this.message=t instanceof Error?t.message:"Sign-in failed.",this.failed=!0}finally{this.busy=!1}}}describe(){const t=this.status;return t?t.dev?"Runs on production only: dev starts no Claude.":t.loggedIn?`Signed in${t.email?` as ${t.email}`:""}${xg(t.plan)}. Sign in again when Mana's chat says its login expired.`:"Signed out: Mana's chat can't answer until you sign in.":"Checking…"}render(){const t=this.status;return a`
      <div class="set-row py-5 border-b border-line">
        <div class="flex items-start justify-between gap-6">
          <div class="flex-1">
            <div class="font-semibold text-ink">Claude sign-in</div>
            <div class="text-sm text-muted mt-0.5">${this.describe()}</div>
          </div>
          <div class="shrink-0 flex items-center">
            <button type="button" class=${Cl} ?disabled=${this.busy||!t||!!t.dev} @click=${()=>void this.start()}>
              ${t?.loggedIn?"Sign in again":"Sign in"}
            </button>
          </div>
        </div>
        ${this.url?a`
          <div class="mt-4 grid gap-3 text-sm">
            <div class="text-muted">
              1. Sign in on the page that opened. <a class="text-ink underline" href=${this.url} target="_blank" rel="noopener noreferrer">Open it again</a>
            </div>
            <form class="flex gap-2 items-center" @submit=${e=>{e.preventDefault(),this.finish()}}>
              <span class="text-muted shrink-0">2. Paste the code</span>
              <input class="flex-1 min-w-0 px-2.5 py-1.5 rounded border border-line bg-surface text-ink" autocomplete="off" spellcheck="false"
                aria-label="Code from the sign-in page" .value=${this.code} @input=${e=>{this.code=e.target.value}} />
              <button type="submit" class=${Cl} ?disabled=${this.busy||!this.code.trim()}>Finish</button>
            </form>
          </div>`:d}
        ${this.message?a`<div class="mt-3 text-sm ${this.failed?"text-nsc-red":"text-nsc-green"}" role="status">${this.message}</div>`:d}
      </div>
    `}};Di([h()],Ve.prototype,"status",2);Di([h()],Ve.prototype,"url",2);Di([h()],Ve.prototype,"code",2);Di([h()],Ve.prototype,"busy",2);Di([h()],Ve.prototype,"message",2);Di([h()],Ve.prototype,"failed",2);Ve=Di([$("settings-claude-login")],Ve);var wg=Object.defineProperty,$g=Object.getOwnPropertyDescriptor,Jn=(t,e,i,s)=>{for(var n=s>1?void 0:s?$g(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&wg(e,i,n),n};const kg={"claude-haiku-5-5":"Haiku 5.5 (fast, cheapest)","claude-sonnet-5-5":"Sonnet 5.5","claude-opus-5-5":"Opus 5.5 (most capable)"},El="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent";let ms=class extends C{constructor(){super(...arguments),this.s=null,this.message="",this.busy=!1}connectedCallback(){super.connectedCallback(),Fa("/api/visitor-chat/assistant").then(t=>{this.s=t}).catch(t=>{this.message=t instanceof Error?t.message:"Couldn't reach the website's chat."})}async save(t){if(!this.s)return;const e={autoReply:this.s.autoReply,model:this.s.model,dailyCap:this.s.dailyCap,...t};this.busy=!0,this.message="";try{this.s=await Yt("/api/visitor-chat/configure",e)}catch(i){this.message=i instanceof Error?i.message:"Couldn't save.",this.requestUpdate()}finally{this.busy=!1}}describe(){const t=this.s;return t?t.keySet?t.autoReply?"Answers visitors on serdarsalim.com right away, from public information only, labelled as your AI assistant. It goes quiet in a chat once you reply there.":"Off: visitors wait for your reply. Turn it on to have your AI assistant answer them right away from public information.":"Needs an Anthropic API key on the website's backend before it can answer.":this.message||"Checking…"}render(){const t=this.s;return a`
      <div class="set-row py-5 border-b border-line">
        <div class="flex items-start justify-between gap-6">
          <div class="flex-1">
            <div class="font-semibold text-ink">Website chat assistant</div>
            <div class="text-sm text-muted mt-0.5">${this.describe()}</div>
            ${t&&this.message?a`<div class="text-sm text-warn mt-1" role="alert">${this.message}</div>`:d}
          </div>
          <div class="shrink-0 flex items-center">
            <sc-toggle aria-label="Website chat assistant" .checked=${!!t?.autoReply} ?disabled=${!t||this.busy}
              @sc-change=${e=>void this.save({autoReply:e.detail.checked})}></sc-toggle>
          </div>
        </div>
        ${t?.autoReply?a`
          <div class="mt-3 flex flex-wrap items-center justify-end gap-2 text-sm text-muted">
            <select aria-label="Assistant model" class="${El} min-w-[200px]" ?disabled=${this.busy}
              @change=${e=>void this.save({model:e.target.value})}>
              ${t.models.map(e=>a`<option value=${e} ?selected=${e===t.model}>${kg[e]??e}</option>`)}
            </select>
            <label class="inline-flex items-center gap-2">Up to
              <input type="number" min="0" max="1000" step="1" aria-label="Replies per day" class="${El} w-20" .value=${String(t.dailyCap)} ?disabled=${this.busy}
                @change=${e=>{const i=Math.round(Number(e.target.value));Number.isFinite(i)&&this.save({dailyCap:Math.min(1e3,Math.max(0,i))})}} />
              replies a day</label>
          </div>`:d}
      </div>
    `}};Jn([h()],ms.prototype,"s",2);Jn([h()],ms.prototype,"message",2);Jn([h()],ms.prototype,"busy",2);ms=Jn([$("settings-site-assistant")],ms);const Sg={normal:"Normal (default)",low:"Low",medium:"Medium",high:"High"},Dl="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent";function Tg(t,e=Nc){const i=e.map(s=>({id:s.id,label:s.note?`${s.label} (${s.note})`:s.label}));return i.some(s=>s.id===t)||i.push({id:t,label:t}),i}function Gd(t){return a`
    <div class="flex flex-wrap items-center justify-end gap-2">
      <select
        aria-label=${t.modelLabel}
        class="${Dl} min-w-[180px]"
        .value=${t.model}
        ?disabled=${!!t.disabled}
        @change=${e=>t.onModel(e.target.value)}
      >
        ${Tg(t.model,t.models).map(e=>a`<option value=${e.id} ?selected=${e.id===t.model}>${e.label}</option>`)}
      </select>
      <select
        aria-label=${t.effortLabel}
        class="${Dl} min-w-[140px]"
        .value=${t.effort}
        ?disabled=${!!t.disabled}
        @change=${e=>t.onEffort(e.target.value)}
      >
        ${t.effort?d:a`<option value="" selected></option>`}
        ${Th.map(e=>a`<option value=${e} ?selected=${e===t.effort}>${Sg[e]}</option>`)}
      </select>
    </div>
  `}function Yd(t,e,i){return a`
    <div class="set-row flex items-start justify-between gap-6 py-5 border-b border-line">
      <div class="flex-1">
        <div class="font-semibold text-ink">${t}</div>
        <div class="text-sm text-muted mt-0.5">${e}</div>
      </div>
      <div class="shrink-0 flex items-center">${i}</div>
    </div>
  `}var Cg=Object.defineProperty,Eg=Object.getOwnPropertyDescriptor,_s=(t,e,i,s)=>{for(var n=s>1?void 0:s?Eg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Cg(e,i,n),n};const Dg="Model and reasoning effort for everything Mana does in WhatsApp chats.",Pg="The saved choice didn't read, so this shows what runs now. Pick again to save a new one.";let zi=class extends C{constructor(){super(...arguments),this.owner=!1,this.c=null,this.message="",this.busy=!1,this.asked=!1}updated(t){t.has("owner")&&this.owner&&!this.asked&&(this.asked=!0,Fa("/api/whatsapp/claude").then(e=>{this.c={model:e.model,effort:e.effort},this.message=e.problem?Pg:""}).catch(e=>{this.message=e instanceof Error?e.message:"Couldn't read the WhatsApp model."}))}async save(t){const e=this.c;if(e){this.c={...e,...t},this.busy=!0,this.message="";try{const i=await We("/api/whatsapp/claude",t);this.c={model:i.model,effort:i.effort}}catch(i){this.c=e,this.message=i instanceof Error?i.message:"Couldn't save."}finally{this.busy=!1}}}render(){const t=this.c;return Yd("WhatsApp",Dg,a`
      <div class="flex flex-col items-end gap-1.5">
        ${Gd({modelLabel:"WhatsApp model",effortLabel:"WhatsApp reasoning effort",model:t?.model??"",effort:t?.effort??"",models:Ch,disabled:!t||this.busy,onModel:e=>void this.save({model:e}),onEffort:e=>void this.save({effort:e})})}
        ${this.message?a`<div class="text-xs text-warn max-w-[340px] text-right" role="alert">${this.message}</div>`:d}
      </div>
    `)}};_s([v({type:Boolean,attribute:!1})],zi.prototype,"owner",2);_s([h()],zi.prototype,"c",2);_s([h()],zi.prototype,"message",2);_s([h()],zi.prototype,"busy",2);zi=_s([$("settings-whatsapp-claude")],zi);var Ag=Object.defineProperty,Mg=Object.getOwnPropertyDescriptor,oe=(t,e,i,s)=>{for(var n=s>1?void 0:s?Mg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Ag(e,i,n),n};const _g=[["auto","sunrise","Auto"],["light","sun","Light"],["dark","moon","Dark"]];function Ig(t){return t.code.startsWith("Key")?t.code.slice(3):t.code.startsWith("Digit")?t.code.slice(5):/^F\d{1,2}$/.test(t.key)||t.key.length===1&&t.key!=="+"&&t.key.trim()?t.key:null}async function Og(t){const s=URL.createObjectURL(t);try{const n=await new Promise((g,f)=>{const b=new Image;b.onload=()=>g(b),b.onerror=()=>f(new Error("could not decode image")),b.src=s}),o=Math.min(1,256/Math.max(n.width,n.height)),r=Math.max(1,Math.round(n.width*o)),l=Math.max(1,Math.round(n.height*o)),c=document.createElement("canvas");c.width=r,c.height=l;const u=c.getContext("2d");if(!u)return await Lg(t);u.drawImage(n,0,0,r,l);const p=c.toDataURL("image/webp",.85);return p.startsWith("data:image/webp")?p:c.toDataURL("image/jpeg",.85)}finally{URL.revokeObjectURL(s)}}function Lg(t){return new Promise((e,i)=>{const s=new FileReader;s.onload=()=>e(String(s.result||"")),s.onerror=()=>i(s.error),s.readAsDataURL(t)})}let Ut=class extends C{constructor(){super(...arguments),this.settingsCtl=new Uc(this,m,t=>t.settings),this.myLogin="",this.myRole="",this.myName="",this.recordingShortcut=null,this.shortcutPrompt="Press keys",this.mics=[],this.selectedMicId=xd(),this.micNote="",this.micLoading=!1,this.micLoad=0}connectedCallback(){super.connectedCallback(),Object.keys(m.getState().settings).length===0&&m.getState().loadSettings(),this.loadMics(),fetch("/api/me").then(t=>t.ok?t.json():null).then(t=>{t?.login&&(this.myLogin=t.login,this.myRole=t.role,this.myName=t.displayName||"")}).catch(()=>{})}updated(){this.micSelect&&(this.micSelect.value=this.mics.some(t=>t.deviceId===this.selectedMicId)?this.selectedMicId:"")}profilePicKey(){return this.myLogin?`user:${this.myLogin}:profile_pic_url`:"cockpit.profile_pic_url"}displayNameKey(){return this.myLogin?`user:${this.myLogin}:display_name`:"cockpit.display_name"}get currentDisplayName(){return this.settings[this.displayNameKey()]||""}async setDisplayName(t){await m.getState().setSetting(this.displayNameKey(),t.trim())}get settings(){return this.settingsCtl.state.settings}get currentMentorModel(){return an(this.settings["cockpit.mentor_model"])}async setMentorModel(t){await m.getState().setSetting("cockpit.mentor_model",t)}get currentMentorEffort(){return Eh(this.settings["cockpit.mentor_effort"])}async setMentorEffort(t){await m.getState().setSetting("cockpit.mentor_effort",t)}async loadMics(t=!1){const e=navigator.mediaDevices;if(!e?.enumerateDevices||!e.getUserMedia){this.micNote="Microphone access is unavailable in this browser window.";return}if(this.micLoading)return;const i=++this.micLoad;this.micLoading=t;let s;try{t&&(this.micNote="",this.mics.length||(s=await yd(()=>e.getUserMedia({audio:!0}))));const n=await e.enumerateDevices();i===this.micLoad&&(this.mics=n.filter(o=>o.kind==="audioinput"&&o.deviceId),s&&!this.mics.length&&(this.micNote="This browser only exposes its default microphone."))}catch(n){if(!t)return;switch(console.warn("[settings] Couldn't list microphones",n),n.name){case"NotAllowedError":case"SecurityError":this.micNote="Allow microphone access for Mana in your browser settings.";break;case"NotFoundError":this.micNote="No microphone found. Connect one and try again.";break;case"InvalidStateError":this.micNote="Open Mana in an active browser tab and try again.";break;default:this.micNote="Couldn't open the microphone. Try again."}}finally{s?.close(),t&&(this.micLoading=!1)}}setMic(t){this.selectedMicId=t,fm(t)}shortcutValue(t,e){const i=this.settings[t];return i&&Ke(i)?i:e}onShortcutKey(t,e){if(t.key==="Tab")return;t.preventDefault(),t.stopPropagation();const i=t.currentTarget;if(t.key==="Escape")return i.blur();const s=Ig(t);if(!s)return;if(!t.metaKey&&!t.ctrlKey&&!t.altKey){this.shortcutPrompt="Add ⌘, ⌃ or ⌥";return}const n=[t.ctrlKey&&"Ctrl",t.altKey&&"Alt",t.shiftKey&&"Shift",t.metaKey&&"Meta"].filter(Boolean);m.getState().setSetting(e,[...n,s].join("+")),i.blur()}renderShortcut(t,e,i){const s=this.shortcutValue(e,i),n=ls(s)===ls(i);return a`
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
          .value=${this.recordingShortcut===e?"":ls(s)}
          placeholder=${this.shortcutPrompt}
          @focus=${()=>{this.recordingShortcut=e,this.shortcutPrompt="Press keys"}}
          @blur=${()=>{this.recordingShortcut=null}}
          @keydown=${o=>this.onShortcutKey(o,e)}
        />
      </div>
    `}get chatHidden(){return this.settings["cockpit.chat_hidden"]==="1"}async setChatHidden(t){await m.getState().setSetting("cockpit.chat_hidden",t?"1":"0")}resetDemo(){if(window.confirm("Reset the demo? This clears your changes and restores the sample data.")){for(let t=localStorage.length-1;t>=0;t--){const e=localStorage.key(t);e&&e.startsWith("mana.demo.")&&localStorage.removeItem(e)}location.reload()}}get currentProfilePic(){const t=this.settings[this.profilePicKey()],e=this.myRole==="owner"?this.settings["cockpit.profile_pic_url"]:"";return t||e||""}async onProfilePicFile(t){const e=t.target,i=e.files?.[0];if(!i||!i.type.startsWith("image/"))return;const s=await Og(i),{url:n}=await Gt.uploads.upload(s,!1);await m.getState().setSetting(this.profilePicKey(),n),e.value=""}async clearProfilePic(){await m.getState().setSetting(this.profilePicKey(),""),this.settings["cockpit.profile_pic_url"]&&await m.getState().setSetting("cockpit.profile_pic_url","")}renderRow(t,e,i){return Yd(t,e,i)}themeMode(){const t=this.settingsCtl.state.settings[De]??localStorage.getItem(De);return t==="light"||t==="dark"?t:"auto"}setThemeMode(t){try{localStorage.setItem(De,t)}catch{}m.getState().setSetting(De,t)}renderAppearance(){const t=this.themeMode();return a`<div class="mana-appearance is-inline" role="radiogroup" aria-label="Appearance">
      ${_g.map(([e,i,s])=>a`
        <button type="button" role="radio" aria-checked=${t===e} aria-label=${s} @click=${()=>this.setThemeMode(e)}>
          <sc-icon name="lucide-${i}"></sc-icon><span>${s}</span>
        </button>`)}
    </div>`}render(){return a`
      <div class="max-w-3xl">
        ${this.renderRow("Appearance","Auto switches between light and dark through the day.",this.renderAppearance())}
        ${this.renderRow("Name","What Mana calls you. Shows in the sidebar.",a`
            <input
              type="text"
              class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[200px]"
              .value=${this.currentDisplayName}
              placeholder=${this.myName||"Your name"}
              @change=${t=>void this.setDisplayName(t.target.value)}
            />
          `)}
        ${this.renderRow("Profile picture","Shows next to your name in the sidebar. Upload a photo to replace the default.",a`
            <div class="flex items-center gap-3">
              ${this.currentProfilePic?a`<img
                    src=${this.currentProfilePic}
                    alt="Profile"
                    class="w-10 h-10 rounded-full object-cover border border-line"
                  />`:a`<span class="w-10 h-10 rounded-full bg-hover grid place-items-center text-muted text-xs">none</span>`}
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
              ${this.currentProfilePic?a`<button
                    type="button"
                    class="text-sm text-muted hover:text-ink"
                    @click=${()=>void this.clearProfilePic()}
                  >Clear</button>`:d}
            </div>
          `)}
        ${this.renderRow("Chat","Model and reasoning effort for the bottom-right chat panel.",Gd({modelLabel:"Chat model",effortLabel:"Reasoning effort",model:this.currentMentorModel,effort:this.currentMentorEffort,onModel:t=>void this.setMentorModel(t),onEffort:t=>void this.setMentorEffort(t)}))}
        ${d}
        ${this.renderRow("Microphone","Input device on this browser for dictation and Quran recite-to-find.",a`
            <div class="flex flex-col items-end gap-1.5">
              <div class="flex flex-wrap items-center justify-end gap-2">
                <select
                  aria-label="Microphone"
                  class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[200px] max-w-[260px]"
                  ?disabled=${!this.mics.length}
                  @change=${t=>this.setMic(t.target.value)}
                >
                  <option value="">Browser default</option>
                  ${this.mics.map((t,e)=>a`<option value=${t.deviceId}>${t.label||`Microphone ${e+1}`}</option>`)}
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
        ${this.renderRow("Dictation shortcut","Talk to Mana instead of typing: press it once to start, again to stop.",this.renderShortcut("Dictation shortcut",gn,fn))}
        ${this.renderRow("Open Mana","Opens Mana from anywhere, ready to type. Press it again to close.",this.renderShortcut("Open Mana shortcut",oa,na))}
        ${this.myLogin?this.renderRow("Fix typos in new tasks","When you add a task, Mana fixes its spelling and capitals a moment later. Your words stay; Undo puts it back.",a`
            <sc-toggle
              .checked=${this.settings[`user:${this.myLogin}:tasks.auto_fix_wording`]==="1"}
              @sc-change=${t=>void m.getState().setSetting(`user:${this.myLogin}:tasks.auto_fix_wording`,t.detail.checked?"1":"0")}
            ></sc-toggle>
          `):d}
        ${d}
        ${d}
        ${a`
              ${this.renderRow("Chat panel","Turn this off to explore the tools on their own. This is a live demo with no model connected, so the chat is only a preview.",a`
                  <sc-toggle
                    .checked=${!this.chatHidden}
                    @sc-change=${t=>void this.setChatHidden(!t.detail.checked)}
                  ></sc-toggle>
                `)}
              ${this.renderRow("Reset demo","Wipe your changes and bring back the sample goals, letters, finances and lists.",a`
                  <button
                    type="button"
                    class="inline-flex items-center px-3 py-1.5 rounded border border-line text-sm text-ink cursor-pointer hover:bg-hover"
                    @click=${()=>this.resetDemo()}
                  >Reset</button>
                `)}
            `}
      </div>
    `}};oe([h()],Ut.prototype,"myLogin",2);oe([h()],Ut.prototype,"myRole",2);oe([h()],Ut.prototype,"myName",2);oe([h()],Ut.prototype,"recordingShortcut",2);oe([h()],Ut.prototype,"shortcutPrompt",2);oe([h()],Ut.prototype,"mics",2);oe([h()],Ut.prototype,"selectedMicId",2);oe([h()],Ut.prototype,"micNote",2);oe([h()],Ut.prototype,"micLoading",2);oe([V('select[aria-label="Microphone"]')],Ut.prototype,"micSelect",2);Ut=oe([$("settings-general")],Ut);var Rg=Object.defineProperty,Ng=Object.getOwnPropertyDescriptor,Vd=(t,e,i,s)=>{for(var n=s>1?void 0:s?Ng(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Rg(e,i,n),n};let Ca=class extends C{constructor(){super(...arguments),this.groups=[]}connectedCallback(){super.connectedCallback(),Gt.notifications.kinds().then(t=>{this.groups=t.kinds}).catch(()=>{})}async toggle(t,e){this.groups=this.groups.map(i=>i.kind===t?{...i,enabled:e}:i),await Gt.notifications.mute(t,e).catch(()=>{})}render(){return a`
      <div class="max-w-3xl">
        ${this.groups.map(t=>a`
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
    `}};Vd([h()],Ca.prototype,"groups",2);Ca=Vd([$("settings-notifications")],Ca);var Fg=Object.defineProperty,Bg=Object.getOwnPropertyDescriptor,xe=(t,e,i,s)=>{for(var n=s>1?void 0:s?Bg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Fg(e,i,n),n};const Ks=5,jg=20,Ug=63,qg="The single facts Mana saved about you, newest first, from your agents and from the nightly reflection. Agents save without asking. Open the ⋯ on a row to correct a fact or to have Mana forget it. A corrected fact replaces the old one, and a forgotten one is no longer recalled; its history is kept.",Hg={"claude-code":"Claude Code",codex:"Codex","codex-mcp-client":"Codex",antigravity:"Antigravity",distill:"Nightly reflection",release:"Nightly reflection",cockpit:"Mana chat",settings:"You","mem0-migration":"Imported"},zg={slmai:"Mana"},Eo=t=>t.charAt(0).toUpperCase()+t.slice(1);let Jt=class extends C{constructor(){super(...arguments),this.facts=null,this.total=0,this.loadingMore=!1,this.menu=null,this.editing=null,this.busy=null,this.forgetting=null,this.failed="",this.aboutOpen=!1,this.closeMenu=()=>{this.menu&&(this.menu=null)},this.onOutside=t=>{this.menu&&!t.composedPath().some(e=>e instanceof HTMLElement&&e.classList.contains("mana-chat-menu"))&&(this.menu=null)},this.onKey=t=>{t.key==="Escape"&&this.menu&&(t.preventDefault(),this.menu=null)}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey,!0),window.addEventListener("scroll",this.closeMenu,!0),this.load(Ks)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("scroll",this.closeMenu,!0)}async load(t){try{const e=[];let i=0;for(;e.length<t;){const s=await fetch(`/api/memory/recent?limit=${Math.min(50,t-e.length)}&offset=${e.length}`);if(!s.ok)break;const n=await s.json();if(i=n.total,e.push(...n.facts),n.facts.length===0||e.length>=i)break}this.facts=e,this.total=i}catch{this.facts||(this.facts=[])}}async showMore(){if(!(this.loadingMore||!this.facts)){this.loadingMore=!0;try{await this.load(this.facts.length+jg)}finally{this.loadingMore=!1}}}openMenu(t,e){if(this.menu?.fact.id===e.id){this.menu=null;return}const i=t.currentTarget.getBoundingClientRect(),s=168,n=84,o=i.bottom+4+n>window.innerHeight?i.top-n-4:i.bottom+4;this.menu={fact:e,top:o,left:Math.max(8,i.right-s)}}async startEdit(t){this.menu=null,this.failed="";let e=t.text;if(t.clipped)try{const s=await fetch(`/api/memory/entries/${t.id}`);if(s.ok)e=(await s.json()).memory.memory;else return void(this.failed="Couldn't open that fact. Try again.")}catch{return void(this.failed="Couldn't open that fact. Try again.")}this.editing={id:t.id,draft:e,original:e},await this.updateComplete;const i=this.querySelector("textarea[data-fact-edit]");i&&(this.fit(i),i.focus(),i.setSelectionRange(i.value.length,i.value.length))}fit(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}async commitEdit(t){const e=this.editing;if(!e||e.id!==t.id)return;this.editing=null;const i=e.draft.trim();if(!(!i||i===e.original.trim())){this.busy=t.id;try{(await fetch(`/api/memory/entries/${t.id}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({text:i,source:"Settings, Memory",authorization:"Serdar corrected it in Settings",writerAgent:"settings"})})).ok||(this.failed="Couldn't save that correction. Try again."),await this.load(this.facts?.length??Ks)}catch{this.failed="Couldn't save that correction. Try again."}finally{this.busy=null}}}async forget(){const t=this.forgetting;if(!(!t||this.busy)){this.busy=t.id;try{(await fetch(`/api/memory/entries/${t.id}`,{method:"DELETE",headers:{"content-type":"application/json"},body:JSON.stringify({authorization:"Serdar chose Forget in Settings",writerAgent:"settings"})})).ok||(this.failed="Couldn't forget that. Try again."),this.forgetting=null,await this.load(this.facts?.length??Ks)}catch{this.failed="Couldn't forget that. Try again.",this.forgetting=null}finally{this.busy=null}}}meta(t){const e=Hg[t.by]??(t.by&&t.by!=="unknown"?Eo(t.by.replace(/[-_]/g," ")):""),i=t.project?zg[t.project]??Eo(t.project):t.domain&&t.domain!=="general"&&t.domain!=="work"?Eo(t.domain):"",s=new Date(t.at),n=Number.isNaN(s.getTime())?"":s.toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return[e,i,n].filter(Boolean).join(" · ")}render(){const t=this.facts;return t&&t.length===0?d:a`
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
          ${this.failed?a`<span class="text-xs text-[#dc2626]" role="alert">${this.failed}</span>`:d}
        </div>
        ${t?a`
              <ul class="divide-y divide-line border border-line rounded">
                ${t.map(e=>this.renderRow(e))}
                ${t.length<this.total?a`<li>
                      <button
                        type="button"
                        class="w-full text-left px-3 py-2 text-xs text-muted hover:text-ink hover:bg-hover ${this.loadingMore?"opacity-50 pointer-events-none":""}"
                        @click=${()=>void this.showMore()}
                      >${this.loadingMore?"Loading…":"Show more"}</button>
                    </li>`:d}
              </ul>
            `:a`<div class="border border-line rounded" style="height:${Ks*Ug+37}px" aria-busy="true"></div>`}
        ${this.menu?a`<div class="mana-chat-menu" role="menu" style="top:${this.menu.top}px;left:${this.menu.left}px">
              <button type="button" role="menuitem" @click=${()=>void this.startEdit(this.menu.fact)}>
                <sc-icon name="lucide-pencil"></sc-icon>Correct
              </button>
              <button type="button" role="menuitem" class="is-danger" @click=${()=>{this.forgetting=this.menu.fact,this.menu=null}}>
                <sc-icon name="lucide-trash-2"></sc-icon>Forget
              </button>
            </div>`:d}
        ${this.forgetting?a`<sc-dialog label="Forget this?" open @sc-hide=${()=>{this.busy||(this.forgetting=null)}}>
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
          <p class="text-muted leading-relaxed">${qg}</p>
        </sc-dialog>
      </section>
    `}renderRow(t){const e=this.editing?.id===t.id;return a`
      <li class="flex items-start gap-2 px-3 py-2 ${this.busy===t.id?"opacity-50":""}">
        <div class="flex-1 min-w-0">
          ${e?a`<textarea
                data-fact-edit
                rows="1"
                class="block w-full resize-none bg-transparent text-ink leading-snug rounded-sm outline outline-1 outline-offset-2 outline-[var(--accent)]"
                .value=${this.editing.draft}
                @input=${i=>{const s=i.target;this.editing={...this.editing,draft:s.value},this.fit(s)}}
                @keydown=${i=>{i.key==="Enter"&&!i.shiftKey?(i.preventDefault(),i.target.blur()):i.key==="Escape"&&(i.preventDefault(),i.stopPropagation(),this.editing=null)}}
                @blur=${()=>void this.commitEdit(t)}
              ></textarea>`:a`<div class="text-ink leading-snug line-clamp-2" title=${t.text}>${t.text}</div>`}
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
    `}};xe([h()],Jt.prototype,"facts",2);xe([h()],Jt.prototype,"total",2);xe([h()],Jt.prototype,"loadingMore",2);xe([h()],Jt.prototype,"menu",2);xe([h()],Jt.prototype,"editing",2);xe([h()],Jt.prototype,"busy",2);xe([h()],Jt.prototype,"forgetting",2);xe([h()],Jt.prototype,"failed",2);xe([h()],Jt.prototype,"aboutOpen",2);Jt=xe([$("settings-memory-recent")],Jt);var Wg=Object.defineProperty,Kg=Object.getOwnPropertyDescriptor,we=(t,e,i,s)=>{for(var n=s>1?void 0:s?Kg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Wg(e,i,n),n};const Gg="This is everything Mana remembers about you. Each night it reads back through the day's conversations and adds what it learned, on its own, and your agents save what they learn while working with you. You don't have to approve anything: correct or forget a fact under Saved lately. Only you can see your own memory.",Yg="Tap any note to read it. The nightly reflection and your agents add to these notes. Nothing is ever deleted.",Vg=[{key:"Profile",label:"Who you are",blurb:"The picture Mana keeps of how you think, what you care about, and what wears on you."},{key:"Patterns",label:"Patterns",blurb:"Behaviors Mana has seen often enough to name, so it can work with you better."},{key:"Decisions",label:"Decisions",blurb:"Things you actually committed to, with the date and what you said."},{key:"Observations",label:"Notable moments",blurb:"Small things worth remembering, kept one file per month."}];let Zt=class extends C{constructor(){super(...arguments),this.status=null,this.files=[],this.running=!1,this.viewing=null,this.editing=!1,this.draft="",this.saving=!1,this.aboutOpen=!1,this.aboutNotesOpen=!1}connectedCallback(){super.connectedCallback(),this.refresh()}async refresh(){try{const[t,e]=await Promise.all([fetch("/api/memory/status").then(i=>i.ok?i.json():null),fetch("/api/memory/files").then(i=>i.ok?i.json():null)]);t&&(this.status=t),e&&(this.files=e.files)}catch{}}async toggle(t){const e=t.target.checked;try{await fetch("/api/memory/toggle",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({enabled:e})})}finally{this.refresh()}}async runNow(){if(!this.running){this.running=!0;try{await fetch("/api/memory/run-now",{method:"POST"});for(let t=0;t<12;t++)await new Promise(e=>setTimeout(e,5e3)),await this.refresh()}finally{this.running=!1}}}async openFile(t){try{const e=await fetch(`/api/memory/files/${encodeURIComponent(t.relPath)}`);if(e.ok){const i=await e.json();this.editing=!1,this.viewing={title:this.prettyName(t),relPath:t.relPath,content:i.content}}}catch{}}startEdit(){this.viewing&&(this.draft=this.viewing.content,this.editing=!0)}closeViewer(){this.viewing=null,this.editing=!1}async saveEdit(){if(!(!this.viewing||this.saving)){this.saving=!0;try{(await fetch(`/api/memory/files/${encodeURIComponent(this.viewing.relPath)}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({content:this.draft})})).ok&&(this.viewing={...this.viewing,content:this.draft},this.editing=!1,await this.refresh())}finally{this.saving=!1}}}formatTs(t){if(!t)return"never";const e=Number(t);return Number.isFinite(e)?new Date(e*1e3).toLocaleString():"never"}statusLine(t){if(!t)return null;if(t.startsWith("error"))return`Last run hit a problem: ${t.replace(/^error:\s*/,"")}`;if(/no work|no messages/.test(t))return"Last run found nothing new to add.";const e=/(\d+)B/.exec(t);return e&&e[1]?`Last run added ${(Number(e[1])/1024).toFixed(1)} KB to your memory.`:"Last run saved successfully."}render(){const t=this.status;if(!t)return a`<p class="text-muted text-xs">Loading…</p>`;const e=this.viewing!=null;return a`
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
              ${this.statusLine(t.lastStatus)?a`<div>${this.statusLine(t.lastStatus)}</div>`:d}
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
          ${this.files.length===0?a`<p class="text-muted text-xs">No memory yet. Hit "Reflect now" to get started.</p>`:a`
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
          <p class="text-muted leading-relaxed">${Gg}</p>
        </sc-dialog>

        <sc-dialog
          label="About these notes"
          ?open=${this.aboutNotesOpen}
          @sc-hide=${()=>this.aboutNotesOpen=!1}
        >
          <p class="text-muted leading-relaxed">${Yg}</p>
        </sc-dialog>
      </div>
    `}renderGroups(){return this.files.length===0?a`<p class="text-muted text-xs">No memory yet. Hit "Reflect now" to get started.</p>`:a`
      <div class="space-y-4">
        ${Vg.map(t=>{const e=this.files.filter(i=>i.group===t.key).sort((i,s)=>s.modifiedAt-i.modifiedAt);return e.length===0?d:a`
            <div>
              <div class="text-ink font-medium">${t.label}</div>
              <div class="text-xs text-muted mb-1.5">${t.blurb}</div>
              <ul class="divide-y divide-line border border-line rounded">
                ${e.map(i=>a`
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
    `}prettyName(t){const e=/^observations-(\d{4})-(\d{2})\.md$/.exec(t.name);if(e&&e[1]&&e[2])return`${["January","February","March","April","May","June","July","August","September","October","November","December"][Number(e[2])-1]??e[2]} ${e[1]}`;const i=t.name.replace(/\.md$/,"").replace(/[-_]/g," ");return i.charAt(0).toUpperCase()+i.slice(1)}renderPreview(){if(!this.viewing)return a`
        <div class="flex-1 grid place-items-center text-muted text-sm p-6 text-center">
          Select a note to read it.
        </div>
      `;const t=this.editing;return a`
      <header class="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-line shrink-0">
        <span class="text-sm font-semibold text-ink truncate">${this.viewing.title}</span>
        <div class="flex items-center gap-2 shrink-0">
          ${t?d:a`<button
                type="button"
                class="text-xs text-muted hover:text-ink"
                @click=${this.startEdit}
              >Edit</button>`}
          ${t?d:a`<button
                type="button"
                class="lg:hidden text-muted hover:text-ink text-lg leading-none px-1"
                @click=${this.closeViewer}
                aria-label="Close preview"
              >×</button>`}
        </div>
      </header>
      ${t?a`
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
          `:a`
            <div class="flex-1 overflow-y-auto px-5 py-4 bg-surface text-ink prose prose-sm max-w-none">
              ${X(G.parse(this.viewing.content,{async:!1}))}
            </div>
          `}
    `}};we([h()],Zt.prototype,"status",2);we([h()],Zt.prototype,"files",2);we([h()],Zt.prototype,"running",2);we([h()],Zt.prototype,"viewing",2);we([h()],Zt.prototype,"editing",2);we([h()],Zt.prototype,"draft",2);we([h()],Zt.prototype,"saving",2);we([h()],Zt.prototype,"aboutOpen",2);we([h()],Zt.prototype,"aboutNotesOpen",2);Zt=we([$("settings-memory")],Zt);var Qg=Object.defineProperty,Xg=Object.getOwnPropertyDescriptor,Qd=(t,e,i,s)=>{for(var n=s>1?void 0:s?Xg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Qg(e,i,n),n};const Pl=[{id:"general",label:"General"},{id:"notifications",label:"Notifications"},{id:"memory",label:"Memory"}];let Al="general",Ea=class extends C{constructor(){super(...arguments),this.active=Al,this.handleKeydown=t=>{t.key!=="Escape"||t.defaultPrevented||document.querySelector("sc-dialog[open], dialog[open], .mana-account-menu, thread-search, [role=menu]")||t.composedPath().some(i=>i instanceof Element&&i.closest?.(".mana-chat-card, input, textarea, select, [contenteditable=true]"))||this.requestClose()}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.handleKeydown,!0),this.tellMana()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleKeydown,!0)}select(t){this.active=t,Al=t,this.tellMana()}tellMana(){const t=Pl.find(e=>e.id===this.active)?.label??"";m.getState().setViewContext({tool:"settings",summary:`Settings · ${t}`})}requestClose(){this.dispatchEvent(new CustomEvent("settings-close",{bubbles:!0,composed:!0}))}renderActive(){return this.active==="general"?a`<settings-general></settings-general>`:this.active==="notifications"?a`<settings-notifications></settings-notifications>`:this.active==="memory"?a`<settings-memory></settings-memory>`:d}render(){return a`
      <div class="set-shell">
        <header class="set-toolbar">
          <div class="set-toolbar-inner">
            <h1 class="set-title">Settings</h1>
            <nav class="set-tabs" aria-label="Settings sections">
              ${Pl.map(t=>a`<button type="button" class="set-tab" aria-pressed=${this.active===t.id}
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
    `}};Qd([h()],Ea.prototype,"active",2);Ea=Qd([$("settings-page")],Ea);var Jg=Object.defineProperty,Zg=Object.getOwnPropertyDescriptor,Zn=(t,e,i,s)=>{for(var n=s>1?void 0:s?Zg(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Jg(e,i,n),n};const tb=.018,eb=.01,ib=600,sb=250,nb=300,Ml=16e3;let fs=class extends C{constructor(){super(...arguments),this.status="idle",this.errorMessage=null,this.speaking=null,this.audioCtx=null,this.mic=null,this.source=null,this.processor=null,this.threadId=null,this.starting=!1,this.ttsSource=null,this.inSpeech=!1,this.speechMs=0,this.silenceMs=0,this.utterance=[],this.preroll=[],this.prerollMs=0,this.srcRate=48e3,this.muted=!1,this.processing=!1,this.onToggle=()=>{this.audioCtx?this.stopTalk():this.startTalk()},this.onBeforeUnload=()=>{this.audioCtx&&this.stopTalk()},this.speakQueue=[],this.pumpPromise=null}connectedCallback(){super.connectedCallback(),document.addEventListener("voice-toggle",this.onToggle),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("voice-toggle",this.onToggle),window.removeEventListener("beforeunload",this.onBeforeUnload),this.audioCtx&&this.stopTalk()}async startTalk(){{this.errorMessage="Voice is off on the website, since there's no model behind this copy. Type to Mana in the chat instead.",this.status="error",this.dispatchTranscript({role:"mentor",text:this.errorMessage});return}}async stopTalk(){const t=this.audioCtx!==null;try{window.speechSynthesis.cancel()}catch{}this.speakQueue=[];try{this.ttsSource?.stop(),this.ttsSource=null}catch{}try{this.processor?.disconnect()}catch{}try{this.source?.disconnect()}catch{}try{await this.audioCtx?.close()}catch{}this.mic?.close(),this.processor=null,this.source=null,this.audioCtx=null,this.mic=null,this.inSpeech=!1,this.speechMs=0,this.silenceMs=0,this.utterance=[],this.preroll=[],this.prerollMs=0,this.muted=!1,this.processing=!1,this.speaking=null,this.status!=="error"&&(this.status="idle"),t&&this.dispatchEvent(new CustomEvent("voice-end",{bubbles:!0,composed:!0}))}onAudio(t){if(this.muted||this.processing)return;const e=t.inputBuffer.getChannelData(0),i=new Float32Array(e),s=i.length/this.srcRate*1e3;let n=0;for(let r=0;r<i.length;r++)n+=i[r]*i[r];const o=Math.sqrt(n/i.length);if(!this.inSpeech){for(this.preroll.push(i),this.prerollMs+=s;this.prerollMs>nb&&this.preroll.length>1;){const r=this.preroll.shift();this.prerollMs-=r.length/this.srcRate*1e3}o>=tb&&(this.inSpeech=!0,this.speechMs=0,this.silenceMs=0,this.utterance=[...this.preroll],this.preroll=[],this.prerollMs=0,this.speaking="user");return}if(this.utterance.push(i),this.speechMs+=s,o<eb?this.silenceMs+=s:this.silenceMs=0,this.silenceMs>=ib){const r=this.utterance,l=this.speechMs-this.silenceMs;this.inSpeech=!1,this.utterance=[],this.speechMs=0,this.silenceMs=0,l>=sb&&this.finishUtterance(r)}}async finishUtterance(t){this.processing=!0,this.muted=!0,this.speaking="thinking",this.ackBlip();try{const e=lb(rb(ab(t),this.srcRate,Ml),Ml),{text:i}=await Gt.voice.stt(e),s=(i||"").trim();if(!s||/^[\s.,!?-]*$/.test(s))return;this.dispatchTranscript({role:"user",text:s});let n="",o="";const r=m.getState(),l=this.threadId==null?Na(r):void 0;for await(const u of bd({threadId:this.threadId,message:s,kind:"voice",voice:!0,persona:l,view:r.viewContext??void 0}))if(u.type==="thread")u.threadId!==this.threadId&&(this.threadId=u.threadId);else if(u.type==="text")n+=u.text,o=this.enqueueCompleteSentences(o+u.text);else if(u.type==="ops")this.refreshOps([u.action]);else if(u.type==="error")throw new Error(u.error);for(const u of ob(o))this.enqueueSpeech(u);const c=n.trim();c&&this.dispatchTranscript({role:"mentor",text:c}),await this.drainSpeech()}catch(e){const i=e instanceof Error?e.message:String(e);this.errorMessage=`voice: ${i}`,this.dispatchTranscript({role:"mentor",text:this.errorMessage})}finally{this.processing=!1,this.muted=!1,this.status==="active"&&(this.speaking="user")}}enqueueCompleteSentences(t){const e=t.match(/[^.!?…]+[.!?…]+["')\]]*\s*/g);if(!e)return t;const i=e.join("");let s="";for(const n of e)s+=n,s.trim().length>=20&&(this.enqueueSpeech(s.trim()),s="");return s+t.slice(i.length)}enqueueSpeech(t){t&&(this.speakQueue.push(t),this.pumpPromise||(this.pumpPromise=this.pumpSpeech().finally(()=>{this.pumpPromise=null;const e=this.speakQueue.shift();e&&this.audioCtx&&this.enqueueSpeech(e)})))}async pumpSpeech(){let t=null;for(;this.audioCtx;){if(!t){const n=this.speakQueue.shift();if(n===void 0)break;t={text:n,blob:this.fetchTts(n)}}const e=t,i=await e.blob,s=this.speakQueue.shift();if(t=s!==void 0?{text:s,blob:this.fetchTts(s)}:null,!this.audioCtx)return;i?await this.playWav(i):await this.speakFallback(e.text)}}async drainSpeech(){for(;this.pumpPromise;)await this.pumpPromise}ackBlip(){const t=this.audioCtx;if(t)try{const e=t.currentTime,i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.setValueAtTime(660,e),i.frequency.setValueAtTime(880,e+.09),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.08,e+.02),s.gain.exponentialRampToValueAtTime(1e-4,e+.18),i.connect(s),s.connect(t.destination),i.start(e),i.stop(e+.2)}catch{}}async fetchTts(t){try{return await Gt.voice.tts(t)}catch{return null}}async playWav(t){const e=this.audioCtx;if(!e)return;const i=await e.decodeAudioData(await t.arrayBuffer());await new Promise(s=>{const n=e.createBufferSource();n.buffer=i,n.connect(e.destination),this.ttsSource=n;let o=!1,r;const l=()=>{o||(o=!0,r&&clearTimeout(r),this.ttsSource===n&&(this.ttsSource=null),s())};n.onended=l,r=setTimeout(l,i.duration*1e3+1500),this.speaking="mentor",n.start()})}speakFallback(t){return new Promise(e=>{let i=!1;const s=()=>{i||(i=!0,e())};try{const n=new SpeechSynthesisUtterance(t);n.lang="en-US",n.onstart=()=>{this.speaking="mentor"},n.onend=s,n.onerror=s,window.speechSynthesis.cancel(),window.speechSynthesis.speak(n),setTimeout(s,Math.min(6e4,1500+t.length*80))}catch{s()}})}refreshOps(t){document.dispatchEvent(new CustomEvent("slmai:ops",{detail:t}));const e=t.find(i=>i.week)?.week;document.dispatchEvent(new CustomEvent("ops-event",{detail:{action:"refresh",week:e},bubbles:!0,composed:!0}))}dispatchTranscript(t){this.dispatchEvent(new CustomEvent("voice-transcript",{detail:t,bubbles:!0,composed:!0}))}render(){if(this.status==="idle")return d;const t=this.status==="connecting"?"starting…":this.status==="error"?this.errorMessage??"voice error":this.speaking==="user"?"listening…":this.speaking==="thinking"?"thinking…":this.speaking==="mentor"?"speaking…":"listening…",e=this.status==="error"?"bg-red-500":this.status==="connecting"?"bg-amber-400 animate-pulse":this.speaking==="user"?"bg-emerald-500 animate-pulse":this.speaking==="mentor"?"bg-sky-500 animate-pulse":"bg-accent animate-pulse";return a`
      <div
        class="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-surface/95 px-3 py-1.5 text-xs text-ink shadow-lg ring-1 ring-black/10 backdrop-blur"
        role="status"
        aria-live="polite"
      >
        <span class="inline-block h-2 w-2 rounded-full ${e}"></span>
        <span>${t}</span>
      </div>
    `}};Zn([h()],fs.prototype,"status",2);Zn([h()],fs.prototype,"errorMessage",2);Zn([h()],fs.prototype,"speaking",2);fs=Zn([$("voice-controller")],fs);function ob(t){const e=t.replace(/\s+/g," ").trim();if(!e)return[];const i=e.match(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g)??[e],s=[];let n="";for(const o of i)n+=o,n.trim().length>=20&&(s.push(n.trim()),n="");return n.trim()&&s.push(n.trim()),s}function ab(t){let e=0;for(const n of t)e+=n.length;const i=new Float32Array(e);let s=0;for(const n of t)i.set(n,s),s+=n.length;return i}function rb(t,e,i){if(i>=e)return t;const s=e/i,n=Math.floor(t.length/s),o=new Float32Array(n);for(let r=0;r<n;r++){const l=r*s,c=Math.floor(l),u=Math.min(c+1,t.length-1),p=l-c;o[r]=t[c]*(1-p)+t[u]*p}return o}function lb(t,e){const i=new ArrayBuffer(44+t.length*2),s=new DataView(i),n=(r,l)=>{for(let c=0;c<l.length;c++)s.setUint8(r+c,l.charCodeAt(c))};n(0,"RIFF"),s.setUint32(4,36+t.length*2,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),n(36,"data"),s.setUint32(40,t.length*2,!0);let o=44;for(let r=0;r<t.length;r++,o+=2){const l=Math.max(-1,Math.min(1,t[r]));s.setInt16(o,l<0?l*32768:l*32767,!0)}return new Blob([i],{type:"audio/wav"})}class Xd{constructor(e,i){this.armedId=null,this.draggingId=null,this.overId=null,this.overPos=null,this.arm=s=>{this.armedId=s,this.host.requestUpdate()},this.disarm=()=>{this.armedId=null,this.host.requestUpdate()},this.isDragging=s=>this.armedId===s||this.draggingId===s,this.onPointerDown=(s,n,o=s.currentTarget)=>{if(!this.hitTest||s.button!==0)return;s.preventDefault(),this.stopPointer?.(),o.focus(),o.setPointerCapture(s.pointerId);const r=s.clientX,l=s.clientY;let c=null;const u=b=>{if(b.pointerId!==s.pointerId||this.draggingId===null&&Math.hypot(b.clientX-r,b.clientY-l)<6)return;this.draggingId=n,this.onMove?.(n,{dx:b.clientX-r,dy:b.clientY-l});const y=this.hitTest(b.clientX,b.clientY),x=y&&(this.axis==="x"?b.clientX<y.rect.left+y.rect.width/2:b.clientY<y.rect.top+y.rect.height/2)?"before":"after";c=y?{index:y.index,pos:x}:null,(this.overId!==(y?.id??null)||this.overPos!==x)&&(this.overId=y?.id??null,this.overPos=x,this.host.requestUpdate())},p=()=>{window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",f),o.hasPointerCapture(s.pointerId)&&o.releasePointerCapture(s.pointerId),this.stopPointer=void 0,this.onMove?.(n,null),this.onDragEnd()},g=b=>{if(b.pointerId!==s.pointerId)return;const y=c,x=this.draggingId!==null;p(),x&&y&&this.onReorder(n,y.index+(y.pos==="after"?1:0))},f=()=>p();this.stopPointer=p,window.addEventListener("pointermove",u),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",f)},this.onDragStart=(s,n)=>{if(this.armedId!==n){s.preventDefault();return}this.draggingId=n,s.dataTransfer&&(s.dataTransfer.setData(this.type,String(n)),s.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.armedId=this.draggingId=this.overId=null,this.overPos=null,this.host.requestUpdate()},this.onDragOver=(s,n,o)=>{if(!s.dataTransfer?.types.includes(this.type))return;s.preventDefault(),s.dataTransfer.dropEffect="move";const r=s.currentTarget.getBoundingClientRect(),l=(this.axis==="x"?s.clientX<r.left+r.width/2:s.clientY<r.top+r.height/2)?"before":"after";(this.overId!==n||this.overPos!==l)&&(this.overId=n,this.overPos=l,this.host.requestUpdate())},this.onDragLeave=()=>{this.overId!==null&&(this.overId=null,this.overPos=null,this.host.requestUpdate())},this.onDrop=(s,n,o)=>{const r=s.dataTransfer?.getData(this.type),l=r?Number(r):NaN,c=this.overPos;if(this.overId=null,this.overPos=null,this.draggingId=null,this.armedId=null,!Number.isFinite(l))return;s.preventDefault();const u=c==="after"?o+1:o;this.onReorder(l,u)},this.dropClass=s=>this.axis==="x"?this.overId!==s?"border-l-2 border-r-2 border-transparent":this.overPos==="before"?"border-l-2 border-l-accent border-r-2 border-r-transparent":"border-r-2 border-r-accent border-l-2 border-l-transparent":this.overId!==s?"border-t-2 border-b-2 border-transparent":this.overPos==="before"?"border-t-2 border-t-accent border-b-2 border-b-transparent":"border-b-2 border-b-accent border-t-2 border-t-transparent",this.host=e,this.type=i.type,this.axis=i.axis??"y",this.onReorder=i.onReorder,this.hitTest=i.hitTest,this.onMove=i.onMove,e.addController(this)}hostDisconnected(){this.stopPointer?.(),this.armedId=this.draggingId=this.overId=null,this.overPos=null}get active(){return this.draggingId!==null}}var cb=Object.defineProperty,db=Object.getOwnPropertyDescriptor,vt=(t,e,i,s)=>{for(var n=s>1?void 0:s?db(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&cb(e,i,n),n};const hb=["🍎","🍌","🍓","🍇","🍊","🍅","🥕","🥦","🥬","🧅","🥔","🌽","🥑","🍞","🥐","🍚","🍝","🥚","🥛","🧀","🧈","🍗","🥩","🥓","🐟","🦐","🥜","🍯","🧂","🫒","🥫","🍪","🍫","🍬","🍿","🍕","☕","🍵","🧃","🥤","🍺","🍷","🧻","🧼","🧴","💊","🍼","🛒"],Gs="rounded-xl border border-line bg-surface p-2 sm:p-3",_l=10;let it=class extends C{constructor(){super(...arguments),this.items=[],this.loading=!0,this.adding=!1,this.error="",this.boughtExpanded=!1,this.pantryExpanded=!1,this.editingId=null,this.editingExpiryId=null,this.emojiPickerFor=null,this.draftActive=!1,this.draftValue="",this.sortMode=localStorage.getItem("cockpit.grocery_sort")==="type"?"type":localStorage.getItem("cockpit.grocery_sort")==="manual"?"manual":"az",this.pantrySort=this.loadPantrySort(),this.settingsOpen=!1,this.expiryEnabled=localStorage.getItem("cockpit.grocery_expiry")==="1",this.list=localStorage.getItem("cockpit.shopping_tab")==="buy"?"buy":"grocery",this.poll=null,this.phoneLayout=typeof matchMedia=="function"?matchMedia("(max-width: 1023px)"):null,this.onPhoneLayoutChange=()=>this.requestUpdate(),this.drag=new Xd(this,{type:"text/x-grocery-id",onReorder:(t,e)=>this.reorder(t,e)}),this._closeMenus=()=>{this.emojiPickerFor!==null&&(this.emojiPickerFor=null),this.settingsOpen&&(this.settingsOpen=!1)},this.onShoppingChanged=t=>{const e=t.detail;if(!e||e.list!=="grocery"&&e.list!=="buy"||this.adding&&this.list!==e.list)return;e.ack?.();const i=this.list!==e.list;if(i&&this.setList(e.list),e.sort==="az"||e.sort==="type"||e.sort==="manual"){this.sortMode=e.sort;try{localStorage.setItem("cockpit.grocery_sort",e.sort)}catch{}}if(typeof e.expiry=="boolean"){this.expiryEnabled=e.expiry;try{localStorage.setItem("cockpit.grocery_expiry",e.expiry?"1":"0")}catch{}}typeof e.bought=="boolean"&&(this.boughtExpanded=e.bought),!i&&this.editingId===null&&this.editingExpiryId===null&&!this.adding&&this.refresh()}}setList(t){if(!(this.list===t||this.adding)){this.list=t,this.draftActive=!1,this.draftValue="",this.error="",this.boughtExpanded=!1,this.pantryExpanded=!1,this.items=[],this.loading=!0;try{localStorage.setItem("cockpit.shopping_tab",t)}catch{}this.refresh()}}toggleSort(){this.sortMode=this.sortMode==="az"?"type":"az";try{localStorage.setItem("cockpit.grocery_sort",this.sortMode)}catch{}}loadPantrySort(){const t=localStorage.getItem("cockpit.pantry_sort");return t==="az"||t==="type"||t==="manual"?t:null}setPantrySort(t){this.pantrySort=t;try{localStorage.setItem("cockpit.pantry_sort",t)}catch{}}toggleExpiry(){this.expiryEnabled=!this.expiryEnabled;try{localStorage.setItem("cockpit.grocery_expiry",this.expiryEnabled?"1":"0")}catch{}}inferCategory(t){const e=t.toLowerCase(),i=(...s)=>s.some(n=>e.includes(n));return i("beef","chicken","lamb","mutton","pork","fish","prawn","shrimp","meat","turkey","duck","salmon","tuna","crab","squid","sardine")?"Meat & Fish":i("milk","yogurt","yoghurt","cheese","butter","cream","egg")?"Dairy & Eggs":i("rice","pasta","flour","bread","oat","cereal","noodle","coconut milk","gula","basmati","soy sauce","fish sauce","stock","broth","lentil","bean","chickpea","tamarind paste","tomato paste","tomato sauce")?"Pantry":i("cardamom","cinnamon","cumin","turmeric","clove","nutmeg","bay leaf","bay leave","star anise","paprika","masala","saffron","garam","chili","chilli","coriander powder","fennel","mustard seed")?"Spices":i("oil","sugar","salt","sauce","paste","vinegar")?"Pantry":i("cucumber","lime","lemon","cabbage","eggplant","aubergine","okra","ocra","mango","pandan","lemongrass","tom yam","coriander","garlic","onion","ginger","tomato","domates","patates","potato","carrot","spinach","lettuce","kale","broccoli","celery","mushroom","pear","apple","banana","orange","grape","berry","avocado","capsicum","chive","biber","pepper","herb","leaf","leaves","tamarind")?"Produce":"Other"}gearIcon(){return a`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>`}renderSettings(){return a`<div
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
    </div>`}connectedCallback(){super.connectedCallback(),this.refresh(),document.addEventListener("click",this._closeMenus),window.addEventListener("mana:shopping-changed",this.onShoppingChanged),this.phoneLayout?.addEventListener("change",this.onPhoneLayoutChange),this.poll=setInterval(()=>{this.editingId===null&&this.editingExpiryId===null&&this.emojiPickerFor===null&&!this.draftActive&&!this.drag.active&&this.refresh()},4e3)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._closeMenus),window.removeEventListener("mana:shopping-changed",this.onShoppingChanged),this.phoneLayout?.removeEventListener("change",this.onPhoneLayoutChange),this.poll&&clearInterval(this.poll)}async refresh(){const t=this.list;try{const e=await fetch(`/api/grocery?list=${t}`);if(!e.ok)throw new Error;const i=await e.json();if(this.list!==t)return;this.items=i.items}catch{this.list===t&&this.loading&&(this.error="Couldn't load your items. Please reopen this tab to try again.")}this.list===t&&(this.loading=!1)}itemText(t){return[t.quantity?.trim(),t.name].filter(Boolean).join(" ")}openDraft(){this.draftActive=!0,this.error="",this.updateComplete.then(()=>this.focusDraft())}cancelDraft(){this.adding||(this.draftActive=!1,this.draftValue="",this.error="")}async setStatus(t,e){await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({status:e})}),await this.refresh()}async rename(t,e){if(this.editingId!==t.id)return!1;this.editingId=null;const i=e.trim();if(!i||i===this.itemText(t))return!0;try{if(!(await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({name:i,quantity:null})})).ok)throw new Error;return this.error="",await this.refresh(),!0}catch{return this.error="Couldn't update this item. Please try again.",!1}}async commitName(t,e,i){await this.rename(t,e)&&i&&this.openDraft()}focusDraft(){this.renderRoot?.querySelector(".grocery-draft")?.focus()}async commitDraft(t){if(!this.draftActive||this.adding)return;const e=this.draftValue.trim();if(!e){this.cancelDraft();return}this.adding=!0,this.error="";try{if(!(await fetch("/api/grocery",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:e,list:this.list})})).ok)throw new Error;this.draftValue="",await this.refresh(),this.draftActive=t,t&&this.updateComplete.then(()=>this.focusDraft())}catch{this.error="Couldn't add this item. Your text is still here. Try again."}finally{this.adding=!1}}async reorder(t,e){const i=this.list==="grocery"&&this.items.find(n=>n.id===t)?.status==="pantry";if(!(await fetch(`/api/grocery/${t}/reorder`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({targetIndex:e})})).ok){this.error="Could not save the item order. Please try again.";return}if(i)this.setPantrySort("manual");else{this.sortMode="manual";try{localStorage.setItem("cockpit.grocery_sort","manual")}catch{}}await this.refresh()}iconUrl(t){if(!/\p{Extended_Pictographic}/u.test(t))return null;const i=[.../‍/.test(t)?t:t.replace(/️/g,"")].map(s=>s.codePointAt(0).toString(16)).join("-");return i?`/twemoji/${i}.svg`:null}renderIcon(t){const e=t.emoji,i=e?this.iconUrl(e):null,s=i?a`<img src=${i} alt="" class="w-[18px] h-[18px] select-none" draggable="false" />`:e?a`<span class="text-[15px] leading-none">${e}</span>`:a`<span class="text-muted/40 text-[13px] leading-none">🛒</span>`;return a`<button
      type="button"
      class="shrink-0 inline-flex items-center justify-center w-[18px] h-[18px]"
      title="Change icon"
      @dblclick=${n=>{n.stopPropagation(),this.emojiPickerFor=this.emojiPickerFor===t.id?null:t.id}}
    >${s}</button>`}async pickEmoji(t,e){this.emojiPickerFor=null,await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({emoji:e||null})}),await this.refresh()}renderEmojiPalette(t){return a`<div
      class="absolute left-0 top-full mt-1 z-30 w-56 p-1.5 rounded-lg border border-line bg-surface shadow-lg flex flex-wrap gap-0.5"
      @click=${e=>e.stopPropagation()}
    >
      ${hb.map(e=>a`<button type="button" class="w-7 h-7 rounded hover:bg-hover flex items-center justify-center text-base leading-none"
          @click=${()=>void this.pickEmoji(t,e)}>${e}</button>`)}
      <button type="button" class="px-2 text-[11px] text-muted hover:text-ink self-center" @click=${()=>void this.pickEmoji(t,"")}>none</button>
    </div>`}async removeItem(t){await fetch(`/api/grocery/${t.id}`,{method:"DELETE"}),await this.refresh()}async setExpiryDays(t,e){this.editingExpiryId=null;const i=Math.round(Number(e));if(!Number.isFinite(i))return;const s=t.bought_at?Math.floor(Date.now()/1e3-t.bought_at)/86400:0,n=Math.max(0,Math.round(s)+i);await fetch(`/api/grocery/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({shelf_life_days:n})}),await this.refresh()}fmtDuration(t){const e=Math.abs(t);return e<30?`${t}d`:e<365?`${Math.round(t/30)}m`:`${Math.round(t/365)}y`}hourglass(){return a`<svg class="hidden" width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 2h12a1 1 0 0 1 0 2h-1v2.5a5 5 0 0 1-1.9 3.92L13 12l2.1 1.58A5 5 0 0 1 17 17.5V20h1a1 1 0 1 1 0 2H6a1 1 0 1 1 0-2h1v-2.5a5 5 0 0 1 1.9-3.92L11 12 8.9 10.42A5 5 0 0 1 7 6.5V4H6a1 1 0 0 1 0-2z" />
    </svg>`}expiryInput(t,e){return a`<span class="shrink-0 inline-flex items-center gap-1 text-[10px] text-ink">
      ${this.hourglass()}
      <input
        type="number"
        class="w-10 bg-transparent border-b border-line text-[11px] outline-none text-right"
        .value=${e!=null?String(e):""}
        autofocus
        @keydown=${i=>{i.key==="Enter"?(i.preventDefault(),this.setExpiryDays(t,i.target.value)):i.key==="Escape"&&(this.editingExpiryId=null)}}
        @blur=${i=>void this.setExpiryDays(t,i.target.value)}
      />d
    </span>`}renderExpiry(t){if(this.list==="buy"||!this.expiryEnabled||t.status!=="pantry"||!t.bought_at)return d;if(this.editingExpiryId===t.id){const s=t.shelf_life_days!=null?Math.floor((t.bought_at+t.shelf_life_days*86400-Date.now()/1e3)/86400):null;return this.expiryInput(t,s)}if(t.shelf_life_days==null)return d;const e=Math.floor((t.bought_at+t.shelf_life_days*86400-Date.now()/1e3)/86400);if(e>3)return d;const i=e<0?"text-red-600 bg-red-500/10":"text-amber-600 bg-amber-500/10";return a`<button
      type="button"
      class="ml-auto shrink-0 inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full leading-none ${i}"
      title="Expiry — click to edit"
      @click=${()=>{this.editingExpiryId=t.id}}
    >${this.hourglass()}${this.fmtDuration(e)}</button>`}renderCheck(t){const e=t.status==="pantry",i=e?"shopping":"pantry";return a`
      <button
        type="button"
        class="shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${e?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
        style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
        aria-label=${e?"Move back to shopping":"Mark bought"}
        title=${e?"Bought — click to move back":"Mark bought"}
        @click=${()=>void this.setStatus(t,i)}
      >
        ${e?a`<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 8.5 L6.5 12 L13 4.5" />
            </svg>`:d}
      </button>
    `}renderItem(t,e,i=!1,s=!0){const n=this.editingId===t.id;return a`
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
        ${s?a`<span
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
          ${n?a`<input
                class="flex-1 min-w-0 bg-transparent text-base text-ink outline-none border-b border-accent"
                aria-label="Item"
                .value=${this.itemText(t)}
                autofocus
                @keydown=${o=>{o.key==="Enter"?(o.preventDefault(),this.commitName(t,o.target.value,i)):o.key==="Escape"&&(this.editingId=null)}}
                @blur=${o=>void this.rename(t,o.target.value)}
              />`:a`<span class="flex-1 min-w-0 text-[17px] text-ink cursor-text break-words" role="button" tabindex="0" aria-label=${`Edit ${this.itemText(t)}`}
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
    `}editItem(t){this.editingId=t.id,this.updateComplete.then(()=>this.querySelector(`[data-row-key="grocery:${t.id}"] input`)?.focus())}renderDraftRow(){return a`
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
    `}renderSection(t,e,i,s=!1){const n=s&&!this.phoneLayout?.matches,o=n&&this.draftActive;return a`
      <section class=${Gs}>
        ${this.renderSectionHeader(t,e.length,n,d)}
        ${e.length===0&&!o?a`<p class="px-3 py-4 text-sm text-muted">${i}</p>`:a`<ul class="pb-2">
              ${o?this.renderDraftRow():d}
              ${e.map((r,l)=>this.renderItem(r,l,s&&l===e.length-1))}
            </ul>`}
      </section>
    `}groupByType(t){const e=new Map;for(const s of t){const n=s.category||this.inferCategory(s.name);e.has(n)||e.set(n,[]),e.get(n).push(s)}for(const s of e.values())s.sort((n,o)=>n.name.localeCompare(o.name));return it.CATEGORY_ORDER.filter(s=>e.has(s)).concat([...e.keys()].filter(s=>!it.CATEGORY_ORDER.includes(s))).map(s=>({category:s,items:e.get(s)}))}renderSectionGrouped(t,e,i,s=!1){const n=this.groupByType(e),o=s&&!this.phoneLayout?.matches,r=o&&this.draftActive;return a`
      <section class=${Gs}>
        ${this.renderSectionHeader(t,e.length,o,d)}
        ${e.length===0&&!r?a`<p class="px-3 py-4 text-sm text-muted">${i}</p>`:a`<div class="pb-2">
              ${n.length===0&&r?a`<ul>${this.renderDraftRow()}</ul>`:d}
              ${n.map(({category:l,items:c},u)=>a`<div>
                <div class="px-3 pt-4 pb-1 text-sm font-medium text-muted select-none">${l}</div>
                <ul>
                  ${u===0&&r?this.renderDraftRow():d}
                  ${c.map((p,g)=>this.renderItem(p,g,!1,s))}
                </ul>
              </div>`)}
            </div>`}
      </section>
    `}renderPantry(t,e,i){if(!t.length)return d;const s=this.pantryExpanded?t.length:_l;let n=s;const o=e?this.groupByType(t).map(({category:r,items:l})=>{const c=l.slice(0,n);return n-=c.length,c.length?a`<div>
        <div class="px-3 pt-4 pb-1 text-sm font-medium text-muted select-none">${r}</div>
        <ul>${c.map((u,p)=>this.renderItem(u,p,!1,!1))}</ul>
      </div>`:d}):a`<ul>${t.slice(0,s).map((r,l)=>this.renderItem(r,l))}</ul>`;return a`<section class=${Gs}>
      ${this.renderSectionHeader("Pantry",t.length,!1,i)}
      <div id="shopping-pantry-items" class="pb-2">${o}</div>
      ${t.length>_l?a`<button type="button"
        class="min-h-11 px-3 rounded-md text-sm font-medium text-accent hover:bg-accent/10"
        aria-expanded=${this.pantryExpanded} aria-controls="shopping-pantry-items"
        @click=${()=>{this.pantryExpanded=!this.pantryExpanded}}>${this.pantryExpanded?"Show less":"Show more"}</button>`:d}
    </section>`}renderAddRow(){return a`<button type="button" class="flex w-full min-h-11 items-center gap-2 px-3 rounded-md text-sm font-medium text-accent hover:bg-accent/10 disabled:opacity-50"
      ?disabled=${this.adding} @click=${this.openDraft}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      Add item
    </button>`}renderSectionHeader(t,e,i,s){return a`<div class="flex items-center justify-between gap-3 px-3 pt-1 pb-2">
      <h3 class="text-base font-medium text-ink">${t} ${e?a`<span class="ml-1.5 text-xs font-normal text-muted tabular-nums">${e}</span>`:d}</h3>
      ${i?a`<button type="button" class="inline-flex items-center gap-1.5 h-8 px-2 rounded-md text-xs font-medium text-accent hover:bg-accent/10 disabled:opacity-50"
        ?disabled=${this.adding} @mousedown=${n=>{this.draftActive&&n.preventDefault()}} @click=${this.openDraft}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        Add item
      </button>`:s}
    </div>`}renderBought(t){return t.length?a`<section class=${Gs}>
      <button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-sm text-ink rounded-md hover:bg-hover"
        aria-expanded=${this.boughtExpanded} aria-controls="shopping-bought-items"
        @click=${()=>{this.boughtExpanded=!this.boughtExpanded}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d=${this.boughtExpanded?"m6 9 6 6 6-6":"m9 6 6 6-6 6"} /></svg>
        <span>Bought</span><span class="text-xs text-muted tabular-nums">${t.length}</span>
      </button>
      <ul id="shopping-bought-items" ?hidden=${!this.boughtExpanded} class="pt-1 pb-2">${this.boughtExpanded?t.map((e,i)=>this.renderItem(e,i)):d}</ul>
    </section>`:d}render(){const t=(p,g=this.sortMode)=>g==="az"?[...p].sort((f,b)=>f.name.localeCompare(b.name)):p,e=t(this.items.filter(p=>p.status==="shopping")),i=this.list==="grocery"?this.pantrySort??this.sortMode:this.sortMode,s=t(this.items.filter(p=>p.status==="pantry"),i),n=this.sortMode==="type"&&this.list==="grocery",o=this.list==="buy"?"To buy":"Shopping",r=this.phoneLayout?.matches&&!this.loading,l=this.error?a`<p role="alert" class="px-3 py-2 text-sm text-red-600">${this.error}</p>`:d,c=this.list==="buy"?"Add something you want to get.":"Your shopping list is clear.",u=a`<button type="button"
      class="h-8 px-2 rounded-md text-xs font-medium text-muted hover:bg-hover hover:text-ink aria-pressed:bg-active aria-pressed:text-ink"
      aria-label="Sort Pantry by type" aria-pressed=${i==="type"}
      @click=${()=>this.setPantrySort(i==="type"?"az":"type")}
    >By type</button>`;return a`
      <div class="flex flex-col h-full min-h-0">
        <header class="w-full max-w-[35rem] lg:max-w-none mx-auto px-4 lg:px-7 pt-2 shrink-0 flex flex-wrap items-center justify-between gap-x-3">
          <div class="flex items-center gap-5" role="tablist" aria-label="Shopping lists">
            ${["grocery","buy"].map(p=>a`<button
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
            ${this.list==="grocery"?a`<div class="relative">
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
          ${r&&this.draftActive?d:l}
          ${this.loading?a`<div class="h-24 rounded-lg bg-surface animate-pulse motion-reduce:animate-none" aria-label="Loading items"></div>`:a`
            ${this.list==="grocery"?this.renderPantry(s,i==="type",u):d}
            ${n?this.renderSectionGrouped(o,e,c,!0):this.renderSection(o,e,c,!0)}
            ${this.list==="buy"?this.renderBought(s):d}
          `}
          </div>
        </div>
        ${r?a`<footer class="w-full max-w-[35rem] mx-auto shrink-0 bg-surface px-3 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4">
          ${this.draftActive?a`${l}<ul>${this.renderDraftRow()}</ul>`:this.renderAddRow()}
        </footer>`:d}
      </div>
    `}};it.CATEGORY_ORDER=["Produce","Meat & Fish","Dairy & Eggs","Spices","Pantry","Other"];vt([h()],it.prototype,"items",2);vt([h()],it.prototype,"loading",2);vt([h()],it.prototype,"adding",2);vt([h()],it.prototype,"error",2);vt([h()],it.prototype,"boughtExpanded",2);vt([h()],it.prototype,"pantryExpanded",2);vt([h()],it.prototype,"editingId",2);vt([h()],it.prototype,"editingExpiryId",2);vt([h()],it.prototype,"emojiPickerFor",2);vt([h()],it.prototype,"draftActive",2);vt([h()],it.prototype,"draftValue",2);vt([h()],it.prototype,"sortMode",2);vt([h()],it.prototype,"pantrySort",2);vt([h()],it.prototype,"settingsOpen",2);vt([h()],it.prototype,"expiryEnabled",2);vt([h()],it.prototype,"list",2);it=vt([$("grocery-section")],it);const Il=t=>String(t).padStart(2,"0"),ub=()=>{const t=new Date;return`${t.getFullYear()}-${Il(t.getMonth()+1)}-${Il(t.getDate())}`};function Jd(t){if(!t)return null;const e=Math.round((Date.parse(ub())-Date.parse(t))/864e5);return Number.isFinite(e)?Math.max(0,e):null}function Da(t,e){const i=Jd(t);return i===null||i>e}function Zd(t){const e=Jd(t);return e===null?"on an unknown date":e===0?"today":e===1?"yesterday":`${e} days ago`}var pb=Object.defineProperty,mb=Object.getOwnPropertyDescriptor,ti=(t,e,i,s)=>{for(var n=s>1?void 0:s?mb(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&pb(e,i,n),n};const Ol=["idea","paused","shipped","archived"],fb={idea:"Idea",paused:"Paused",shipped:"Shipped",archived:"Archived"},Ll=a`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>`;let Oe=class extends C{constructor(){super(...arguments),this.data=null,this.failed=!1,this.otherOpen=!1,this.noBlockOpen=!1,this.search="",this.searchOpen=!1,this.sort="updated",this.loadVersion=0}connectedCallback(){super.connectedCallback(),this.reload()}get staleDays(){return this.data?.staleDays??14}async reload(t=!1){const e=++this.loadVersion;try{const i=await fetch("/api/projects",t?{cache:"no-cache"}:void 0);if(!i.ok)throw new Error(String(i.status));const s=await i.json();if(e!==this.loadVersion)return;this.data=s,this.failed=!1}catch{e===this.loadVersion&&(this.failed=!this.data)}}open(t){this.dispatchEvent(new CustomEvent("open-project",{detail:t,bubbles:!0,composed:!0}))}fits(t){const e=this.search.trim().toLowerCase();return e?[t.name,t.purpose,t.state?.goal].some(i=>(i??"").toLowerCase().includes(e)):!0}groups(){const t=this.data?.staleDays??14,e=(this.data?.projects??[]).filter(c=>this.fits(c)),i=c=>c.state?.blockers.length??0,s=e.filter(c=>c.state&&c.status!=="archived").sort((c,u)=>{const p=this.sort==="blockers"?i(u)-i(c):0,g=(u.state?.updated??"").localeCompare(c.state?.updated??"");return p||g||u.unread-c.unread||c.name.localeCompare(u.name)}),n=e.filter(c=>!c.state&&c.status==="active").sort((c,u)=>u.unread-c.unread||c.name.localeCompare(u.name,void 0,{sensitivity:"base"})),o=e.filter(c=>!s.includes(c)&&!n.includes(c)).sort((c,u)=>Ol.indexOf(c.status??"")-Ol.indexOf(u.status??"")||c.name.localeCompare(u.name,void 0,{sensitivity:"base"})),r=s.filter(c=>i(c)>0).length,l=s.filter(c=>!i(c)&&Da(c.state?.updated??null,t)).length;return{withBlock:s,noBlock:n,other:o,staleDays:t,blocked:r,stale:l}}logo(t,e){return t.icon?a`<img src=${t.icon} alt="" loading="lazy" class="${e} rounded-md object-contain bg-surface border border-line shrink-0" />`:a`<span class="${e} rounded-md grid place-items-center bg-ink/10 text-ink text-sm font-semibold shrink-0">${t.name.charAt(0).toUpperCase()}</span>`}unreadPill(t){return t.unread?a`<span class="shrink-0 px-1.5 py-0.5 rounded-full bg-accent/10 text-accent text-[11px] font-medium tabular-nums"
      title="${t.unread} unread handoff${t.unread===1?"":"s"}: its next agent session picks ${t.unread===1?"it":"them"} up">${t.unread} unread</span>`:d}statusTag(t){const e=t.status?fb[t.status]:null;return e?a`<span class="shrink-0 px-1.5 rounded border border-line text-[10px] text-muted">${e}</span>`:d}renderCard(t,e){const i=t.state,s=Da(i.updated,e),n=i.blockers.length;return a`
      <li data-row-key=${t.id!=null?`office:${t.id}`:t.key}>
        <button type="button" class="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-hover transition-colors" @click=${()=>this.open(t)}>
          ${this.logo(t,"w-7 h-7")}
          <span class="flex-1 min-w-0">
            <span class="flex items-center gap-1.5">
              <span class="text-sm font-medium text-ink truncate">${t.name}</span>
              ${this.statusTag(t)}
            </span>
            ${i.goal?a`<span class="block text-xs text-muted truncate">${i.goal}</span>`:d}
          </span>
          ${this.unreadPill(t)}
          ${n?a`<span class="shrink-0 text-xs font-medium text-red-500 tabular-nums" title=${i.blockers.map(o=>o.text).join(`
`)}>${n} blocked</span>`:d}
          <span class="shrink-0 w-24 text-right text-[11px] ${s?"text-warn":"text-muted"}"
            title=${s?"Out of date: check before relying on it":i.by?`Updated by ${i.by}`:""}>${Zd(i.updated)}</span>
        </button>
      </li>`}renderRow(t,e=!1){return a`
      <li data-row-key=${t.id!=null?`office:${t.id}`:t.key}>
        <button type="button" class="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-left hover:bg-hover" @click=${()=>this.open(t)}>
          ${this.logo(t,"w-7 h-7")}
          <span class="flex-1 min-w-0">
            <span class="flex items-center gap-1.5">
              <span class="text-sm text-ink truncate">${t.name}</span>
              ${e?this.statusTag(t):d}
            </span>
            ${t.purpose?a`<span class="block text-[11px] text-muted truncate">${t.purpose}</span>`:d}
          </span>
          ${this.unreadPill(t)}
        </button>
      </li>`}renderDispatcher(){const t=this.data?.dispatcher;if(!t)return d;const e=t.since?new Date(t.since).toLocaleDateString(void 0,{day:"numeric",month:"short"}):null,i=t.since!=null&&Date.now()-t.since<12*6e4,s=t.paused?`Handoff dispatcher paused${e?` since ${e}`:""}.`:i?"Handoff dispatcher is on: it starts agents for unread handoffs every 5 minutes.":`Handoff dispatcher hasn't run${e?` since ${e}`:""}.`;return a`
      <p class="px-4 pt-2 pb-5 text-[11px] text-muted">
        ${s}
        ${t.paused?a`<button type="button" class="ml-1 underline underline-offset-2 hover:text-ink" @click=${()=>void this.setPaused(!1)}>Resume</button>`:i?a`<button type="button" class="ml-1 underline underline-offset-2 hover:text-ink" @click=${()=>void this.setPaused(!0)}>Pause</button>`:d}
      </p>`}async setPaused(t){if(!(!t&&!confirm("Resume the handoff dispatcher? Every 5 minutes it starts agents on the Air to answer unread handoffs."))){try{await fetch("/api/bus/pause",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({paused:t})})}catch{}await this.reload()}}openSearch(){this.searchOpen=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("#projects-search")?.focus())}renderHeader(t){const e=[];return t.blocked&&e.push(`${t.blocked} ${t.blocked===1?"project":"projects"} with blockers`),t.stale&&e.push(`${t.stale} status ${t.stale===1?"update needs":"updates need"} review`),a`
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
          ${this.searchOpen?a`<span class="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 text-muted">
                ${Ll}
                <input id="projects-search" type="text" placeholder="Search projects" .value=${this.search}
                  class="w-36 bg-transparent text-xs text-ink outline-none placeholder:text-muted"
                  @input=${i=>{this.search=i.target.value}}
                  @keydown=${i=>{i.key==="Escape"&&(this.search="",this.searchOpen=!1)}} />
                <button type="button" title="Clear" class="hover:text-ink" @click=${()=>{this.search="",this.searchOpen=!1}}>✕</button>
              </span>`:a`<button type="button" title="Search" class="p-1.5 rounded-md text-muted hover:text-ink hover:bg-hover" @click=${()=>this.openSearch()}>${Ll}</button>`}
        </div>
        ${!this.search&&e.length?a`<p class="text-xs text-muted">${e.join(" · ")}</p>`:d}
        </div>
      </header>`}render(){if(!this.data)return a`<div class="flex-1 grid place-items-center text-xs text-muted">
        ${this.failed?a`<span>Couldn't load projects. <button type="button" class="underline hover:text-ink" @click=${()=>void this.reload()}>Try again</button></span>`:"Loading…"}
      </div>`;const t=this.groups(),e=this.otherOpen||!!this.search.trim(),i=this.noBlockOpen||!!this.search.trim(),s=this.search.trim()&&!t.withBlock.length&&!t.noBlock.length&&!t.other.length;return a`
      ${this.renderHeader(t)}
      <div class="flex-1 min-h-0 overflow-y-auto">
        <div class="max-w-3xl @container">
        ${s?a`<p class="px-4 py-8 text-xs text-muted">No project matches "${this.search.trim()}".</p>`:d}
        ${t.withBlock.length?a`<ul class="mt-3 mx-3 rounded-xl border border-line bg-surface divide-y divide-line overflow-hidden">${t.withBlock.map(n=>this.renderCard(n,t.staleDays))}</ul>`:d}
        ${t.noBlock.length?a`<section class="px-2 pt-4">
              <button type="button" class="w-full flex items-center gap-1.5 px-2 py-1 text-xs text-muted hover:text-ink"
                aria-expanded=${i} @click=${()=>this.noBlockOpen=!this.noBlockOpen}>
                <span class="transition-transform ${i?"rotate-90":""}">›</span>
                More active projects
              </button>
              ${i?a`<ul class="grid grid-cols-1 @xl:grid-cols-2 gap-x-2">${t.noBlock.map(n=>this.renderRow(n))}</ul>`:d}
            </section>`:d}
        ${t.other.length?a`<section class="px-2 pt-4">
              <button type="button" class="w-full flex items-center gap-1.5 px-2 py-1 text-xs text-muted hover:text-ink"
                @click=${()=>this.otherOpen=!this.otherOpen}>
                <span class="transition-transform ${e?"rotate-90":""}">›</span>
                Ideas, paused, shipped and archived · ${t.other.length}
              </button>
              ${e?a`<ul class="grid grid-cols-1 @xl:grid-cols-2 gap-x-2">${t.other.map(n=>this.renderRow(n,!0))}</ul>`:d}
            </section>`:d}
        ${this.renderDispatcher()}
        </div>
      </div>`}};ti([h()],Oe.prototype,"data",2);ti([h()],Oe.prototype,"failed",2);ti([h()],Oe.prototype,"otherOpen",2);ti([h()],Oe.prototype,"noBlockOpen",2);ti([h()],Oe.prototype,"search",2);ti([h()],Oe.prototype,"searchOpen",2);ti([h()],Oe.prototype,"sort",2);Oe=ti([$("projects-list")],Oe);const Pa=new Map,Do=new Map;function An(t){return Pa.get(t)}function th(t){const e=Pa.get(t);if(e!=null)return Promise.resolve(e);let i=Do.get(t);return i||(i=fetch(`/api/inbox/${t}`).then(s=>s.ok?s.json():null).then(s=>{const n=s?.message.body??null;return n!=null&&Pa.set(t,n),n}).catch(()=>null).finally(()=>Do.delete(t)),Do.set(t,i)),i}var gb=Object.defineProperty,bb=Object.getOwnPropertyDescriptor,Ct=(t,e,i,s)=>{for(var n=s>1?void 0:s?bb(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&gb(e,i,n),n};const vb=["active","idea","paused","shipped","archived"],yb={active:"Active",idea:"Idea",paused:"Paused",shipped:"Shipped",archived:"Archived"},xb={active:"bg-emerald-500",idea:"bg-sky-400",paused:"bg-amber-500",shipped:"bg-violet-400",archived:"bg-zinc-500"},Rl=512*1024,wb=8,$b=new Intl.DateTimeFormat(void 0,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),kb=new Intl.DateTimeFormat(void 0,{dateStyle:"medium"}),Sb=1216,Nl=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),Tb=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});function eh(t){const e=new Date(t),i=n=>new Date(n.getFullYear(),n.getMonth(),n.getDate()).valueOf(),s=Math.round((i(new Date)-i(e))/864e5);return s===0?`Today ${Nl.format(e)}`:s===1?`Yesterday ${Nl.format(e)}`:Tb.format(e)}function Cb(t){const e=t.lastSuccessAt?eh(t.lastSuccessAt):null;return t.status==="ok"?`Last copy ${e}`:t.status==="failing"?e?`Failing, last good copy ${e}`:"Failing":t.status==="late"?`Late, last copy ${e}`:t.status==="skipped"?"Not backed up":"No copy found"}function Eb(t){return{text:t.status==="failing"?`Backup failing: ${t.what}`:t.status==="late"?`Backup late: ${t.what}`:`Backup missing: ${t.what}`,details:[t.lastSuccessAt?`Last good copy: ${eh(t.lastSuccessAt)}. It should run: ${t.schedule}.`:`No copy found. It should run: ${t.schedule}.`,t.problem,t.runsOn?`Made by ${t.runsOn}.`:null].filter(Boolean).join(" "),status:null}}function Po(t){if(!t)return null;const e=new Date(t);return Number.isFinite(e.valueOf())?kb.format(e):null}let gt=class extends C{constructor(){super(...arguments),this.staleDays=14,this.detail=null,this.failed=!1,this.app=null,this.docsOpen=!1,this.docsLoaded=!1,this.docsFailed=!1,this.openDoc=null,this.wideReader=!1,this.openHandoff=null,this.allHandoffs=!1,this.editingField=null,this.loadVersion=0,this.loadingDocs=!1}connectedCallback(){super.connectedCallback(),this.load(),this.updateComplete.then(()=>{this.isConnected&&(this.resizeObserver=new ResizeObserver(([t])=>{t&&(this.wideReader=t.contentRect.width>=Sb)}),this.resizeObserver.observe(this))})}disconnectedCallback(){this.resizeObserver?.disconnect(),super.disconnectedCallback()}updated(){if(!this.editingField)return;const t=this.renderRoot.querySelector("[data-editing]");t&&document.activeElement!==t&&(t.focus(),t.select())}async load(t=!1){await Promise.all([this.reloadState(t),this.loadApp()])}async reloadState(t=!1){const e=this.project.key,i=++this.loadVersion;try{const s=await fetch(`/api/projects/detail?key=${encodeURIComponent(e)}`,t?{cache:"no-cache"}:void 0);if(!s.ok)throw new Error(String(s.status));const n=await s.json();if(i!==this.loadVersion||this.project.key!==e)return;this.detail=n,this.failed=!1}catch{i===this.loadVersion&&this.project.key===e&&!this.detail&&(this.failed=!0)}}async loadApp(){const t=this.project.id;if(t!=null)try{const e=await fetch("/api/office?lean=1");if(!e.ok)return;const i=(await e.json()).apps.find(s=>s.id===t)??null;if(this.project.id!==t)return;this.app=i&&this.docsLoaded&&this.app?{...i,docs:this.app.docs}:i}catch{}}async loadDocs(){const t=this.project.id;if(!(t==null||this.docsLoaded||this.loadingDocs)){this.loadingDocs=!0,this.docsFailed=!1;try{const e=await fetch(`/api/office/${t}`);if(!e.ok)throw new Error(String(e.status));const{app:i}=await e.json();this.project.id===t&&this.app&&(this.app={...this.app,docs:i.docs},this.docsLoaded=!0)}catch{this.project.id===t&&(this.docsFailed=!0)}finally{this.loadingDocs=!1}}}close(){this.dispatchEvent(new CustomEvent("close-project",{bubbles:!0,composed:!0}))}async patch(t){this.app&&(await fetch(`/api/office/${this.app.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),await this.loadApp())}async onLogoFile(t){const e=t.target,i=e.files?.[0];if(e.value="",!i)return;if(!i.type.startsWith("image/")){alert("Please choose an image file.");return}if(i.size>Rl){alert(`Image is too large (max ${Math.round(Rl/1024)}KB).`);return}const s=await new Promise((n,o)=>{const r=new FileReader;r.onload=()=>n(r.result),r.onerror=()=>o(r.error),r.readAsDataURL(i)});await this.patch({icon:s})}renderEvidence(t,e){const i=t.proof&&/^https?:\/\/\S+$/.test(t.proof)?t.proof:null;return a`
      <details>
        <summary aria-label="Details for ${t.text}" title="Details"
          class="absolute right-4 top-2.5 grid size-7 cursor-pointer list-none place-items-center rounded-full text-sm text-muted hover:bg-hover hover:text-ink [&::-webkit-details-marker]:hidden">ⓘ</summary>
        <div class="mt-2 space-y-1 rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">
          ${t.why?a`<p>${t.why}</p>`:d}
          ${t.details?a`<p class="wrap-break-word">${t.details}</p>`:d}
          ${t.status==="verified"?a`<p class="break-words">Verified${t.proof?a` · ${i?a`<a class="text-link underline underline-offset-2" href=${i} target="_blank" rel="noopener">Open evidence</a>`:t.proof}`:d}</p>`:e&&t.status==="intended"?a`<p>Unverified</p>`:d}
        </div>
      </details>`}renderItem(t,e){const i=e==="blocker"||e==="decision",s=!!(t.proof||t.why||t.details||t.status&&i),n=e==="blocker"?a`<span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-nsc-red/10 text-xs font-semibold text-nsc-red" aria-hidden="true">!</span>`:e==="in-progress"?a`<span class="mt-[9px] mx-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>`:a`<span class="mt-[9px] ml-1.5 mr-1.5 size-1.5 shrink-0 rounded-full bg-ink/35" aria-hidden="true"></span>`;return a`
      <li class="relative px-4 py-3.5">
        <div class="flex items-start gap-2.5 ${s?"pr-8":""}">
          ${n}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p class="min-w-0 text-sm leading-relaxed font-medium wrap-break-word text-ink">${t.text}</p>
              ${t.date?a`<time datetime=${t.date} class="shrink-0 text-xs text-muted">${$b.format(new Date(t.date))}</time>`:d}
            </div>
            ${t.impact?a`<p class="mt-0.5 text-xs leading-relaxed text-ink-2"><span class="text-muted">Affects</span> ${t.impact}</p>`:d}
          </div>
        </div>
        ${s?this.renderEvidence(t,i):d}
      </li>`}renderSection(t,e,i,s){return a`
      <section class="min-w-0 overflow-hidden rounded-xl bg-surface ring-1 ring-inset ring-line">
        <h2 class="px-4 py-3 text-sm font-semibold text-ink ${i==="blocker"?"bg-nsc-red/8":"bg-hover/60"}">${t}</h2>
        ${e.length?a`<ul class="divide-y divide-line/70">${e.map(n=>this.renderItem(n,i))}</ul>`:a`<p class="px-4 py-3.5 text-sm text-muted">${s}</p>`}
      </section>`}renderDisclosure(t,e,i=!0){return a`
      <details ?open=${i} class="group/disclosure rounded-xl bg-surface ring-1 ring-inset ring-line">
        <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 text-sm font-semibold text-ink hover:bg-hover [&::-webkit-details-marker]:hidden">
          ${t}
          <span class="text-base font-normal text-muted group-open/disclosure:rotate-90" aria-hidden="true">›</span>
        </summary>
        ${e}
      </details>`}renderDecisions(){const t=this.detail?.state;return!t||!t.decided.length&&!t.ruled_out.length?d:this.renderDisclosure("Decision history",a`
      <div class="space-y-4 border-t border-line px-4 py-4">
        ${t.decided.length?a`<section>
          <h3 class="px-4 text-xs font-semibold text-ink">Decided</h3>
          <ul class="divide-y divide-line/70">${t.decided.map(e=>this.renderItem(e,"decision"))}</ul>
        </section>`:d}
        ${t.ruled_out.length?a`<section>
          <h3 class="px-4 text-xs font-semibold text-ink">Ruled out</h3>
          <ul class="divide-y divide-line/70">${t.ruled_out.map(e=>this.renderItem(e,"decision"))}</ul>
        </section>`:d}
      </div>`)}renderState(){if(!this.detail)return a`<p class="px-4 py-4 text-sm text-muted">${this.failed?a`Couldn't load this project. <button type="button" class="underline hover:text-ink" @click=${()=>void this.load(!0)}>Try again</button>`:"Loading…"}</p>`;const t=this.detail.state,e=this.detail.backups??[],i=[...e.filter(s=>s.status!=="ok"&&s.status!=="skipped").map(Eb),...t?.blockers??[]];return a`
      <div class="space-y-4">
        ${i.length?this.renderSection("Needs attention",i,"blocker"):d}
        ${t?a`
          ${t.in_progress?.length?this.renderSection("In progress",t.in_progress,"in-progress"):d}
          ${this.renderSection("Planned next",t.next,"next","Nothing planned yet.")}`:a`<p class="rounded-xl bg-surface px-4 py-4 text-sm text-muted ring-1 ring-inset ring-line">No project update yet.</p>`}
        ${this.renderBackups(e)}
      </div>`}renderBackup(t){const e=t.status!=="ok"&&t.status!=="skipped",i=t.status==="skipped"?a`<span class="mt-[9px] mx-1.5 size-1.5 shrink-0 rounded-full bg-ink/35" aria-hidden="true"></span>`:e?a`<span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-nsc-red/10 text-xs font-semibold text-nsc-red" aria-hidden="true">!</span>`:a`<span class="mt-[9px] mx-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true"></span>`,s=t.check,n=s.kind==="none"?null:s.kind==="job"?`its job reports each run to Mana (${s.job})`:s.kind==="folder"?`the newest copy in ${s.path}`:`the last success in ${s.path}`;return a`
      <li class="relative px-4 py-3.5">
        <div class="flex items-start gap-2.5 ${n?"pr-8":""}">
          ${i}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p class="min-w-0 text-sm leading-relaxed font-medium wrap-break-word text-ink">${t.what}</p>
              <span class="shrink-0 text-xs ${e?"font-medium text-nsc-red":"text-muted"}" title=${t.lastSuccessAt??""}>${Cb(t)}</span>
            </div>
            ${s.kind==="none"?a`<p class="mt-0.5 text-xs leading-relaxed text-ink-2">${s.reason}</p>`:a`
                <p class="mt-0.5 text-xs leading-relaxed text-ink-2">${t.schedule}${t.keep?a`<span class="text-muted"> · </span>${t.keep}`:d}</p>
                <p class="mt-0.5 text-xs leading-relaxed text-ink-2"><span class="text-muted">Copies on</span> ${t.where.join(", ")}</p>`}
          </div>
        </div>
        ${n?a`<details>
          <summary aria-label="Details for ${t.what}" title="Details"
            class="absolute right-4 top-2.5 grid size-7 cursor-pointer list-none place-items-center rounded-full text-sm text-muted hover:bg-hover hover:text-ink [&::-webkit-details-marker]:hidden">ⓘ</summary>
          <div class="mt-2 space-y-1 rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">
            ${t.problem?a`<p class="wrap-break-word text-ink-2">${t.problem}</p>`:d}
            ${t.runsOn?a`<p class="wrap-break-word">Made by ${t.runsOn}.</p>`:d}
            <p class="wrap-break-word">Checked by ${n}.</p>
          </div>
        </details>`:d}
      </li>`}renderBackups(t){return a`
      <section class="min-w-0 overflow-hidden rounded-xl bg-surface ring-1 ring-inset ring-line">
        <h2 class="bg-hover/60 px-4 py-3 text-sm font-semibold text-ink">Backups</h2>
        ${t.length?a`<ul class="divide-y divide-line/70">${t.map(e=>this.renderBackup(e))}</ul>`:a`<p class="px-4 py-3.5 text-sm text-muted">Nothing of this project is backed up.</p>`}
      </section>`}fmtTime(t){return new Date(t*1e3).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}toggleHandoff(t){if(this.openHandoff===t){this.openHandoff=null;return}this.openHandoff=t,An(t)==null&&th(t).then(()=>this.requestUpdate())}renderHandoff(t){const e=this.openHandoff===t.id,i=t.inbound&&t.read_at==null,s=t.inbound?t.from_agent:t.to_agent;return a`
      <div data-row-key=${`message:${t.id}`}>
        <button type="button" class="w-full space-y-1 px-3 py-2.5 text-left hover:bg-hover" aria-expanded=${e} @click=${()=>this.toggleHandoff(t.id)}>
          <span class="block text-sm wrap-break-word text-ink ${i?"font-semibold":""}">${t.subject||"No subject"}</span>
          <span class="flex flex-wrap gap-x-2 text-xs text-muted">
            <span>${t.inbound?"From":"To"} ${s}</span>
            <span>${this.fmtTime(t.created_at)}</span>
            ${i?a`<span class="font-medium text-link">Unread</span>`:d}
          </span>
        </button>
        ${e?a`<pre class="px-3 py-2 text-[11px] leading-relaxed text-ink whitespace-pre-wrap break-words bg-bg border-t border-line max-h-72 overflow-y-auto">${An(t.id)??"Loading…"}</pre>`:d}
      </div>`}renderHandoffs(){const t=this.detail;if(!t?.messages.length)return d;const e=this.allHandoffs?t.messages:t.messages.slice(0,wb),i=this.project.unread;return this.renderDisclosure(i?`Handoffs · ${i} unread`:"Handoffs",a`
      <div class="border-t border-line">
        <div class="divide-y divide-line/60">${e.map(s=>this.renderHandoff(s))}</div>
        ${t.messages.length>e.length?a`<button type="button" class="px-3 py-2 text-xs text-link underline underline-offset-2" @click=${()=>this.allHandoffs=!0}>Show ${t.messages.length-e.length} more</button>`:t.more?a`<p class="px-3 py-2 text-xs text-muted">${t.more} older not shown.</p>`:d}
      </div>`)}renderLogo(t){const e=this.app?.icon??this.project.icon;return e?a`<img src=${e} alt="" class="${t} rounded-md object-contain bg-surface border border-line shrink-0" loading="lazy" />`:a`<span class="${t} rounded-md grid place-items-center bg-ink/10 text-ink text-sm font-semibold shrink-0">${this.project.name.charAt(0).toUpperCase()}</span>`}commitEdit(t,e,i){this.editingField=null;const s=i.trim();s!==(e??"")&&(t==="name"&&!s||this.patch({[t]:s||null}))}editableText(t,e,i){return this.editingField===t?a`<input data-editing type="text"
        class="w-full px-1.5 py-0.5 text-sm bg-surface border border-ink/50 rounded focus:outline-none"
        .value=${e??""}
        @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(this.editingField=null)}}
        @blur=${s=>this.commitEdit(t,e,s.target.value)} />`:a`
      <span class="flex min-w-0 items-start gap-1">
        <button type="button" class="group/e flex min-w-0 flex-1 items-start gap-1.5 rounded px-1 py-0.5 text-left hover:bg-hover ${i.display}"
          @click=${()=>this.editingField=t}>
          <span class="min-w-0 ${i.truncate===!1?"wrap-break-word":"truncate"} ${e?"":"text-muted font-normal"}">${e||i.placeholder||"Add"}</span>
          <span class="shrink-0 text-[11px] text-muted opacity-0 group-hover/e:opacity-100 group-focus-visible/e:opacity-100" aria-hidden="true">✎</span>
        </button>
        ${i.link?a`<a href=${i.link} target="_blank" rel="noopener" class="shrink-0 px-1 text-sm text-link" aria-label="Open repository">↗</a>`:d}
      </span>`}metaRow(t,e){return a`<dt class="text-xs text-muted">${t}</dt><dd class="min-w-0">${e}</dd>`}statusControl(t){return a`
      <div class="relative inline-block">
        <span class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${xb[t.status]}"></span>
        <select class="appearance-none bg-surface border border-line rounded-full pl-6 pr-7 py-1 text-xs text-ink hover:bg-hover focus:outline-none focus:border-ink cursor-pointer"
          title="Status"
          @change=${e=>void this.patch({status:e.target.value})}>
          ${vb.map(e=>a`<option value=${e} ?selected=${t.status===e}>${yb[e]}</option>`)}
        </select>
        <span class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted">▾</span>
      </div>`}toggleDocuments(){this.docsOpen=!this.docsOpen,this.docsOpen||(this.openDoc=null)}openDocument(t){this.openDoc=t,this.loadDocs(),this.updateComplete.then(()=>this.querySelector("#project-doc-heading")?.focus({preventScroll:this.wideReader}))}closeDocument(){this.openDoc=null,this.updateComplete.then(()=>this.docsButton?.focus({preventScroll:!0}))}renderDocuments(t){return!t.length||!this.docsOpen?d:a`
      <div id="project-documents" class="mt-5 border-t border-line pt-2">
        <ul aria-label="Project documents" class="max-h-64 divide-y divide-line/60 overflow-auto [scrollbar-gutter:stable]">
          ${t.map(e=>a`
            <li>
              <button type="button" aria-current=${this.openDoc===e.file?"true":"false"}
                class="flex w-full flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-lg px-2 py-2.5 text-left hover:bg-hover aria-[current=true]:bg-hover"
                @click=${()=>this.openDocument(e.file)}>
                <span class="min-w-0 wrap-anywhere text-sm font-medium">${e.file}</span>
                <span class="shrink-0 text-xs text-muted">${Po(e.updatedAt)??"Date unavailable"}</span>
              </button>
            </li>`)}
        </ul>
        ${this.wideReader?d:this.renderDocumentReader()}
      </div>`}renderDocumentReader(){const t=this.openDoc;if(!t)return d;const e=this.app?.docs?.find(o=>o.file===t),i=Po(e?.updatedAt),s=Po(e?.capturedAt),n=a`
      <header class="flex shrink-0 items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div class="min-w-0">
          <h2 id="project-doc-heading" tabindex="-1" class="wrap-anywhere text-base font-semibold">${t}</h2>
          <p class="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
            <span>${i?a`Last updated <time datetime=${e?.updatedAt}>${i}</time>`:"Update date unavailable"}</span>
            ${s?a`<span>Synced <time datetime=${e?.capturedAt}>${s}</time></span>`:d}
          </p>
        </div>
        <button type="button" aria-label="Close document" class="rounded-md px-2 text-lg leading-none text-muted hover:bg-hover hover:text-ink"
          @click=${()=>this.closeDocument()}>×</button>
      </header>
      ${Ba(t,a`
        <div class="min-h-0 flex-1 overflow-auto px-5 py-4 [scrollbar-gutter:stable]">
          ${e?.content?a`<article class="chat-md min-w-0 wrap-anywhere text-sm leading-relaxed">${X(er(e.content))}</article>`:this.docsFailed?a`<p class="text-sm text-muted">Couldn’t load this document.
                <button type="button" class="text-link underline" @click=${()=>void this.loadDocs()}>Try again</button></p>`:a`<p class="text-sm text-muted">${this.docsLoaded?"No content available.":"Loading…"}</p>`}
        </div>`)}`;return this.wideReader?a`<aside aria-labelledby="project-doc-heading"
          class="sticky top-4 mt-[4.25rem] mr-7 flex max-h-[calc(100dvh-8rem)] min-w-0 max-w-[50rem] flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-inset ring-line">${n}</aside>`:a`<section aria-labelledby="project-doc-heading"
          class="mt-3 flex max-h-[70dvh] min-w-0 flex-col overflow-hidden rounded-xl ring-1 ring-inset ring-line">${n}</section>`}renderCatalog(t,e){return a`
      ${t?a`<dl class="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
          ${this.metaRow("Purpose",this.editableText("purpose",t.purpose,{display:"text-sm text-ink",placeholder:"What it's for",truncate:!1}))}
          ${this.metaRow("Serves goal",this.editableText("goal",t.goal,{display:"text-sm text-ink",placeholder:"The goal it serves",truncate:!1}))}
        </dl>`:d}
      ${this.renderDisclosure("Technical details",a`
        <div class="space-y-4 border-t border-line px-4 py-3">
          ${t?a`
            <dl class="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
              ${this.metaRow("Stack",this.editableText("stack",t.stack,{display:"text-sm text-ink",placeholder:"Tech stack",truncate:!1}))}
              ${this.metaRow("Repo",this.editableText("repo",t.repo,{display:"text-xs font-mono text-ink break-all",placeholder:"Repo URL",link:t.repo,truncate:!1}))}
              ${this.metaRow("Local path",this.editableText("path",t.path,{display:"text-xs font-mono text-ink",placeholder:"Add path",truncate:!1}))}
            </dl>`:d}
          ${e?a`<p class="text-xs text-muted">Source <span class="font-mono wrap-break-word">${e}</span></p>`:d}
        </div>`,!1)}`}render(){const t=this.app,e=this.detail?.state,i=this.detail?.note??null,s=e&&Da(e.updated,this.staleDays);return a`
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
                  ${t?a`<div class="relative group/logo shrink-0 size-10">
                        <button type="button" class="block w-full h-full" title="Replace logo" @click=${()=>this.logoInput?.click()}>
                          ${this.renderLogo("size-10")}
                          <span aria-hidden="true" class="absolute inset-0 grid place-items-center rounded-md bg-black/55 text-white text-sm opacity-0 group-hover/logo:opacity-100 group-focus-within/logo:opacity-100 transition-opacity">↻</span>
                        </button>
                        ${t.icon?a`<button type="button" title="Remove logo" @click=${()=>void this.patch({icon:null})}
                              class="absolute -top-1.5 -right-1.5 size-4 grid place-items-center rounded-full bg-bg ring-1 ring-line text-[10px] leading-none text-muted hover:text-nsc-red opacity-0 group-hover/logo:opacity-100 focus-visible:opacity-100">×</button>`:d}
                        <input id="logo-file" type="file" accept="image/*" class="hidden" @change=${n=>void this.onLogoFile(n)} />
                      </div>`:this.renderLogo("size-10")}
                  <h1 class="min-w-0 flex-1 truncate text-xl font-semibold text-ink">
                    ${t?this.editableText("name",t.name,{display:"text-xl font-semibold text-ink"}):this.project.name}
                  </h1>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  ${t?this.statusControl(t):d}
                  ${e?a`
                    <span class="rounded-full border border-line px-2.5 py-1 text-xs ${s?"text-warn":"text-muted"}"
                      title=${e.updated??""}>Updated ${Zd(e.updated)}${s?" · needs review":""}</span>`:d}
                  ${t?.docs?.length?a`
                    <button id="project-docs-button" type="button" aria-controls="project-documents" aria-expanded=${this.docsOpen}
                      class="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-hover aria-expanded:bg-hover"
                      @click=${()=>this.toggleDocuments()}>Documents</button>`:d}
                </div>
              </div>
              ${e?.goal?a`<p class="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-2">${e.goal}</p>`:d}
              ${this.renderDocuments(t?.docs??[])}
            </header>
            <div class="space-y-5">
              ${this.renderState()}
              <div class="space-y-2">
                ${this.renderDecisions()}
                ${this.renderHandoffs()}
                ${t||i?this.renderDisclosure("Project details",a`
                  <div class="space-y-4 border-t border-line px-4 py-4">
                    ${this.renderCatalog(t,i)}
                    ${e?.by?a`<p class="text-xs text-muted">Updated by ${e.by}${e.where&&e.where!==this.project.name?` in ${e.where}`:""}</p>`:d}
                  </div>`):d}
              </div>
            </div>
          </div>
          ${this.wideReader?this.renderDocumentReader():d}
        </div>
      </div>`}};Ct([v({attribute:!1})],gt.prototype,"project",2);Ct([v({type:Number})],gt.prototype,"staleDays",2);Ct([h()],gt.prototype,"detail",2);Ct([h()],gt.prototype,"failed",2);Ct([h()],gt.prototype,"app",2);Ct([h()],gt.prototype,"docsOpen",2);Ct([h()],gt.prototype,"docsLoaded",2);Ct([h()],gt.prototype,"docsFailed",2);Ct([h()],gt.prototype,"openDoc",2);Ct([h()],gt.prototype,"wideReader",2);Ct([h()],gt.prototype,"openHandoff",2);Ct([h()],gt.prototype,"allHandoffs",2);Ct([h()],gt.prototype,"editingField",2);Ct([V("#logo-file")],gt.prototype,"logoInput",2);Ct([V("#project-docs-button")],gt.prototype,"docsButton",2);gt=Ct([$("project-detail")],gt);var Db=Object.defineProperty,Pb=Object.getOwnPropertyDescriptor,to=(t,e,i,s)=>{for(var n=s>1?void 0:s?Pb(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Db(e,i,n),n};let gs=class extends C{constructor(){super(...arguments),this.open=null,this.onProjectsLive=()=>{this.detail?this.detail.reloadState(!0):this.list?.reload(!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener("projects-live",this.onProjectsLive)}disconnectedCallback(){document.removeEventListener("projects-live",this.onProjectsLive),super.disconnectedCallback()}onClose(){this.open=null,this.list?.reload(!0)}render(){return a`
      <projects-list class="${this.open?"hidden":"flex"} flex-col h-full"
        @open-project=${t=>this.open=t.detail}></projects-list>
      ${this.open?a`<project-detail class="flex flex-col h-full" .project=${this.open} .staleDays=${this.list?.staleDays??14}
            @close-project=${()=>this.onClose()}></project-detail>`:d}
    `}};to([h()],gs.prototype,"open",2);to([V("projects-list")],gs.prototype,"list",2);to([V("project-detail")],gs.prototype,"detail",2);gs=to([$("office-section")],gs);var Ab=Object.defineProperty,Mb=Object.getOwnPropertyDescriptor,Yi=(t,e,i,s)=>{for(var n=s>1?void 0:s?Mb(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Ab(e,i,n),n};let wi=class extends C{constructor(){super(...arguments),this.embedded=!1,this.messages=[],this.activity=null,this.loading=!0,this.openId=null}connectedCallback(){super.connectedCallback(),this.refresh(),this.timer=setInterval(()=>void this.refresh(),15e3)}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearInterval(this.timer)}async refresh(){try{const[t,e]=await Promise.all([fetch("/api/inbox?lean=1"),fetch("/api/bus/activity")]);t.ok&&(this.messages=(await t.json()).messages),e.ok&&(this.activity=await e.json())}catch{}this.loading=!1}async markRead(t){await fetch(`/api/inbox/${t}/read`,{method:"POST"}),await this.refresh()}toggle(t){if(this.openId===t){this.openId=null;return}this.openId=t,An(t)==null&&th(t).then(()=>this.requestUpdate())}stateOf(t){const e=this.activity;return e?.quarantined.some(i=>i.id===String(t.id))?"quarantined":t.read_at!=null?"done":e?.live.includes(t.to_agent)?"working":"pending"}fmtTime(t){return new Date(t*1e3).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}ago(t){if(t==null)return"—";const e=Math.max(0,Math.floor((Date.now()-t)/1e3));return e<60?`${e}s`:e<3600?`${Math.floor(e/60)}m`:e<86400?`${Math.floor(e/3600)}h`:`${Math.floor(e/86400)}d`}renderStrip(){const t=this.activity;if(!t)return d;const e=t.live.length,i=e>0?{cls:"bg-emerald-500 animate-pulse",label:`${e} agent${e>1?"s":""} working now`}:t.stale?{cls:"bg-amber-500",label:"Dispatcher idle (no tick in 12m+)"}:{cls:"bg-ink/30",label:"Idle — waiting for the next tick"},s=this.messages.filter(n=>n.read_at==null).length;return a`
      <div class="flex items-center gap-2 px-4 py-2 border-b border-line shrink-0 bg-bg">
        <span class="w-2 h-2 rounded-full shrink-0 ${i.cls}"></span>
        <span class="text-xs text-ink font-medium">${i.label}</span>
        ${e>0?a`<span class="text-[11px] text-muted font-mono">${t.live.join(", ")}</span>`:d}
        <span class="ml-auto text-[11px] text-muted">
          ${s} pending · last tick ${this.ago(t.lastTickAt)} ago
          ${t.quarantined.length>0?a`· <span class="text-amber-600">${t.quarantined.length} quarantined</span>`:d}
        </span>
      </div>
    `}renderBadge(t){const i={pending:{label:"pending",cls:"bg-bg text-muted border border-line"},working:{label:"working",cls:"bg-amber-100 text-amber-700",pulse:!0},done:{label:"done",cls:"bg-emerald-50 text-emerald-700"},quarantined:{label:"quarantined",cls:"bg-red-100 text-red-700"}}[t];return a`<span class="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded ${i.cls}">
      ${i.pulse?a`<span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>`:d}${i.label}
    </span>`}renderRun(t){const e=this.activity?.handled[String(t.id)];if(!e)return d;const i=e.durationMs!=null?`${Math.round(e.durationMs/1e3)}s`:null,s=e.batchedWith.length?` · with ${e.batchedWith.map(n=>`#${n}`).join(", ")}`:"";return a`
      <div class="mt-2 flex items-start gap-2 px-2.5 py-1.5 bg-surface border-l-2 border-emerald-400 text-[11px] text-muted">
        <span class="mt-px text-emerald-600">⊙</span>
        <span class="flex-1 min-w-0">
          Answered by a read-only agent · ${this.ago(e.at)} ago${i?` · ${i}`:""}${e.exit!=null&&e.exit!==0?` · exit ${e.exit}`:""}${s}
          ${e.summary?a`<span class="block mt-1 text-ink/70 line-clamp-3 break-words">${e.summary}</span>`:d}
        </span>
      </div>
    `}renderMessage(t){const e=this.openId===t.id,i=this.stateOf(t),s=t.read_at==null;return a`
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
        ${e?a`
              <div class="px-4 pb-3">
                <pre class="text-[12px] leading-relaxed text-ink whitespace-pre-wrap break-words bg-surface border border-line rounded p-3 max-h-96 overflow-y-auto">${An(t.id)??"Loading…"}</pre>
                ${this.renderRun(t)}
                ${s?a`<button
                      type="button"
                      class="mt-2 text-xs px-3 py-1 border border-line rounded hover:bg-hover"
                      @click=${()=>void this.markRead(t.id)}
                    >Mark read</button>`:a`<span class="mt-2 inline-block text-[10px] text-muted">Read ${t.read_at?this.fmtTime(t.read_at):""}</span>`}
              </div>
            `:d}
      </li>
    `}renderGroup(t,e){return e.length===0?d:a`
      <section>
        <h3 class="px-4 py-2 text-xs font-semibold tracking-wide text-muted bg-surface sticky top-0 z-10">
          ${t} (${e.length})
        </h3>
        <ul>${e.map(i=>this.renderMessage(i))}</ul>
      </section>
    `}render(){const t=this.messages.filter(i=>i.read_at==null),e=this.messages.filter(i=>i.read_at!=null);return a`
      <div class="flex flex-col h-full">
        ${this.embedded?a`<p class="px-4 py-2 text-[11px] text-muted border-b border-line shrink-0">Handoffs between your agents, and the runs that answer them. They send, read, and reply on their own.</p>`:a`<header class="px-4 py-3 border-b border-line shrink-0">
              <div class="flex items-baseline justify-between">
                <h2 class="text-lg font-semibold text-ink">Inbox</h2>
                <span class="text-xs text-muted">${t.length} unread · ${this.messages.length} total</span>
              </div>
              <p class="text-[11px] text-muted mt-0.5">Handoffs between your agents, and the runs that answer them.</p>
            </header>`}

        ${this.renderStrip()}

        <div class="flex-1 min-h-0 overflow-y-auto">
          ${this.loading?a`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`:this.messages.length===0?a`<p class="px-4 py-3 text-xs text-muted">No messages yet. When one agent finishes something another needs, it leaves a note here.</p>`:a`${this.renderGroup("Unread",t)}${this.renderGroup("Read",e)}`}
        </div>
      </div>
    `}};Yi([v({type:Boolean})],wi.prototype,"embedded",2);Yi([h()],wi.prototype,"messages",2);Yi([h()],wi.prototype,"activity",2);Yi([h()],wi.prototype,"loading",2);Yi([h()],wi.prototype,"openId",2);wi=Yi([$("inbox-section")],wi);var _b=Object.defineProperty,Ib=Object.getOwnPropertyDescriptor,eo=(t,e,i,s)=>{for(var n=s>1?void 0:s?Ib(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&_b(e,i,n),n};const Ob=86400,Lb=5e3;function Fl(t){if(!t)return{type:"none"};try{return JSON.parse(t)}catch{return{type:"none"}}}function Rb(t){return t.label?t.label:t.type==="agent"?"Hand to an agent":t.type==="note"?"Open the note":t.type==="none"?"Got it":"Open"}function Nb(t){if(t.from)return t.from;const e=t.source.replace(/[-_]+/g," ").trim();return e?e.charAt(0).toUpperCase()+e.slice(1):"Mana"}function Fb(t){const i=Math.floor(Date.now()/1e3)-t;if(i<60)return"Just now";if(i<3600)return`${Math.floor(i/60)}m ago`;const s=new Date;s.setHours(0,0,0,0);const n=Math.floor(s.getTime()/1e3);return t>=n?`${Math.floor(i/3600)}h ago`:t>=n-Ob?"Yesterday":new Date(t*1e3).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}function Bb(t,e){t.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:"canvas"},bubbles:!0,composed:!0}));const i=()=>{let o=!1;return window.dispatchEvent(new CustomEvent("mana:open-note",{detail:{file:e,ack:()=>{o=!0}}})),o};if(i())return;const s=performance.now(),n=()=>{!i()&&performance.now()-s<4e3&&setTimeout(n,100)};setTimeout(n,50)}let bs=class extends C{constructor(){super(...arguments),this.store=new Uc(this,m,t=>({items:t.notifications,unread:t.notificationsUnread})),this.loaded=!1,this.aboutOpen=!1,this.handed=[],this.fresh=new Set,this.onVisible=()=>this.markSeenSoon()}connectedCallback(){super.connectedCallback(),this.loaded=m.getState().notifications.length>0,m.getState().loadNotifications().finally(()=>{this.loaded=!0}),document.addEventListener("visibilitychange",this.onVisible)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisible),this.seenTimer&&clearTimeout(this.seenTimer)}willUpdate(){for(const t of m.getState().notifications)t.read_at==null&&this.fresh.add(t.id)}updated(){this.markSeenSoon()}markSeenSoon(){this.seenTimer||document.visibilityState!=="visible"||m.getState().notificationsUnread!==0&&(this.seenTimer=setTimeout(()=>{this.seenTimer=void 0,this.isConnected&&document.visibilityState==="visible"&&m.getState().markAllNotificationsRead()},800))}act(t){const e=Fl(t.action);if(e.type==="agent")this.handed=[...this.handed,{row:t,to:e.to}],setTimeout(()=>{this.handed=this.handed.filter(i=>i.row.id!==t.id)},Lb);else if(e.type==="url")window.open(e.href,"_blank","noopener");else if(e.type==="note")Bb(this,e.file);else if(e.type==="mode"&&e.hash?.startsWith(`#/app/${e.mode}?`))location.hash===e.hash?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=e.hash;else if(e.type==="persona"||e.type==="mode"){if(t.kind==="circle-suggest"){try{localStorage.setItem("circle.intent","review")}catch{}document.dispatchEvent(new CustomEvent("circle-open-review"))}const i=e.type==="persona"?{persona:e.persona}:{mode:e.mode};this.dispatchEvent(new CustomEvent("notif-navigate",{detail:i,bubbles:!0,composed:!0}))}m.getState().actOnNotification(t.id)}dismiss(t){m.getState().dismissNotification(t)}render(){const t=this.store.state.notifications,e=new Set(this.handed.map(s=>s.row.id)),i=[...t.filter(s=>!e.has(s.id)),...this.handed.map(s=>s.row)].sort((s,n)=>n.created_at-s.created_at||n.id-s.id);return a`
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
          ${t.length>0?a`<button
                type="button"
                class="text-xs text-muted hover:text-ink px-2 py-1 rounded-md hover:bg-hover"
                @click=${()=>void m.getState().clearAllNotifications()}
              >Clear all</button>`:d}
        </div>
        ${i.length===0?this.loaded?a`<div class="px-4 py-12 text-center text-sm text-muted">You're all caught up.</div>`:d:a`<ul class="px-2 pb-4 space-y-0.5">${i.map(s=>this.renderCard(s))}</ul>`}
        <sc-dialog label="About notifications" ?open=${this.aboutOpen} @sc-hide=${()=>this.aboutOpen=!1}>
          <p class="text-muted leading-relaxed">
            Each card says what happened and has one button: it does the thing, or takes you where it gets done.
            Hand to an agent sends the details to that app's inbox, and the next agent session there picks them up.
            Cards clear themselves after 30 days, or sooner once they no longer apply.
          </p>
        </sc-dialog>
      </div>
    `}renderCard(t){const e=this.handed.find(n=>n.row.id===t.id);if(e){const n=e.to==="mana"?"Mana's":`${e.to.charAt(0).toUpperCase()}${e.to.slice(1)}'s`;return a`
        <li class="flex items-start gap-2.5 px-3 py-3 rounded-lg" role="status">
          <span class="mt-0.5 shrink-0 text-accent" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <p class="flex-1 min-w-0 text-sm text-muted leading-snug">
            Handed to an agent. ${n} inbox has it, and the next agent session there picks it up.
          </p>
        </li>
      `}const i=Fl(t.action),s=this.fresh.has(t.id);return a`
      <li class="group relative flex items-start gap-2.5 px-3 py-3 rounded-lg hover:bg-hover">
        <span
          class="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0 ${s?"bg-blue-500":"bg-transparent"}"
          aria-label=${s?"New":d}
        ></span>
        <div class="flex-1 min-w-0">
          <p class="text-sm text-ink leading-snug pr-6">${t.title}</p>
          ${t.body?a`<p class="text-xs text-muted mt-1 leading-snug whitespace-pre-line line-clamp-4">${t.body}</p>`:d}
          <div class="flex items-center justify-between gap-3 mt-1.5">
            <span class="text-[11px] text-muted truncate">${Nb(t)} · ${Fb(t.created_at)}</span>
            <button
              type="button"
              class="shrink-0 px-2 py-1 rounded-md text-xs font-semibold text-accent hover:bg-accent-soft"
              @click=${()=>this.act(t)}
            >${Rb(i)}</button>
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
    `}};eo([h()],bs.prototype,"loaded",2);eo([h()],bs.prototype,"aboutOpen",2);eo([h()],bs.prototype,"handed",2);bs=eo([$("notifications-section")],bs);var jb=Object.defineProperty,Ub=Object.getOwnPropertyDescriptor,io=(t,e,i,s)=>{for(var n=s>1?void 0:s?Ub(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&jb(e,i,n),n};let vs=class extends C{constructor(){super(...arguments),this.config=null,this.height="200px",this.label="Finance chart",this.chart=null,this.gen=0}render(){return this.height==="fill"?a`<div style="position:absolute;inset:0"><canvas role="img" aria-label=${this.label}></canvas></div>`:a`<div style="position:relative;height:${this.height};width:100%"><canvas role="img" aria-label=${this.label}></canvas></div>`}async updated(){const t=++this.gen,e=this.querySelector("canvas");if(!e||(this.chart&&(this.chart.destroy(),this.chart=null),!this.config))return;const{Chart:i}=await tt(async()=>{const{Chart:s}=await import("./auto-DhYMk4xX.js");return{Chart:s}},[]);t!==this.gen||!this.isConnected||(this.chart=new i(e,{...this.config,options:{...this.config.options,animation:!1}}))}disconnectedCallback(){super.disconnectedCallback(),this.chart?.destroy(),this.chart=null}};io([v({attribute:!1})],vs.prototype,"config",2);io([v({type:String})],vs.prototype,"height",2);io([v({type:String})],vs.prototype,"label",2);vs=io([$("finance-chart")],vs);var qb=Object.defineProperty,Hb=Object.getOwnPropertyDescriptor,$e=(t,e,i,s)=>{for(var n=s>1?void 0:s?Hb(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&qb(e,i,n),n};const zb=240,Wb=160;let te=class extends C{constructor(){super(...arguments),this.value="EUR",this.name="currency",this.options=[],this.saved=[],this.open=!1,this.q="",this.px=0,this.py=0,this.flipUp=!1,this._onDoc=t=>{this.open&&!this.contains(t.target)&&this.close()},this._onReflow=t=>{this.open&&(t&&t.target instanceof Node&&this.contains(t.target)||this.close())}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDoc),window.addEventListener("scroll",this._onReflow,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDoc),window.removeEventListener("scroll",this._onReflow,!0)}close(){this.open=!1,this.q=""}toggle(t){if(t.stopPropagation(),this.open){this.close();return}const e=t.currentTarget.getBoundingClientRect(),i=window.innerWidth,n=window.innerHeight-e.bottom,o=e.top;this.flipUp=n<zb+8&&o>n,this.py=this.flipUp?Math.max(8,e.top-4):e.bottom+4,this.px=Math.max(8,Math.min(e.left,i-Wb-8)),this.open=!0}pick(t){this.value=t,this.close(),this.dispatchEvent(new CustomEvent("currency-pick",{detail:t,bubbles:!0,composed:!0}))}updated(){this.open&&!window.matchMedia("(pointer: coarse)").matches&&this.querySelector("input.cs-search")?.focus()}render(){const t=this.q.trim().toUpperCase(),e=this.options.length?this.options:this.saved,i=t?e.filter(s=>s.includes(t)):[...this.saved.filter(s=>e.includes(s)),...e.filter(s=>!this.saved.includes(s))];return a`
      <input type="hidden" name=${this.name} .value=${this.value} />
      <button type="button" class="inline-flex h-8 items-center gap-1 px-2 text-xs uppercase bg-surface border border-line rounded hover:border-ink"
        @click=${s=>this.toggle(s)}>${this.value||"—"} <span class="text-[8px] text-muted">▾</span></button>
      ${this.open?a`<div class="rounded-lg border border-line bg-surface shadow-lg w-40"
            style="position:fixed;left:${this.px}px;${this.flipUp?`bottom:${window.innerHeight-this.py}px`:`top:${this.py}px`};z-index:50"
            @click=${s=>s.stopPropagation()}>
            <input type="text" class="cs-search w-full px-2 py-1.5 text-xs border-b border-line bg-bg focus:outline-none" placeholder="Search currency…"
              .value=${this.q} @input=${s=>{this.q=s.target.value}}
              @keydown=${s=>{s.key==="Enter"?(s.preventDefault(),i[0]&&this.pick(i[0])):s.key==="Escape"&&this.close()}} />
            <div class="max-h-52 overflow-y-auto py-1">
              ${i.length?i.map(s=>a`<button type="button"
                    class="flex w-full items-center justify-between px-3 py-1.5 text-sm hover:bg-hover ${s===this.value?"font-semibold text-ink":"text-ink"}"
                    @click=${()=>this.pick(s)}><span>${s}</span>${this.saved.includes(s)?a`<span class="text-[9px] text-muted">saved</span>`:d}</button>`):a`<div class="px-3 py-2 text-xs text-muted">No match</div>`}
            </div>
          </div>`:d}
    `}};$e([v({type:String})],te.prototype,"value",2);$e([v({type:String})],te.prototype,"name",2);$e([v({attribute:!1})],te.prototype,"options",2);$e([v({attribute:!1})],te.prototype,"saved",2);$e([h()],te.prototype,"open",2);$e([h()],te.prototype,"q",2);$e([h()],te.prototype,"px",2);$e([h()],te.prototype,"py",2);$e([h()],te.prototype,"flipUp",2);te=$e([$("currency-select")],te);var Kb=Object.defineProperty,Gb=Object.getOwnPropertyDescriptor,_=(t,e,i,s)=>{for(var n=s>1?void 0:s?Gb(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Kb(e,i,n),n};const Yb=["expenses","fixed","savings","donut"],Bl=["#6366f1","#8b5cf6","#ec4899","#f59e0b","#10b981","#06b6d4","#ef4444","#84cc16","#f97316","#14b8a6","#a855f7","#3b82f6","#eab308","#22c55e","#e11d48","#0ea5e9","#d946ef","#65a30d"],jl=t=>Bl[t%Bl.length],Vb=["🍎","🛒","🍕","🍔","☕","🍺","🚗","⛽","🏠","💡","💧","❤️","💊","🏥","🛍️","👕","🎬","🎮","🎵","✈️","🏖️","💻","📱","📶","🐤","👶","🎓","🎁","💰","🏦","📈","🐱","⚽","🏋️","🔧","📚","🎉","✂️","🌳","🚌"],Ys=[{key:"type",label:"Type"},{key:"category",label:"Category"},{key:"amount",label:"Amount"},{key:"frequency",label:"Frequency"},{key:"next",label:"Next due"},{key:"account",label:"Account"},{key:"end",label:"End"}],Qb=["type","amount","frequency","next","category"];function re(){return new Date().toISOString().slice(0,7)}function Ul(t,e){const[i,s]=t.split("-").map(Number),n=new Date(Date.UTC(i,s-1+e,1));return`${n.getUTCFullYear()}-${String(n.getUTCMonth()+1).padStart(2,"0")}`}function ts(t){const[e,i]=t.split("-").map(Number);return!e||!i?t:new Date(Date.UTC(e,i-1,1)).toLocaleDateString(void 0,{month:"short",year:"numeric",timeZone:"UTC"})}let A=class extends C{constructor(){super(...arguments),this.tab="budget",this.month=re(),this.loading=!0,this.loadError=!1,this.loadRevision=0,this.base="EUR",this.budget=null,this.expandedCat=null,this.catTxns=[],this.newCat="",this.newCatIcon="",this.emojiPickerFor=null,this.showHidden=!1,this.logDay=new Date().getDate(),this.networth=null,this.recurring=[],this.recurringLoaded=!1,this.recurringIncome=null,this.year=null,this.yearN=new Date().getUTCFullYear(),this.expandedYearMonth=null,this.yearMonthTxns=[],this.editingSavings=!1,this.editingGoals=!1,this.editingTxnId=null,this.savingTxn=!1,this.saveError="",this.savingAccount=!1,this.confirmDelete=null,this.showIncome=!1,this.incomeTxns=[],this.showAccountAdd=!1,this.editingBalanceId=null,this.showRecurringAdd=!1,this.editingRecurId=null,this.cancelingRecurId=null,this.recurringColumns=[...Qb],this.currencies=["EUR"],this.supportedCurrencies=[],this.lastCurrency="EUR",this.showSettings=!1,this.demoMode=!1,this.cards={savingsGoal:!0,fixedPayments:!0,expenseDonut:!0},this.recurringAsPaid=!1,this.showEnded=!1,this.budgetLayout=null,this.dragCardId=null,this.dropTarget=null,this._onOps=t=>{t.detail?.action==="refresh"&&this.refresh()},this._onCurrencyPick=t=>{const e=t.detail;e&&(this.lastCurrency=e,!this.currencies.includes(e)&&this.supportedCurrencies.includes(e)&&this.saveCurrencies([...this.currencies,e]))},this.onCardDragEnd=()=>{this.dragCardId=null,this.dropTarget=null}}connectedCallback(){super.connectedCallback(),this.loadSettings(),this.refresh(),document.addEventListener("ops-event",this._onOps),this.addEventListener("currency-pick",this._onCurrencyPick)}async loadSettings(){try{const t=await fetch("/api/finance/settings");if(!t.ok)return;const e=await t.json();Array.isArray(e.currencies)&&e.currencies.length&&(this.currencies=e.currencies),Array.isArray(e.supportedCurrencies)&&(this.supportedCurrencies=e.supportedCurrencies),e.lastCurrency&&(this.lastCurrency=e.lastCurrency),e.baseCurrency&&(this.base=e.baseCurrency),e.recurringColumns&&e.recurringColumns.length&&(this.recurringColumns=e.recurringColumns),e.cards&&(this.cards={...this.cards,...e.cards}),typeof e.recurringAsPaid=="boolean"&&(this.recurringAsPaid=e.recurringAsPaid),Array.isArray(e.budgetLayout)&&e.budgetLayout.length&&(this.budgetLayout=e.budgetLayout)}catch{}}renderCurrencySelect(t){const e=this.supportedCurrencies.length?this.supportedCurrencies:this.currencies;return a`<currency-select name="currency" .value=${t} .saved=${this.currencies}
      .options=${e.includes(t)?e:[t,...e]}></currency-select>`}async changeBaseCurrency(t){await this.post("/base-currency",{currency:t}),await this.loadSettings(),await this.refresh()}async saveCurrencies(t){await this.post("/currencies",{currencies:t}),await this.loadSettings()}addCurrency(t){!t||this.currencies.includes(t)||this.saveCurrencies([...this.currencies,t])}removeCurrency(t){t!==this.base&&this.saveCurrencies(this.currencies.filter(e=>e!==t))}toggleCard(t){this.cards={...this.cards,[t]:!this.cards[t]},this.post("/cards",{cards:{[t]:this.cards[t]}})}toggleRecurringAsPaid(){this.recurringAsPaid=!this.recurringAsPaid,(async()=>(await this.post("/recurring-as-paid",{value:this.recurringAsPaid}),await this.refresh()))()}renderSettings(){const t=this.supportedCurrencies.filter(i=>!this.currencies.includes(i)),e=[["savingsGoal","Savings goal"],["fixedPayments","Fixed payments"],["expenseDonut","Expense breakdown"]];return a`
      <section class="mana-card fin-settings" id="finance-settings">
        <div class="fin-card-header">
          <h2>Finance settings</h2>
          <button type="button" class="fin-icon-btn" aria-label="Close Finance settings"
            @click=${()=>{this.showSettings=!1}}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>
        </div>
        <div class="fin-settings-grid">
          <label for="finance-base">Base currency</label>
          <select id="finance-base" class="fin-field"
            @change=${i=>void this.changeBaseCurrency(i.target.value)}>
            ${(this.supportedCurrencies.length?this.supportedCurrencies:this.currencies).map(i=>a`<option value=${i} ?selected=${i===this.base}>${i}</option>`)}
          </select>
          <span>My currencies</span>
          <div class="fin-currencies">
            ${this.currencies.map(i=>a`<span>
              ${i}
              ${i!==this.base?a`<button type="button" class="fin-icon-btn" aria-label=${`Remove ${i}`}
                @click=${()=>this.removeCurrency(i)}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>`:d}
            </span>`)}
            ${t.length?a`<select class="fin-field" aria-label="Add currency"
              @change=${i=>{const s=i.target;s.value&&this.addCurrency(s.value),s.value=""}}>
              <option value="">Add currency</option>
              ${t.map(i=>a`<option value=${i}>${i}</option>`)}
            </select>`:d}
          </div>
          <h3>Budget</h3>
          <span>Expense categories</span>
          <button type="button" class="fin-text-btn justify-self-start" aria-label="Edit categories"
            @click=${()=>{this.showSettings=!1,this.setTab("budget"),this.editingGoals||this.toggleEditGoals()}}>Edit</button>
          ${e.map(([i,s])=>a`<span>${s}</span>
            <sc-toggle .label=${s} .checked=${this.cards[i]} @sc-change=${()=>this.toggleCard(i)}></sc-toggle>`)}
          <span class="fin-settings-info">Count recurring payments as spent
            <button type="button" class="fin-icon-btn" aria-label="About counting recurring payments as spent"
              popovertarget="finance-recurring-help"><sc-icon name="lucide-info" aria-hidden="true"></sc-icon></button>
            <span id="finance-recurring-help" popover="auto" class="fin-info-popover">Include this month’s recurring expenses in Spent from day one. Otherwise, they appear as due until paid.</span>
          </span>
          <sc-toggle label="Count recurring payments as spent" .checked=${this.recurringAsPaid} @sc-change=${()=>this.toggleRecurringAsPaid()}></sc-toggle>
          <h3>Recurring</h3>
          <span>Table columns</span>
          <div class="fin-column-choices" role="group" aria-label="Recurring table columns">
            ${Ys.map(i=>{const s=this.recurringColumns.includes(i.key);return a`<button type="button" class="fin-text-btn" aria-pressed=${s} @click=${()=>this.toggleColumn(i.key)}>
                <sc-icon name="lucide-${s?"check":"plus"}" aria-hidden="true"></sc-icon>${i.label}</button>`})}
          </div>
        </div>
      </section>`}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("ops-event",this._onOps),this.removeEventListener("currency-pick",this._onCurrencyPick)}updated(t){["tab","month","yearN","expandedCat","showIncome","budget"].some(i=>t.has(i))&&this.publishView()}publishView(){const t={budget:"Budget",recurring:"Recurring",networth:"Net worth",year:"Year"};let e;if(this.tab==="budget"){if(e=`${ts(this.month)}`,this.showIncome&&(e+=", income panel open"),this.expandedCat!=null){const i=this.budget?.categories.find(s=>s.id===this.expandedCat);e+=`, expanded category "${i?.name??this.expandedCat}" (this month's transactions listed)`}}else this.tab==="year"?e=`${this.yearN} · spending-by-category chart + monthly income/spent/saved table`:this.tab==="networth"?e=`${ts(this.month)} · accounts grouped by bucket + net-worth trend`:e="recurring income/expenses table";m.getState().setViewContext({tool:"finance",summary:`Finance · ${t[this.tab]} tab · ${e}`})}async refresh(){const t=++this.loadRevision,{tab:e,month:i,yearN:s}=this,n=()=>t===this.loadRevision,o=async r=>{const l=await fetch(`/api/finance${r}`);if(!l.ok)throw new Error("Finance request failed");return l.json()};this.loading=!0,this.loadError=!1;try{if(e==="budget"){const r=await o(`/budget?month=${i}`);if(!n())return;this.budget=r,this.base=r.baseCurrency,await Promise.all([this.expandedCat==null?void 0:this.loadCatTxns(this.expandedCat),this.showIncome?this.loadIncomeTxns():void 0])}else if(e==="networth"){const r=await o(`/networth?month=${i}`);if(!n())return;this.networth=r,this.base=r.baseCurrency}else if(e==="recurring"){const[r,l,c]=await Promise.all([o("/recurring"),o("/settings").catch(()=>null),o(`/budget?month=${re()}`).catch(()=>null)]);if(!n())return;this.recurring=r.items,this.recurringLoaded=!0,l?.recurringColumns?.length&&(this.recurringColumns=l.recurringColumns),this.recurringIncome=c?c.income.actual+(c.income.committed??0):null,c&&(this.base=c.baseCurrency)}else{const r=await o(`/year?year=${s}`);if(!n())return;this.year=r,this.base=r.baseCurrency}}catch{n()&&(this.loadError=!0)}finally{n()&&(this.loading=!1)}}async loadCatTxns(t){const e=this.month;try{const i=await fetch(`/api/finance/transactions?month=${e}&categoryId=${t}`);if(!i.ok)return;const{items:s}=await i.json();this.month===e&&this.expandedCat===t&&(this.catTxns=s)}catch{}}async loadIncomeTxns(){const t=this.month;try{const e=await fetch(`/api/finance/transactions?month=${t}&type=income`);if(!e.ok)return;const{items:i}=await e.json();this.month===t&&this.showIncome&&(this.incomeTxns=i)}catch{}}async toggleIncome(){this.showIncome=!this.showIncome,this.showIncome&&(this.incomeTxns=[],await this.loadIncomeTxns())}async post(t,e){await fetch(`/api/finance${t}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)})}async del(t){await fetch(`/api/finance${t}`,{method:"DELETE"})}async patch(t,e){await fetch(`/api/finance${t}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)})}fmt(t,e=this.base,i=0){try{return new Intl.NumberFormat(void 0,{style:"currency",currency:e,currencyDisplay:"narrowSymbol",minimumFractionDigits:0,maximumFractionDigits:i}).format(t)}catch{return`${Math.round(t)} ${e}`}}fmtShort(t){const e=Math.abs(t),i=e>=1e3?`${(t/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(t));return`${this.base==="EUR"?"€":""}${i}`}infoTip(t,e){return a`<button type="button" class="fin-info-btn" title=${e} aria-label=${e} popovertarget=${t}>
        <sc-icon name="lucide-info" aria-hidden="true"></sc-icon></button>
      <span id=${t} popover="auto" class="fin-info-popover">${e}</span>`}stat(t,e,i=""){return a`<div class="fin-stat">
      <span>${t}${i?this.infoTip(`fin-info-${t.replace(/\W+/g,"-").toLowerCase()}`,i):d}</span>
      <strong class="tabular-nums">${this.fmt(e,this.base,2)}</strong>
    </div>`}renderUtilities(){return a`<div class="fin-utilities">
      <button type="button" class="fin-icon-btn" aria-label="Hide amounts" aria-pressed=${this.demoMode}
        @click=${()=>{this.demoMode=!this.demoMode}}><sc-icon name="lucide-${this.demoMode?"eye-off":"eye"}" aria-hidden="true"></sc-icon></button>
      <button type="button" class="fin-icon-btn" aria-label="Finance settings" aria-expanded=${this.showSettings}
        @click=${()=>this.toggleSettings()}><sc-icon name="lucide-settings" aria-hidden="true"></sc-icon></button>
    </div>`}summary(t,e,i=d,s=""){return a`<section class="fin-summary" aria-label=${t}>
      ${this.renderUtilities()}
      ${this.renderPeriod()}
      ${i}
      <div class="fin-headline">
        <span>${t}${s?this.infoTip("fin-info-headline",s):d}</span>
        <strong class="tabular-nums ${e<0?"fin-negative":""}">${this.fmt(e,this.base,2)}</strong>
      </div>
    </section>`}renderPeriod(){if(this.tab==="recurring")return a`<div class="fin-period"><span class="fin-period-label">${ts(re())}</span></div>`;const t=this.tab==="year",e=t?String(this.yearN):ts(this.month),i=t?"year":"month",s=n=>t?this.gotoYear(n):this.gotoMonth(n);return a`<div class="fin-period" role="group" aria-label=${`Browse by ${i}`}>
      <button type="button" class="fin-icon-btn" aria-label=${`Previous ${i}`} @click=${()=>s(-1)}>
        <sc-icon name="lucide-chevron-left" aria-hidden="true"></sc-icon>
      </button>
      ${!t&&this.month!==re()?a`<button type="button" class="fin-period-label" aria-label=${`${e}. Jump to current month`}
            @click=${()=>this.toCurrentMonth()}>${e}</button>`:a`<span class="fin-period-label">${e}</span>`}
      <button type="button" class="fin-icon-btn" aria-label=${`Next ${i}`} @click=${()=>s(1)}>
        <sc-icon name="lucide-chevron-right" aria-hidden="true"></sc-icon>
      </button>
    </div>`}iconUrl(t){if(!/\p{Extended_Pictographic}/u.test(t))return null;const i=[.../\u200D/.test(t)?t:t.replace(/\uFE0F/g,"")].map(s=>s.codePointAt(0).toString(16)).join("-");return i?`/twemoji/${i}.svg`:null}renderIcon(t){if(!t)return a`<span class="text-muted text-sm">•</span>`;const e=this.iconUrl(t);return e?a`<img src=${e} alt="" class="w-5 h-5 select-none" draggable="false"
          @error=${i=>{i.target.replaceWith(Object.assign(document.createElement("span"),{className:"text-sm",textContent:t}))}} />`:a`<span class="text-sm">${t}</span>`}setTab(t){this.tab!==t&&(this.tab=t,this.saveError="",this.querySelector(".fin-scroll")?.scrollTo({top:0}),this.refresh())}toggleSettings(){this.showSettings=!this.showSettings,this.showSettings&&this.updateComplete.then(()=>{this.querySelector(".fin-scroll")?.scrollTo({top:0})})}gotoMonth(t){this.month=Ul(this.month,t),this.logDay=this.defaultLogDay(),this.expandedCat=null,this.editingSavings=!1,this.refresh()}toCurrentMonth(){const t=re();this.month!==t&&(this.month=t,this.logDay=this.defaultLogDay(),this.expandedCat=null,this.editingSavings=!1,this.refresh())}daysInMonth(t){const[e,i]=t.split("-").map(Number);return new Date(Date.UTC(e,i,0)).getUTCDate()}defaultLogDay(){return this.month===re()?new Date().getDate():this.daysInMonth(this.month)}stepDay(t){const e=this.daysInMonth(this.month);this.logDay=Math.min(e,Math.max(1,this.logDay+t))}fmtLogDay(){const[t,e]=this.month.split("-").map(Number),i=Math.min(this.logDay,this.daysInMonth(this.month));return new Date(Date.UTC(t,e-1,i)).toLocaleDateString(void 0,{weekday:"short",day:"numeric",timeZone:"UTC"})}renderDayPicker(){return a`
      <div class="fin-day-picker" role="group" aria-label="Transaction date">
        <button type="button" class="fin-icon-btn" aria-label="Earlier day"
          @click=${()=>this.stepDay(-1)}>‹</button>
        <span class="min-w-[3.25rem] text-center text-sm tabular-nums text-ink select-none">${this.fmtLogDay()}</span>
        <button type="button" class="fin-icon-btn" aria-label="Later day"
          @click=${()=>this.stepDay(1)}>›</button>
      </div>
    `}async toggleCat(t){if(this.expandedCat===t){this.expandedCat=null,this.catTxns=[];return}this.catTxns=[],this.expandedCat=t,await this.loadCatTxns(t)}async addCategory(){const t=this.newCat.trim();t&&(await this.post("/category",{name:t,icon:this.newCatIcon||null}),this.newCat="",this.newCatIcon="",this.emojiPickerFor=null,await this.refresh())}pickEmoji(t,e){if(t==="new"){this.newCatIcon=e,this.emojiPickerFor=null;return}(async()=>(await this.patch(`/category/${t}`,{icon:e||null}),this.emojiPickerFor=null,await this.refresh()))()}saveCatName(t,e){const i=e.trim();i&&this.patch(`/category/${t}`,{name:i})}renderEmojiPalette(t){return a`
      <div class="px-4 py-2 border-t border-line bg-bg/40 flex flex-wrap gap-1" @click=${e=>e.stopPropagation()}>
        ${Vb.map(e=>a`<button type="button" class="w-7 h-7 rounded hover:bg-hover flex items-center justify-center text-lg leading-none"
            @click=${()=>this.pickEmoji(t,e)}>${e}</button>`)}
        <button type="button" class="px-2 text-[11px] text-muted hover:text-ink self-center" @click=${()=>this.pickEmoji(t,"")}>none</button>
      </div>
    `}async logTxn(t,e,i,s,n,o){if(!Number.isFinite(i)||i<=0)return;if(!(await fetch("/api/finance/transaction",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({type:e,amount:i,currency:s||this.base,categoryId:t,name:n,date:o})})).ok)throw new Error("Transaction save failed");await this.refresh()}async setBudget(t,e){Number.isFinite(e)&&(await this.post("/budget",{categoryId:t,amount:e,month:this.month}),await this.refresh())}toggleEditGoals(){this.editingGoals=!this.editingGoals,this.emojiPickerFor=null,this.editingGoals?this.expandedCat=null:this.refresh()}saveGoalInline(t,e){!Number.isFinite(e)||e<0||this.post("/budget",{categoryId:t,amount:e,month:this.month})}async deleteTxn(t){await this.del(`/transaction/${t}`),await this.refresh()}startEditTxn(t){t.recurring_id==null&&(this.editingTxnId=t.id)}onSaveTxn(t,e){t.preventDefault();const i=t.target,s=i.elements.namedItem("date")?.value||e.date,n=i.elements.namedItem("name")?.value.trim()??"",o=Number(i.elements.namedItem("amount")?.value),r=(i.elements.namedItem("currency")?.value||e.original_currency).toUpperCase().trim();!Number.isFinite(o)||o<=0||this.saveTxnEdit(e.id,{date:s,name:n,amount:o,currency:r})}async saveTxnEdit(t,e){await this.patch(`/transaction/${t}`,e),this.editingTxnId=null,await this.refresh()}async archiveCategory(t){await this.patch(`/category/${t.id}`,{active:0}),this.expandedCat=null,await this.refresh()}async restoreCategory(t){await this.patch(`/category/${t}`,{active:1}),await this.refresh()}deleteCategoryHard(t){this.confirmDelete={path:`/category/${t.id}`,title:`Delete ${t.name}?`,detail:"This permanently removes the category."}}async removeConfirmed(){const t=this.confirmDelete;if(t)try{if(!(await fetch(`/api/finance${t.path}`,{method:"DELETE"})).ok)throw new Error("Delete failed");this.confirmDelete=null,this.editingRecurId=null,await this.refresh()}catch{this.confirmDelete=null,this.saveError="Couldn’t delete the item. Try again."}}onQuickAdd(t,e,i){t.preventDefault();const s=t.target,n=Number(s.elements.namedItem("amount")?.value),o=(s.elements.namedItem("currency")?.value||this.base).toUpperCase().trim(),r=s.elements.namedItem("name")?.value.trim()||"";this.lastCurrency=o;const l=Math.min(this.logDay,this.daysInMonth(this.month)),c=`${this.month}-${String(l).padStart(2,"0")}`;!Number.isFinite(n)||n<=0||this.savingTxn||(this.savingTxn=!0,this.saveError="",this.logTxn(e,i,n,o,r,c).then(()=>s.reset()).catch(()=>{this.saveError="Couldn’t log the transaction. Try again."}).finally(()=>{this.savingTxn=!1}))}renderBar(t){return a`
      <div class="h-1.5 w-full rounded-full bg-line overflow-hidden">
        <div class="h-full rounded-full bg-accent-auto" style="width:${Math.min(100,t)}%"></div>
      </div>
    `}renderQuickAdd(t,e){return a`
      <form class="fin-quick-add" @submit=${i=>this.onQuickAdd(i,t,e)}>
        <div>
          <label>Amount<input name="amount" type="number" min="0.01" step="any" inputmode="decimal" required class="fin-field" /></label>
          ${this.renderCurrencySelect(this.lastCurrency)}
          ${this.renderDayPicker()}
        </div>
        <div>
          <label>Description<input name="name" type="text" class="fin-field" /></label>
          <button type="submit" class="fin-primary" ?disabled=${this.savingTxn}>Log ${e}</button>
        </div>
      </form>
    `}renderTxnRow(t){const e=t.recurring_id!=null;return this.editingTxnId===t.id?a`
        <li class="py-1">
          <form class="flex flex-wrap items-center gap-1.5 text-sm" @submit=${i=>this.onSaveTxn(i,t)}>
            <mana-date-picker name="date" label="Date" .value=${t.date}
              field-class="px-1.5 py-1 text-xs bg-surface border border-line rounded"></mana-date-picker>
            <input name="name" type="text" .value=${t.name??""} placeholder="what for…"
              class="flex-1 min-w-[5rem] px-2 py-1 bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            <input name="amount" type="number" step="0.01" inputmode="decimal" .value=${String(t.original_amount)}
              class="w-20 px-2 py-1 text-right bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            ${this.renderCurrencySelect(t.original_currency)}
            <button type="submit" class="px-2 py-1 text-xs rounded border border-ink text-ink hover:bg-hover">Save</button>
            <button type="button" class="sm:hidden px-2 py-1 text-xs text-muted hover:text-red-500" @click=${()=>{this.editingTxnId=null,this.deleteTxn(t.id)}}>Delete</button>
            <button type="button" class="px-2 py-1 text-xs text-muted hover:text-ink" @click=${()=>{this.editingTxnId=null}}>Cancel</button>
          </form>
        </li>
      `:a`
      <li class="group flex items-center gap-2 py-1 text-sm ${e?"italic":""}">
        <span class="text-muted text-xs w-16 shrink-0 ${e?"":"cursor-pointer"}" @click=${()=>this.startEditTxn(t)}>${t.date.slice(5)}</span>
        <span class="flex-1 min-w-0 truncate ${e?"text-muted":"text-ink cursor-pointer hover:underline decoration-dotted underline-offset-2"}"
          @click=${()=>this.startEditTxn(t)} title=${e?"":"Edit"}>
          ${e?a`<span class="not-italic" title="Recurring — manage in the Recurring tab">↻ </span>`:d}${t.name||(t.type==="income"?"income":"—")}
        </span>
        <span class="shrink-0 tabular-nums ${e?"":"cursor-pointer"} ${t.type==="income"?"text-green-600":e?"text-muted":"text-ink"}"
          @click=${()=>this.startEditTxn(t)}>
          ${t.base!=null?this.fmt(t.base,this.base,2):this.fmt(t.original_amount,t.original_currency,2)}
        </span>
        ${t.original_currency!==t.baseCurrency?a`<span class="text-[10px] text-muted shrink-0">${t.original_amount} ${t.original_currency}</span>`:d}
        ${e?a`<span class="w-3 shrink-0"></span>`:a`<button type="button" class="text-[10px] text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 shrink-0"
              @click=${()=>void this.deleteTxn(t.id)} title="Delete">×</button>`}
      </li>
    `}renderCatTxns(){return this.catTxns.length?a`
      <ul class="px-3 pb-1">
        ${this.catTxns.map(t=>this.renderTxnRow(t))}
      </ul>
    `:a`<p class="px-3 py-2 text-xs text-muted">No transactions this month.</p>`}renderCategory(t,e=!1){const i=this.editingGoals,s=this.expandedCat===t.id&&!i&&!e,n=t.committed??0,o=t.spent+n,r=t.budget>0&&o>t.budget,c=t.budget>0&&o>0?a`<span class="fin-category-progress" aria-hidden="true">
          <span class=${r?"fin-over":""} style="width:${Math.min(100,100*o/t.budget)}%"></span>
        </span>`:d,u=a`
      ${this.renderIcon(t.icon)}
      <span class="fin-category-name">${t.name}${c}</span>`;return a`
      <li class="fin-row-item" data-category=${t.id}>
        <div class="fin-category-row ${s?"fin-row-open":""}">
          ${i?a`<div class="fin-category-identity">
            <button type="button" class="fin-icon-btn" aria-label=${`Change icon for ${t.name}`}
              @click=${p=>{p.stopPropagation(),this.emojiPickerFor=this.emojiPickerFor===t.id?null:t.id}}>${this.renderIcon(t.icon)}</button>
            <input class="fin-field" type="text" aria-label=${`Name of ${t.name}`} .value=${t.name}
              @change=${p=>this.saveCatName(t.id,p.target.value)} />
          </div>`:e?a`<div class="fin-category-identity">${u}</div>`:a`<button type="button" class="fin-category-identity fin-category-trigger" aria-expanded=${s}
                @click=${()=>void this.toggleCat(t.id)}>${u}</button>`}
          <div class="fin-category-bar">${i||e?d:c}</div>
          <div class="fin-category-actual">
            ${t.spent||n?a`<strong class="tabular-nums ${r?"fin-negative":""}">${this.fmt(t.spent,this.base,2)}</strong>`:d}
            ${n>0?a`<small class="tabular-nums">${this.fmt(n,this.base,2)} due</small>`:d}
          </div>
          ${i?a`<input class="fin-field fin-goal-field tabular-nums" type="number" min="0" step="any" inputmode="decimal"
            aria-label=${`Budget goal for ${t.name}`} .value=${t.budget>0?String(t.budget):""}
            @change=${p=>this.saveGoalInline(t.id,Number(p.target.value))} />`:a`<span class="fin-category-goal tabular-nums">${t.budget>0?this.fmt(t.budget):d}</span>`}
          ${e?a`<div class="fin-category-actions">
            <button type="button" class="fin-text-btn" @click=${()=>void this.restoreCategory(t.id)}>Unhide</button>
            <button type="button" class="fin-text-btn fin-negative" @click=${()=>void this.deleteCategoryHard(t)}>Delete</button>
          </div>`:i?a`<div class="fin-category-actions">
            <button type="button" class="fin-text-btn" @click=${()=>void this.archiveCategory(t)}>Hide</button>
          </div>`:d}
        </div>
        ${i&&this.emojiPickerFor===t.id?this.renderEmojiPalette(t.id):d}
        ${s?a`<div class="fin-category-detail">
          ${this.renderQuickAdd(t.id,"expense")}
          ${this.renderCatTxns()}
        </div>`:d}
      </li>
    `}renderIncomePanel(){const t=this.budget?.income.committedItems??[],e=this.incomeTxns.reduce((n,o)=>n+(o.base??0),0),i=t.reduce((n,o)=>n+o.base,0),s=n=>new Date(`${n}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"});return a`
      <div class="mana-card overflow-hidden">
        <div class="flex items-center justify-between px-4 py-2 border-b border-line bg-bg/40">
          <span class="text-[10px] text-muted">Income · ${ts(this.month)}</span>
          <span class="text-sm font-semibold tabular-nums text-emerald-600">${this.fmt(e+i)}</span>
        </div>
        ${this.incomeTxns.length||t.length?a`<ul class="px-3 py-1">
              ${this.incomeTxns.map(n=>this.renderTxnRow(n))}
              ${t.map(n=>a`
                <li class="flex items-center gap-2 py-1 text-sm italic text-muted" title="Expected recurring income">
                  <span class="text-xs w-16 shrink-0">${s(n.date)}</span>
                  <span class="flex-1 min-w-0 truncate"><span class="not-italic">↻ </span>${n.name}</span>
                  <span class="shrink-0 tabular-nums text-emerald-600/70">${this.fmt(n.base)}</span>
                  <span class="text-[10px] shrink-0">expected</span>
                </li>`)}
            </ul>`:a`<p class="px-4 py-2 text-xs text-muted">No income logged this month.</p>`}
        <div class="border-t border-line">${this.renderQuickAdd(null,"income")}</div>
      </div>
    `}presentCards(t){const e=this.cards.expenseDonut&&t.categories.some(i=>i.spent>0);return Yb.filter(i=>i==="expenses"?!0:i==="savings"?this.cards.savingsGoal:i==="fixed"?this.cards.fixedPayments&&t.fixedPayments.count>0:e)}effectiveLayout(t){const e=this.presentCards(t),i=new Set(e),s=(this.budgetLayout??[]).filter(o=>i.has(o.id)).map(o=>({id:o.id,span:1})),n=new Set(s.map(o=>o.id));for(const o of e)n.has(o)||s.push({id:o,span:1});return s}async saveBudgetLayout(t){this.budgetLayout=t,await this.post("/budget-layout",{layout:t})}onCardDragStart(t,e){if(this.dragCardId=e,t.dataTransfer){t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",e);const i=t.currentTarget.closest("[data-card]");i&&t.dataTransfer.setDragImage(i,24,16)}}dropModeFor(t,e){const i=e.getBoundingClientRect();return(t.clientY-i.top)/i.height<.5?"stack-before":"stack-after"}onCardDragOver(t,e){if(!this.dragCardId||e===this.dragCardId||e==="expenses")return;t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="move");const i=this.dropModeFor(t,t.currentTarget);(this.dropTarget?.id!==e||this.dropTarget?.mode!==i)&&(this.dropTarget={id:e,mode:i})}onCardDrop(t,e){t.preventDefault();const i=this.dragCardId,s=this.dropTarget?.mode;if(this.dragCardId=null,this.dropTarget=null,!i||!s||i===e||!this.budget)return;const n=this.effectiveLayout(this.budget),o=n.find(c=>c.id===i);if(!o)return;const r=n.filter(c=>c.id!==i),l=r.findIndex(c=>c.id===e);l<0||(r.splice(s==="stack-before"?l:l+1,0,o),this.saveBudgetLayout(r))}cardContent(t,e,i){return t==="expenses"?this.renderExpensesCard(e):t==="savings"?this.renderSavingsCard(e,i):t==="fixed"?this.renderFixedCard(e,i):this.renderExpenseDonut(e)}renderDropIndicator(t){const e="pointer-events-none absolute z-20 rounded-full bg-blue-500",i=t==="stack-before"?`${e} -top-2 left-2 right-2 h-1`:`${e} -bottom-2 left-2 right-2 h-1`;return a`<div class=${i}></div>`}renderCardTile(t,e,i,s=!1){const n=this.dropTarget?.id===t?this.dropTarget.mode:null;return a`
      <div data-card=${t} class="group relative min-w-0 w-full ${s?"fin-fill":""}"
        @dragover=${o=>this.onCardDragOver(o,t)}
        @drop=${o=>this.onCardDrop(o,t)}>
        ${e}
        ${i?a`<button type="button" draggable="true" title="Drag to rearrange"
          class="hidden @2xl:flex absolute top-1.5 right-full z-10 h-6 w-4 items-center justify-center rounded-md
                 text-sm text-muted/60 hover:text-ink hover:bg-hover cursor-grab active:cursor-grabbing
                 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
          aria-label="Drag to rearrange"
          @dragstart=${o=>this.onCardDragStart(o,t)}
          @dragend=${this.onCardDragEnd} @click=${o=>o.stopPropagation()}>
          <sc-icon name="lucide-grip-vertical"></sc-icon>
        </button>`:d}
        ${n?this.renderDropIndicator(n):d}
      </div>
    `}renderCardGrid(t,e){const i=this.effectiveLayout(t).filter(n=>n.id!=="expenses"),s=(n,o=!1)=>this.renderCardTile(n,this.cardContent(n,t,e),n!=="expenses"&&i.length>1,o);return a`
      <div class="fin-card-grid ${i.length?"":"fin-card-grid-solo"}">
        <div class="min-w-0 w-full">${s("expenses")}</div>
        ${i.length?a`<div class="fin-side-column">
          ${i.map((n,o)=>s(n.id,o===i.length-1))}
        </div>`:d}
      </div>
    `}renderExpensesCard(t){const e=t.categories.filter(s=>s.active===1),i=t.categories.filter(s=>s.active===0);return a`
      <section class="mana-card fin-expenses" aria-label="Expenses">
        <div class="fin-card-header">
          <h2>Expenses</h2>
          ${this.editingGoals?a`<button type="button" class="fin-text-btn"
            @click=${()=>this.toggleEditGoals()}>Done</button>`:d}
        </div>
        ${this.editingGoals?a`
              ${this.emojiPickerFor==="new"?this.renderEmojiPalette("new"):d}
              <div class="flex gap-2 px-3 py-2 border-t border-line">
                <button type="button" class="w-9 h-9 shrink-0 rounded-lg border border-line flex items-center justify-center hover:bg-hover"
                  aria-label="Pick an icon" @click=${()=>{this.emojiPickerFor=this.emojiPickerFor==="new"?null:"new"}}>
                  ${this.newCatIcon?this.renderIcon(this.newCatIcon):a`<sc-icon name="lucide-image-plus" class="text-muted" aria-hidden="true"></sc-icon>`}
                </button>
                <input type="text" placeholder="Category name" aria-label="Category name" .value=${this.newCat}
                  class="flex-1 min-w-0 px-3 py-1.5 text-sm bg-bg border border-line rounded-lg focus:outline-none focus:border-ink"
                  @input=${s=>{this.newCat=s.target.value}}
                  @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),this.addCategory())}} />
                <button type="button" class="fin-primary"
                  @click=${()=>void this.addCategory()}>Add category</button>
              </div>`:d}
        ${e.length?a`<div class="fin-category-row fin-category-head">
          <span>Category</span><span class="fin-category-bar"></span><span>Spent</span><span>Goal</span>
        </div>`:d}
        <ul>
          ${e.length?e.map(s=>this.renderCategory(s)):a`<li class="fin-empty">Add a category to start logging expenses.</li>`}
        </ul>
        ${i.length?a`
              <div class="fin-hidden-section">
                <button type="button" class="px-4 py-2 text-[11px] ${this.showHidden?"text-ink":"text-muted"} hover:text-ink"
                  @click=${()=>{this.showHidden=!this.showHidden}}>Hidden categories (${i.length})</button>
                ${this.showHidden?a`<ul>${i.map(s=>this.renderCategory(s,!0))}</ul>`:d}
              </div>`:d}
      </section>
    `}renderBudget(){const t=this.budget;if(!t)return d;const e=t.income.actual+(t.income.committed??0);return a`
      ${this.summary("Left to spend",t.leftToSpend,a`<div class="fin-stats">
        <button type="button" class="fin-stat fin-income" aria-expanded=${this.showIncome} aria-label="View and log income"
          @click=${()=>void this.toggleIncome()}>
          <span>Income <sc-icon name="lucide-${this.showIncome?"chevron-up":"chevron-down"}" aria-hidden="true"></sc-icon></span>
          <strong class="tabular-nums">${this.fmt(e)}</strong>
        </button>
        ${this.stat("Spent",t.totalSpent)}
      </div>`)}
      ${this.showIncome?this.renderIncomePanel():d}
      ${this.renderCardGrid(t,e)}
    `}onSaveSavings(t){t.preventDefault();const e=t.target,i=Number(e.elements.namedItem("amount").value);!Number.isFinite(i)||i<0||(async()=>(await this.post("/savings-goal",{month:this.month,amount:i}),this.editingSavings=!1,await this.refresh()))()}renderSavingsCard(t,e){const i=t.savingsGoal,s=e-t.totalSpent-t.totalCommitted,n=i&&i>0?Math.round(s/i*100):0;return a`
      <div class="mana-card px-4 py-3">
        <div class="flex items-baseline justify-between">
          <h2 class="fin-card-subtitle">Savings goal</h2>
          ${i!=null&&!this.editingSavings?a`<span class="text-[11px] tabular-nums ${s>=i?"text-emerald-600":"text-muted"}">${n}%</span>`:d}
        </div>
        ${this.editingSavings?a`
              <form class="mt-1 flex items-center gap-1.5" @submit=${o=>this.onSaveSavings(o)}>
                <input name="amount" type="number" step="1" inputmode="decimal" .value=${i!=null?String(i):""} placeholder="0" autofocus
                  class="w-24 px-2 py-1 text-sm bg-bg border border-line rounded focus:outline-none focus:border-ink" />
                <span class="text-xs text-muted">${this.base}</span>
                <button type="submit" class="ml-auto text-[11px] text-ink hover:underline">Save</button>
                <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.editingSavings=!1}}>cancel</button>
              </form>`:a`
              <button type="button" class="mt-1 block text-left group" title="Edit savings goal" @click=${()=>{this.editingSavings=!0}}>
                ${i!=null?a`<span class="text-lg font-bold tabular-nums text-ink">${this.fmt(Math.max(0,s))}</span><span class="text-xs font-normal text-muted"> / ${this.fmt(i)}</span> <span class="text-[10px] text-muted group-hover:text-ink">✎</span>`:a`<span class="text-sm text-muted group-hover:text-ink">Set a savings goal ✎</span>`}
              </button>
              ${i!=null?a`<div class="mt-1.5">${this.renderBar(Math.max(0,n))}</div>`:d}`}
      </div>
    `}renderFixedCard(t,e){const i=t.fixedPayments,s=e>0?Math.round(i.total/e*100):0,n=o=>new Date(`${o}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"});return a`
      <div class="mana-card px-4 py-3">
        <div class="flex items-baseline justify-between gap-2">
          <h2 class="fin-chart-title">Fixed payments</h2>
          ${e>0?a`<span class="text-xs tabular-nums text-muted">${s}% of income</span>`:d}
        </div>
        <div class="mt-1 text-lg font-bold tabular-nums text-ink">${this.fmt(i.total)}</div>
        ${i.items.length?a`<ul class="fin-fixed-list">
              ${i.items.map(o=>a`<li>
                <span class="text-muted tabular-nums">${n(o.date)}</span>
                <span class="truncate text-ink">${o.name}</span>
                <span class="tabular-nums text-muted text-right">${this.fmt(o.base)}</span>
              </li>`)}
            </ul>`:d}
      </div>
    `}renderExpenseDonut(t){const e=t.categories.filter(s=>s.spent>0).sort((s,n)=>n.spent-s.spent);if(!e.length)return d;const i={type:"doughnut",data:{labels:e.map(s=>s.name),datasets:[{data:e.map(s=>Math.round(s.spent)),backgroundColor:e.map((s,n)=>jl(n)),borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:"62%",plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,font:{size:11},padding:8}},tooltip:{callbacks:{label:s=>`${s.label}: ${this.fmt(Number(s.parsed))}`}}}}};return a`
      <div class="mana-card px-4 py-3 flex flex-col">
        <div class="flex items-baseline justify-between mb-1">
          <h2 class="fin-card-subtitle">Expense breakdown</h2>
          <span class="text-[11px] tabular-nums text-muted">${this.fmt(t.totalSpent)}</span>
        </div>
        <finance-chart class="relative block flex-1 min-h-[200px] @2xl:min-h-[160px]" label="Spending by category" .config=${i} height="fill"></finance-chart>
      </div>
    `}onAddAccount(t){t.preventDefault();const e=t.target,i=e.elements.namedItem("name").value.trim(),s=(e.elements.namedItem("currency").value||this.base).toUpperCase().trim(),n=e.elements.namedItem("bucket").value,o=e.elements.namedItem("subtype").value.trim(),r=Number(e.elements.namedItem("openingBalance").value);if(!i||!s||!Number.isFinite(r)||r<=0||this.savingAccount)return;const l=`${this.month}-${String(this.month===re()?new Date().getDate():1).padStart(2,"0")}`,c=n==="Debts"?"debt":"asset";(async()=>{this.savingAccount=!0,this.saveError="";try{if(!(await fetch("/api/finance/account",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:i,currency:s,type:c,bucket:n,subtype:o||null,openingBalance:r,date:l})})).ok)throw new Error("Account save failed");this.showAccountAdd=!1,await this.refresh()}catch{this.saveError="Couldn’t save the account. Try again."}finally{this.savingAccount=!1}})()}onSetBalance(t,e){e.preventDefault();const i=e.target,s=Number(i.elements.namedItem("amount").value);Number.isFinite(s)&&(async()=>(await this.post("/networth",{accountId:t,amount:s}),this.editingBalanceId=null,await this.refresh()))()}renderNwAccount(t){const e=this.editingBalanceId===t.id;return a`
      <li class="border-b border-line/60 last:border-0">
        <button type="button" class="fin-account-row" aria-expanded=${e}
          @click=${()=>{this.editingBalanceId=e?null:t.id}}>
          <span class="flex-1 min-w-0 truncate">
            <span class="text-sm text-ink">${t.name}</span>
            ${t.subtype?a`<span class="ml-1.5 text-[10px] text-muted">${t.subtype}</span>`:d}
          </span>
          <span class="text-sm font-semibold shrink-0 tabular-nums ${t.type==="debt"?"text-red-500":"text-ink"}">
            ${t.base!=null?this.fmt(t.base,this.base,2):this.fmt(t.original,t.currency,2)}
          </span>
        </button>
        ${e?a`
              <form class="fin-form flex gap-2 items-center flex-wrap px-4 py-2 bg-bg/40 border-t border-line"
                @submit=${i=>this.onSetBalance(t.id,i)}>
                <span class="text-[10px] text-muted">Balance</span>
                <input name="amount" type="number" step="any" inputmode="decimal" aria-label="Balance" .value=${String(t.original)}
                  class="w-28 px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <span class="text-xs text-muted">${t.currency}</span>
                <span class="text-[10px] text-muted">last: ${t.asOf}</span>
                <button type="submit" class="ml-auto px-2.5 py-1 text-sm rounded-lg border border-ink text-ink hover:bg-hover">Save (today)</button>
              </form>`:d}
      </li>
    `}renderNetworth(){const t=this.networth;return t?a`
      ${this.summary("Net worth",t.total,a`<div class="fin-stats">
        ${this.stat("Assets",t.groups.filter(e=>e.bucket!=="Debts").reduce((e,i)=>e+i.total,0))}
        ${this.stat("Debts",Math.abs(t.groups.find(e=>e.bucket==="Debts")?.total??0))}
      </div>`)}

      <section aria-label="Accounts">
        <div class="fin-card-header fin-section-header">
          <h2>Accounts</h2>
          <button type="button" class="fin-primary" aria-expanded=${this.showAccountAdd}
            @click=${()=>{this.showAccountAdd=!this.showAccountAdd}}>
            <sc-icon name="lucide-plus" aria-hidden="true"></sc-icon> Add account</button>
        </div>
        ${this.showAccountAdd?a`
              <form class="fin-form flex flex-wrap gap-2 items-center px-3 py-2 rounded-xl border border-line bg-bg/40" @submit=${e=>this.onAddAccount(e)}>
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
              </form>`:d}
        ${t.groups.length?a`<div class="fin-account-grid">
          ${t.groups.map(e=>a`<section class="mana-card">
            <div class="fin-card-header"><h3>${e.bucket}</h3>
              <strong class="tabular-nums ${e.total<0?"fin-negative":""}">${this.fmt(e.total)}</strong>
            </div>
            <ul>${e.accounts.map(i=>this.renderNwAccount(i))}</ul>
          </section>`)}
        </div>`:a`<p class="fin-empty">Add an account to track its balance.</p>`}
      </section>
      ${this.renderNetworthChart(t)}
    `:a`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`}renderNetworthChart(t){if(t.series.length<2)return d;const e=t.series.slice(-24),i=["Liquid Assets","Investments","Physical Assets","Debts"],s={"Liquid Assets":"#6366f1",Investments:"#10b981","Physical Assets":"#f59e0b",Debts:"#ef4444"},n={type:"bar",data:{labels:e.map(o=>o.month),datasets:i.map(o=>({label:o,data:e.map(r=>Math.round(r.buckets[o]??0)),backgroundColor:s[o]}))},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!0,position:"bottom",labels:{boxWidth:10,font:{size:10}}},tooltip:{callbacks:{label:o=>`${o.dataset.label}: ${this.fmt(Number(o.parsed.y))}`}}},scales:{x:{stacked:!0,ticks:{maxTicksLimit:8,font:{size:10}},grid:{display:!1}},y:{stacked:!0,ticks:{callback:o=>this.fmtShort(Number(o)),font:{size:10},maxTicksLimit:5},grid:{color:"rgba(0,0,0,0.05)"}}}}};return a`
      <div class="mana-card fin-chart-card">
        <h2 class="fin-chart-title">Net worth over time</h2>
        <finance-chart label="Net worth by account group over time" .config=${n} height="220px"></finance-chart>
      </div>
    `}onAddRecurring(t){t.preventDefault();const e=t.target,i=e.elements.namedItem("name").value.trim(),s=Number(e.elements.namedItem("amount").value),n=(e.elements.namedItem("currency").value||this.base).toUpperCase().trim(),o=e.elements.namedItem("type").value,r=e.elements.namedItem("frequency").value,l=e.elements.namedItem("category").value.trim();if(!i||!Number.isFinite(s)||s<=0)return;const c={name:i,amount:s,currency:n,type:o,frequency:r};o==="expense"&&l&&(c.category=l),(async()=>(await this.post("/recurring",c),this.showRecurringAdd=!1,await this.refresh()))()}nextDue(t){const e=new Date().toISOString().slice(0,10),i=p=>!t.end_date||p<=t.end_date,[s,n,o]=t.start_date.split("-").map(Number);if(!s||!n||!o)return null;const r=p=>String(p).padStart(2,"0");if(t.frequency==="weekly"){let p=new Date(`${t.start_date}T00:00:00Z`);const g=new Date(`${e}T00:00:00Z`);if(p<g){const b=Math.ceil((g.getTime()-p.getTime())/6048e5);p=new Date(p.getTime()+b*7*864e5)}const f=p.toISOString().slice(0,10);return i(f)?f:null}const l=t.frequency==="yearly"?12:t.frequency==="quarterly"?3:1;let c=s,u=n;for(let p=0;p<2400;p++){const g=new Date(Date.UTC(c,u,0)).getUTCDate(),f=`${c}-${r(u)}-${r(Math.min(o,g))}`;if(f>=e)return i(f)?f:null;for(u+=l;u>12;)u-=12,c+=1}return null}toggleColumn(t){const e=this.recurringColumns.includes(t)?this.recurringColumns.filter(i=>i!==t):[...this.recurringColumns,t];this.recurringColumns=e,this.post("/recurring-columns",{columns:e})}toggleEditRecur(t){this.editingRecurId=this.editingRecurId===t?null:t,this.cancelingRecurId=null}startCancel(t){this.cancelingRecurId=this.cancelingRecurId===t?null:t,this.editingRecurId=null}onSaveRecur(t,e){t.preventDefault();const i=t.target,s=l=>i.elements.namedItem(l)?.value??"",n=s("type")==="income"?"income":"expense",o=Number(s("amount"));if(!s("name").trim()||!Number.isFinite(o)||o<=0)return;const r={name:s("name").trim(),amount:o,currency:(s("currency")||this.base).toUpperCase().trim(),type:n,frequency:s("frequency"),start:s("start"),category:n==="expense"&&s("category").trim()||null,end:s("end")||null};(async()=>(await this.patch(`/recurring/${e}`,r),this.editingRecurId=null,await this.refresh()))()}onConfirmCancel(t,e){t.preventDefault();const i=t.target.elements.namedItem("end")?.value;i&&(async()=>(await this.patch(`/recurring/${e}`,{end:i}),this.cancelingRecurId=null,await this.refresh()))()}async resumeRecur(t){await this.patch(`/recurring/${t}`,{end:null}),await this.refresh()}deleteRecur(t){this.confirmDelete={path:`/recurring/${t}`,title:"Delete recurring item?",detail:"Previously logged transactions stay in your history."}}cancelIcon(){return a`<svg viewBox="0 0 16 16" class="w-3.5 h-3.5 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="8" cy="8" r="6"></circle><line x1="4" y1="4" x2="12" y2="12"></line></svg>`}renderRecurRow(t){const e=t.type==="income",i=new Date().toISOString().slice(0,10),s=this.nextDue(t),n=p=>new Date(`${p}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"}),o=!!t.end_date&&t.end_date>=i,r="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink",l=({key:p,label:g})=>{const b={type:e?"Income":"Expense",category:t.category_name,amount:`${e?"+":""}${this.fmt(t.original_amount,t.original_currency,2)}`,frequency:t.frequency,next:s?n(s):"Ended",account:t.account_name,end:t.end_date?n(t.end_date):null}[p];return a`<td role="cell" class="fin-recur-cell ${p==="amount"?"fin-recur-amount tabular-nums":""}
          ${b==null?"fin-cell-empty":""}">
        <span class="fin-cell-label" aria-hidden="true">${g}</span>
        <span>${b??d}</span>
      </td>`},c=2+Ys.filter(p=>this.recurringColumns.includes(p.key)).length,u=(p,g)=>p===g?"selected":"";return a`
      <tr role="row" class="fin-recur-row ${this.editingRecurId===t.id?"fin-row-open":""}">
        <th scope="row" role="rowheader" class="fin-recur-name">
          <button type="button" class="fin-row-button" aria-expanded=${this.editingRecurId===t.id}
            @click=${()=>this.toggleEditRecur(t.id)}>${t.name}</button>
          ${o?a`<small>Ends ${n(t.end_date)}</small>`:d}
        </th>
        ${Ys.filter(p=>this.recurringColumns.includes(p.key)).map(l)}
        <td role="cell" class="fin-recur-actions">
          <button type="button" class="fin-icon-btn" aria-label=${`Set end date for ${t.name}`}
            @click=${()=>this.startCancel(t.id)}>${this.cancelIcon()}</button>
        </td>
      </tr>
      ${this.cancelingRecurId===t.id?a`<tr class="fin-table-detail"><td colspan=${c} class="px-3 py-2 bg-bg/40 border-b border-line" @click=${p=>p.stopPropagation()}>
            <form class="fin-form flex flex-wrap items-center gap-2" @submit=${p=>this.onConfirmCancel(p,t.id)}>
              <span class="text-[11px] text-muted">Cancel from</span>
              <mana-date-picker name="end" label="Cancel from" .value=${t.end_date||s||i} field-class=${r}></mana-date-picker>
              <button type="submit" class="px-2.5 py-1 text-sm rounded border border-ink text-ink hover:bg-hover">Confirm</button>
              ${t.end_date?a`<button type="button" class="text-[11px] text-ink/60 hover:text-ink" @click=${()=>void this.resumeRecur(t.id)}>resume</button>`:d}
              <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.cancelingRecurId=null}}>close</button>
              <span class="text-[11px] text-muted">A payment due on/after this date still runs, then it ends.</span>
            </form>
          </td></tr>`:d}
      ${this.editingRecurId===t.id?a`<tr class="fin-table-detail"><td colspan=${c} class="px-3 py-2 bg-bg/40 border-b border-line" @click=${p=>p.stopPropagation()}>
            <form class="fin-form flex flex-wrap items-center gap-2" @submit=${p=>this.onSaveRecur(p,t.id)}>
              <input name="name" aria-label="Name" .value=${t.name} class="flex-1 min-w-[7rem] ${r}" />
              <input name="amount" type="number" step="any" inputmode="decimal" aria-label="Amount" .value=${String(t.original_amount)} class="w-20 ${r}" />
              ${this.renderCurrencySelect(t.original_currency)}
              <select name="type" aria-label="Type" class=${r}><option value="expense" ?selected=${!e}>expense</option><option value="income" ?selected=${e}>income</option></select>
              <select name="frequency" aria-label="Frequency" class=${r}>
                <option value="monthly" ?selected=${u(t.frequency,"monthly")==="selected"}>monthly</option>
                <option value="weekly" ?selected=${u(t.frequency,"weekly")==="selected"}>weekly</option>
                <option value="quarterly" ?selected=${u(t.frequency,"quarterly")==="selected"}>quarterly</option>
                <option value="yearly" ?selected=${u(t.frequency,"yearly")==="selected"}>yearly</option>
              </select>
              <input name="category" aria-label="Category" placeholder="category" .value=${t.category_name||""} class="flex-1 min-w-[6rem] ${r}" />
              <label class="flex items-center gap-1 text-[10px] text-muted">start<mana-date-picker name="start" label="Start" .value=${t.start_date} field-class=${r}></mana-date-picker></label>
              <label class="flex items-center gap-1 text-[10px] text-muted">cancel from<mana-date-picker name="end" clearable label="Cancel from" placeholder="never" .value=${t.end_date||""} field-class=${r}></mana-date-picker></label>
              <button type="submit" class="px-3 py-1 text-sm rounded-lg border border-ink text-ink hover:bg-hover">Save</button>
              <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.editingRecurId=null}}>close</button>
              ${t.end_date?a`<button type="button" class="ml-auto text-[11px] text-muted hover:text-red-500" @click=${()=>void this.deleteRecur(t.id)}>Delete</button>`:a`<span class="ml-auto text-[10px] text-muted">set a cancel date to enable delete</span>`}
              <span class="basis-full text-[10px] text-muted">A payment due on/after the cancel date still runs, then it ends. Deleting keeps logged transactions.</span>
            </form>
          </td></tr>`:d}
    `}monthlyEquiv(t){const e=t.base??t.original_amount;switch(t.frequency){case"weekly":return e*(52/12);case"quarterly":return e/3;case"yearly":return e/12;default:return e}}renderRecurringChart(){const t=this.recurring.filter(r=>r.type==="expense");if(!t.length)return d;const e=re(),i=[];for(let r=-11;r<=5;r++)i.push(Ul(e,r));const s=i.indexOf(e),n=i.map(r=>{const l=`${r}-31`,c=`${r}-01`;let u=0;for(const p of t)p.start_date>l||p.end_date&&p.end_date<c||(u+=this.monthlyEquiv(p));return Math.round(u)});return a`
      <div class="mana-card fin-chart-card">
        <h2 class="fin-chart-title">Recurring payments over time</h2>
        <finance-chart label="Monthly recurring payments, including future projections" .config=${{type:"line",data:{labels:i,datasets:[{data:n,borderColor:"#8b5cf6",backgroundColor:"rgba(139,92,246,0.10)",borderWidth:2,fill:!0,tension:.25,pointRadius:0,pointHoverRadius:4,segment:{borderDash:r=>r.p1DataIndex>s?[5,4]:void 0}}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{callbacks:{label:r=>`${this.fmt(Number(r.parsed.y))}/mo`}}},scales:{x:{ticks:{maxTicksLimit:6,font:{size:10}},grid:{display:!1}},y:{ticks:{callback:r=>this.fmtShort(Number(r)),font:{size:10},maxTicksLimit:5},grid:{color:"rgba(0,0,0,0.05)"},beginAtZero:!0}}}}} height="180px"></finance-chart>
      </div>
    `}renderRecurringHeader(){const t=`${re()}-31`,e=`${re()}-01`,i=this.recurring.filter(l=>l.start_date<=t&&(!l.end_date||l.end_date>=e));let s=0,n=0;for(const l of i)l.type==="income"?n+=this.monthlyEquiv(l):s+=this.monthlyEquiv(l);const o=this.recurringIncome??n,r=o>0?Math.round(s/o*100):0;return this.summary("Monthly net recurring",n-s,a`<div class="fin-stats">
      ${this.stat("Monthly income",n)}
      ${this.stat("Monthly payments",s,o>0?`${r}% of income goes to recurring payments`:"")}
    </div>`)}renderRecurring(){const t=new Date().toISOString().slice(0,10),e=n=>!!n.end_date&&n.end_date<t,i=this.recurring.filter(e),s=this.showEnded?this.recurring:this.recurring.filter(n=>!e(n));return a`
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
              <form class="fin-form fin-recur-add flex flex-wrap gap-2 items-center px-3 py-2 border-t border-line bg-bg/40" @submit=${n=>this.onAddRecurring(n)}>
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
              </form>`:d}
        ${s.length?a`
          <table role="table" class="fin-table fin-recur-table" aria-label="Recurring items">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Name</th>
                ${Ys.filter(n=>this.recurringColumns.includes(n.key)).map(n=>a`<th scope="col" role="columnheader" class=${n.key==="amount"?"text-right":""}>${n.label}</th>`)}
                <th scope="col" role="columnheader"><span class="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody role="rowgroup">${s.map(n=>this.renderRecurRow(n))}</tbody>
          </table>`:a`<p class="fin-empty">${i.length?"No active recurring items.":"Add a recurring income or payment."}</p>`}
        ${i.length?a`<div class="fin-card-footer">
          <button type="button" class="fin-text-btn" aria-expanded=${this.showEnded}
            @click=${()=>{this.showEnded=!this.showEnded}}>${this.showEnded?"Hide ended items":`Show ended items (${i.length})`}</button>
        </div>`:d}
      </section>
      ${this.recurring.length?this.renderRecurringChart():d}
    `}gotoYear(t){this.yearN+=t,this.expandedYearMonth=null,this.refresh()}async toggleYearMonth(t){if(this.expandedYearMonth===t){this.expandedYearMonth=null;return}this.yearMonthTxns=[],this.expandedYearMonth=t;try{const e=await fetch(`/api/finance/transactions?month=${t}`);if(e.ok){const{items:i}=await e.json();this.expandedYearMonth===t&&(this.yearMonthTxns=i)}}catch{}}renderYearMonthDetail(){const t=this.yearMonthTxns;if(!t.length)return a`<p class="text-xs text-muted">No transactions.</p>`;const e=n=>{const o=n.recurring_id!=null;return a`<li class="flex items-center gap-2 py-0.5 text-xs ${o?"italic text-muted":""}">
        <span class="text-muted w-11 shrink-0 tabular-nums">${n.date.slice(5)}</span>
        <span class="flex-1 min-w-0 truncate">${o?"↻ ":""}${n.name||"—"}</span>
        <span class="shrink-0 tabular-nums ${n.type==="income"?"text-emerald-600":"text-ink"}">${n.base!=null?this.fmt(n.base,this.base,2):this.fmt(n.original_amount,n.original_currency,2)}</span>
      </li>`},i=t.filter(n=>n.type==="income"),s=t.filter(n=>n.type==="expense");return a`
      <div class="grid sm:grid-cols-2 gap-x-6 gap-y-2">
        ${i.length?a`<div><h3 class="text-xs font-medium text-muted">Income</h3><ul>${i.map(e)}</ul></div>`:d}
        ${s.length?a`<div><h3 class="text-xs font-medium text-muted">Expenses</h3><ul>${s.map(e)}</ul></div>`:d}
      </div>
    `}renderYear(){const t=this.year;if(!t)return a`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`;const e=t.months.map(p=>new Date(`${p.month}-01T00:00:00`).toLocaleDateString(void 0,{month:"short"})),i=8,s=t.categories.slice(0,i),n=t.categories.slice(i),o=n.length?Array.from({length:12},(p,g)=>n.reduce((f,b)=>f+(b.monthly[g]??0),0)):null,r=s.map((p,g)=>({type:"bar",label:p.name,data:p.monthly.map(f=>Math.round(f)),backgroundColor:jl(g),stack:"spend",borderWidth:0}));o&&r.push({type:"bar",label:"Other",data:o.map(p=>Math.round(p)),backgroundColor:"#94a3b8",stack:"spend",borderWidth:0});const l={type:"line",label:"Income",data:t.months.map(p=>Math.round(p.income)),borderColor:"#10b981",backgroundColor:"#10b981",borderWidth:2,tension:.3,pointRadius:0,pointHoverRadius:4,fill:!1,stack:"income"},c={type:"bar",data:{labels:e,datasets:[...r,l]},options:{responsive:!0,maintainAspectRatio:!1,interaction:{mode:"index",intersect:!1},plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,font:{size:10},padding:6}},tooltip:{callbacks:{label:p=>`${p.dataset.label}: ${this.fmt(Number(p.parsed.y))}`}}},scales:{x:{stacked:!0,grid:{display:!1},ticks:{font:{size:10}}},y:{stacked:!0,ticks:{callback:p=>this.fmtShort(Number(p)),font:{size:10},maxTicksLimit:6},grid:{color:"rgba(0,0,0,0.05)"},beginAtZero:!0}}}},u=t.totals;return a`
      ${this.summary("Saved",u.saved,a`<div class="fin-stats">
        ${this.stat("Income",u.income)}
        ${this.stat("Spent",u.spent)}
      </div>`,u.income>0?`Savings rate ${Math.round(u.savingsRate*100)}% of income`:"")}

      ${t.months.some(p=>p.income||p.spent)?a`
        <section class="mana-card fin-chart-card">
          <h2 class="fin-chart-title">Spending and income</h2>
          <finance-chart label="Monthly spending and income for the selected year" .config=${c} height="240px"></finance-chart>
        </section>
        <section class="mana-card fin-year">
          <div class="fin-card-header"><h2>Monthly breakdown</h2></div>
          <table role="table" class="fin-table fin-year-table" aria-label="Monthly breakdown">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Month</th>
                ${["Income","Spent","Saved","Rate"].map(p=>a`<th scope="col" role="columnheader" class="text-right">${p}</th>`)}
              </tr>
            </thead>
            <tbody role="rowgroup">${t.months.map((p,g)=>{if(!p.income&&!p.spent)return d;const f=this.expandedYearMonth===p.month;return a`<tr role="row" class="fin-year-row ${f?"fin-row-open":""}">
                <th scope="row" role="rowheader">
                  <button type="button" class="fin-row-button" aria-expanded=${f}
                    @click=${()=>void this.toggleYearMonth(p.month)}>${e[g]}</button>
                </th>
                ${[["Income",p.income?this.fmt(p.income):""],["Spent",p.spent?this.fmt(p.spent):""],["Saved",this.fmt(p.saved)],["Rate",p.income>0?`${Math.round(100*p.saved/p.income)}%`:""]].map(([b,y])=>a`<td role="cell" class="fin-year-value tabular-nums ${y?"":"fin-cell-empty"}
                  ${b==="Saved"&&p.saved<0?"fin-negative":""}">
                  <span class="fin-cell-label" aria-hidden="true">${b}</span><span>${y}</span>
                </td>`)}
              </tr>
              ${f?a`<tr class="fin-table-detail"><td colspan="5" class="px-4 py-3 bg-bg/40">${this.renderYearMonthDetail()}</td></tr>`:d}`})}</tbody>
          </table>
        </section>`:a`<p class="fin-empty">No transactions recorded for ${t.year}.</p>`}

    `}render(){const t=(s,n)=>a`<button type="button" class="fin-tab"
      aria-pressed=${this.tab===s} @click=${()=>this.setTab(s)}>${n}</button>`,e=this.tab==="year",i=this.tab==="budget"?this.budget?.month===this.month:this.tab==="networth"?this.networth?.month===this.month:e?this.year?.year===this.yearN:this.recurringLoaded;return a`
      ${this.confirmDelete?a`<sc-dialog open label=${this.confirmDelete.title}
        @sc-hide=${()=>{this.confirmDelete=null}}
        @keydown=${s=>{s.key==="Escape"&&(this.confirmDelete=null)}}>
        <p>${this.confirmDelete.detail}</p>
        <div slot="footer" class="fin-action-group">
          <button type="button" class="fin-text-btn" autofocus @click=${()=>{this.confirmDelete=null}}>Cancel</button>
          <button type="button" class="fin-text-btn fin-negative" @click=${()=>void this.removeConfirmed()}>Delete</button>
        </div>
      </sc-dialog>`:d}
      <div class="fin-shell ${this.demoMode?"finance-demo":""}">
        <header class="fin-toolbar">
          <div class="fin-toolbar-inner">
            <nav class="fin-tabs" aria-label="Finance views">
              ${t("budget","Budget")} ${t("recurring","Recurring")}
              ${t("networth","Net worth")} ${t("year","Year")}
            </nav>
          </div>
        </header>
        <div class="fin-scroll">
          <div class="fin-page @container" aria-busy=${this.loading}>
            ${this.showSettings?this.renderSettings():d}
            ${this.saveError?a`<p class="fin-error" role="alert">${this.saveError}</p>`:d}
            ${this.loadError?a`<div class="fin-error" role="alert">${this.renderUtilities()}
              Couldn’t load Finance. <button type="button" class="fin-text-btn" @click=${()=>void this.refresh()}>Try again</button>
            </div>`:d}
            ${i?this.tab==="budget"?this.renderBudget():this.tab==="networth"?this.renderNetworth():e?this.renderYear():this.renderRecurring():this.loading?a`<section class="fin-summary" aria-label="Loading">${this.renderUtilities()}${this.renderPeriod()}</section>
                  <div class="fin-skeleton" role="status" aria-label="Loading finance"></div>`:d}
          </div>
        </div>
      </div>
    `}};_([h()],A.prototype,"tab",2);_([h()],A.prototype,"month",2);_([h()],A.prototype,"loading",2);_([h()],A.prototype,"loadError",2);_([h()],A.prototype,"base",2);_([h()],A.prototype,"budget",2);_([h()],A.prototype,"expandedCat",2);_([h()],A.prototype,"catTxns",2);_([h()],A.prototype,"newCat",2);_([h()],A.prototype,"newCatIcon",2);_([h()],A.prototype,"emojiPickerFor",2);_([h()],A.prototype,"showHidden",2);_([h()],A.prototype,"logDay",2);_([h()],A.prototype,"networth",2);_([h()],A.prototype,"recurring",2);_([h()],A.prototype,"recurringLoaded",2);_([h()],A.prototype,"year",2);_([h()],A.prototype,"yearN",2);_([h()],A.prototype,"expandedYearMonth",2);_([h()],A.prototype,"yearMonthTxns",2);_([h()],A.prototype,"editingSavings",2);_([h()],A.prototype,"editingGoals",2);_([h()],A.prototype,"editingTxnId",2);_([h()],A.prototype,"savingTxn",2);_([h()],A.prototype,"saveError",2);_([h()],A.prototype,"savingAccount",2);_([h()],A.prototype,"confirmDelete",2);_([h()],A.prototype,"showIncome",2);_([h()],A.prototype,"incomeTxns",2);_([h()],A.prototype,"showAccountAdd",2);_([h()],A.prototype,"editingBalanceId",2);_([h()],A.prototype,"showRecurringAdd",2);_([h()],A.prototype,"editingRecurId",2);_([h()],A.prototype,"cancelingRecurId",2);_([h()],A.prototype,"recurringColumns",2);_([h()],A.prototype,"currencies",2);_([h()],A.prototype,"supportedCurrencies",2);_([h()],A.prototype,"lastCurrency",2);_([h()],A.prototype,"showSettings",2);_([h()],A.prototype,"demoMode",2);_([h()],A.prototype,"cards",2);_([h()],A.prototype,"recurringAsPaid",2);_([h()],A.prototype,"showEnded",2);_([h()],A.prototype,"budgetLayout",2);_([h()],A.prototype,"dragCardId",2);_([h()],A.prototype,"dropTarget",2);A=_([$("finance-section")],A);async function Xb(t,e=400,i=.85){const s=await ih(t,e);if(!s)return await Jb(t);const n=s.toDataURL("image/webp",i);return n.startsWith("data:image/webp")?n:s.toDataURL("image/jpeg",i)}async function Gx(t,e=1600,i=.85){let s;try{s=await ih(t,e)}catch{return t}if(!s)return t;const n=r=>new Promise(l=>s.toBlob(l,r,i));let o=await n("image/webp");return(!o||o.type!=="image/webp")&&(o=await n("image/jpeg")),o&&o.size<t.size?o:t}async function ih(t,e){const i=URL.createObjectURL(t);try{const s=await new Promise((u,p)=>{const g=new Image;g.onload=()=>u(g),g.onerror=()=>p(new Error("could not decode image")),g.src=i}),n=Math.min(1,e/Math.max(s.width,s.height)),o=Math.max(1,Math.round(s.width*n)),r=Math.max(1,Math.round(s.height*n)),l=document.createElement("canvas");l.width=o,l.height=r;const c=l.getContext("2d");return c?(c.drawImage(s,0,0,o,r),l):null}finally{URL.revokeObjectURL(i)}}function Jb(t){return new Promise((e,i)=>{const s=new FileReader;s.onload=()=>e(s.result),s.onerror=()=>i(s.error),s.readAsDataURL(t)})}var Zb=Object.defineProperty,tv=Object.getOwnPropertyDescriptor,J=(t,e,i,s)=>{for(var n=s>1?void 0:s?tv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Zb(e,i,n),n};let Y=class extends C{constructor(){super(...arguments),this.view="list",this.circles=[],this.people=[],this.pendingCount=0,this.loading=!0,this.filter="all",this.selectedId=null,this.detail=null,this.adding=!1,this.pending=[],this.draftName="",this.draftCircle="",this.editingNote=null,this.creatingCircle=!1,this.editingField=null,this.settingsOpen=!1,this.showCompletedActions=!1,this.detailsOpen=!1,this.expandedNotes=[],this.photoMenuOpen=!1,this.onDocPointerDown=t=>{const e=t.composedPath();if(this.editingNote==="new"){const i=this.renderRoot.querySelector(".newnote-card");i&&!e.includes(i)&&this.saveNewNote()}if(this.editingField==="newfact"&&this.selectedId!=null){const i=this.renderRoot.querySelector(".newfact-form");i&&!e.includes(i)&&this.submitNewFact(this.selectedId)}else if(this.editingField==="newaction"&&this.selectedId!=null){const i=this.renderRoot.querySelector(".newaction-form");i&&!e.includes(i)&&this.submitAction(this.selectedId)}else if(this.editingField!=null){const i=this.renderRoot.querySelector(".inline-edit");i&&!e.includes(i)&&(i.blur(),i.dispatchEvent(new Event("blur")))}},this.onOpsEvent=t=>{const e=t.detail,i=e?.action;if(i==="open-person"&&typeof e?.person=="number"){this.open(e.person);return}i==="refresh"&&this.editingField==null&&this.editingNote==null&&this.refresh()},this.onOpenReviewIntent=()=>{try{localStorage.removeItem("circle.intent")}catch{}this.openReview()},this.onPaste=async t=>{const e=t;if(this.selectedId==null||!e.clipboardData)return;const i=document.activeElement;if(i&&/^(INPUT|TEXTAREA)$/.test(i.tagName))return;for(const n of Array.from(e.clipboardData.items))if(n.type.startsWith("image/")){const o=n.getAsFile();if(o){e.preventDefault(),await this.uploadPhotoFile(this.selectedId,o);return}}const s=e.clipboardData.getData("text").trim();if(/^https?:\/\/.+/i.test(s)){e.preventDefault();try{const n=await fetch(`/api/circle/person/${this.selectedId}/photo-url`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:s})});if(!n.ok){const o=await n.json().catch(()=>({}));alert(`Couldn't use that image URL: ${o.error??n.status}`);return}await this.refresh()}catch{alert("Couldn't fetch that image URL.")}}}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onDocPointerDown,!0),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener("circle-open-review",this.onOpenReviewIntent),document.addEventListener("paste",this.onPaste);const t=(()=>{try{return localStorage.getItem("circle.open")}catch{return null}})(),e=t?this.fetchDetail(Number(t)):null;this.refresh().then(()=>{this.restoreOpen(e),this.consumeReviewIntent()})}disconnectedCallback(){document.removeEventListener("pointerdown",this.onDocPointerDown,!0),document.removeEventListener("ops-event",this.onOpsEvent),document.removeEventListener("circle-open-review",this.onOpenReviewIntent),document.removeEventListener("paste",this.onPaste),this.reportFocus(null),super.disconnectedCallback()}consumeReviewIntent(){try{localStorage.getItem("circle.intent")==="review"&&(localStorage.removeItem("circle.intent"),this.openReview())}catch{}}async refresh(){try{const t=await fetch("/api/circle");if(t.ok){const e=await t.json();this.circles=e.circles,this.people=e.people,this.pendingCount=e.pending_count}}catch{}this.loading=!1,this.selectedId!=null&&await this.loadDetail(this.selectedId)}async fetchDetail(t){try{const e=await fetch(`/api/circle/person/${t}`);if(e.ok)return(await e.json()).person}catch{}return null}async loadDetail(t,e){const i=await(e??this.fetchDetail(t));i&&this.selectedId===t&&(this.detail=i)}open(t,e){this.selectedId=t,this.view="detail",this.editingNote=null,this.editingField=null,this.settingsOpen=!1,this.creatingCircle=!1,this.showCompletedActions=!1,this.expandedNotes=[],this.photoMenuOpen=!1,this.detailsOpen=!1;try{localStorage.setItem("circle.open",String(t))}catch{}this.reportFocus(t),this.loadDetail(t,e)}back(){this.view="list",this.selectedId=null,this.detail=null;try{localStorage.removeItem("circle.open")}catch{}this.reportFocus(null),this.refresh()}reportFocus(t){fetch("/api/circle/focus",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({id:t})}).catch(()=>{})}restoreOpen(t=null){try{const e=localStorage.getItem("circle.open");e&&this.people.some(i=>i.id===Number(e))&&this.open(Number(e),t??void 0)}catch{}}circleName(t){return t==null?"New":this.circles.find(e=>e.id===t)?.name??"New"}circleNames(t){const i=(t.circle_ids?.length?t.circle_ids:t.circle_id!=null?[t.circle_id]:[]).map(s=>this.circles.find(n=>n.id===s)?.name).filter(s=>!!s);return i.length?i:["New"]}primaryCircleName(t){return this.circleNames(t)[0]??"New"}async patchPerson(t,e){await fetch(`/api/circle/person/${t}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),await this.refresh()}async post(t,e){const i=await fetch(t,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)});await this.refresh();try{return await i.json()}catch{return null}}async patch(t,e){await fetch(t,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),await this.refresh()}async del(t){await fetch(t,{method:"DELETE"}),await this.refresh()}async createAndAssign(t,e){const i=e.trim();if(this.creatingCircle=!1,!i)return;const s=await this.post("/api/circle/circle",{name:i});s?.id&&await this.post(`/api/circle/person/${t}/circle`,{circle_id:s.id})}async addPerson(){const t=this.draftName.trim();if(!t)return;const e=await this.post("/api/circle/person",{name:t,circle:this.draftCircle||null});this.draftName="",this.draftCircle="",this.adding=!1,e?.id&&this.open(e.id)}async removePerson(t){confirm(`Remove ${t.name} and everything you've remembered about them?`)&&(await this.del(`/api/circle/person/${t.id}`),this.back())}async onPhotoFile(t,e){const i=e.target,s=i.files?.[0];i.value="",s&&await this.uploadPhotoFile(t.id,s)}async uploadPhotoFile(t,e){if(!e.type.startsWith("image/")){alert("That's not an image.");return}if(e.size>25*1024*1024){alert("That image is enormous (max 25MB).");return}this.photoMenuOpen=!1;try{const i=await Xb(e,400,.85);await this.patchPerson(t,{photo:i})}catch{alert("Couldn't process that image.")}}initials(t){const e=t.trim().split(/\s+/);return e.length===1?(e[0]?.slice(0,2)??"").toUpperCase():((e[0]?.[0]??"")+(e[e.length-1]?.[0]??"")).toUpperCase()}avatarStyle(t){let e=0;for(const i of t)e=(e*31+i.charCodeAt(0))%360;return`background:linear-gradient(135deg, hsl(${e} 68% 55%), hsl(${(e+48)%360} 70% 45%));`}renderAvatar(t,e="w-9 h-9",i="text-xs"){return t.photo?a`<img src=${t.photo} alt="" class="${e} rounded-full object-cover shrink-0" loading="lazy" />`:a`<span class="${e} ${i} rounded-full grid place-items-center text-white font-semibold shrink-0 shadow-sm" style=${this.avatarStyle(t.name)}>${this.initials(t.name)}</span>`}relTime(t){if(!t)return"never";const e=Math.floor((Date.now()/1e3-t)/86400);return e<=0?"today":e===1?"yesterday":e<30?`${e}d ago`:e<365?`${Math.floor(e/30)}mo ago`:`${Math.floor(e/365)}y ago`}fmtDate(t,e){const i=t?new Date(t+"T12:00:00"):new Date(e*1e3),s={month:"long",day:"numeric"};return i.getFullYear()!==new Date().getFullYear()&&(s.year="numeric"),i.toLocaleDateString(void 0,s)}fmtMeetDate(t){const e=new Date(t+"T12:00:00"),i={weekday:"long",month:"short",day:"numeric"};return e.getFullYear()!==new Date().getFullYear()&&(i.year="numeric"),e.toLocaleDateString(void 0,i)}filteredPeople(){return this.filter==="needs"?this.people.filter(t=>(t.open_actions??0)>0):this.filter==="all"?this.people:this.people.filter(t=>this.circleNames(t).includes(this.filter))}renderRow(t){const e=t.title&&t.company?`${t.title}, ${t.company}`:t.company??t.title??this.circleNames(t).join(", "),i=t.open_actions??0;return a`
      <li class="last:[&_.row-divider]:border-b-0">
        <button type="button" class="group w-full flex items-center gap-3 pl-3 text-left hover:bg-hover" @click=${()=>this.open(t.id)}>
          ${this.renderAvatar(t,"w-10 h-10","text-sm")}
          <span class="row-divider flex-1 min-w-0 flex items-center gap-3 py-2.5 pr-3 border-b border-line">
            <span class="flex-1 min-w-0">
              <span class="block text-sm font-medium text-ink truncate">${t.name}</span>
              <span class="block text-xs text-muted truncate">${e}</span>
            </span>
            ${i>0?a`<span class="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-600 text-white">${i} to do</span>`:d}
            <span class="shrink-0 text-muted opacity-0 group-hover:opacity-100">›</span>
          </span>
        </button>
      </li>`}renderListBody(){const t=this.filteredPeople();if(t.length===0)return a`<p class="px-4 py-3 text-xs text-muted">${this.filter==="needs"?"Nothing open. You're caught up.":"No one here yet. Add someone, or tell the Circle keeper about a person you met."}</p>`;if(this.filter!=="all")return a`<ul>${t.map(n=>this.renderRow(n))}</ul>`;const e=[...this.circles.map(n=>n.name),"New"],i=new Set,s=e.filter(n=>!i.has(n)&&(i.add(n),!0)).map(n=>({name:n,people:t.filter(o=>this.primaryCircleName(o)===n)})).filter(n=>n.people.length>0);return a`${s.map(n=>a`
      <section>
        <h3 class="px-4 py-2 text-xs font-semibold tracking-wide text-muted bg-surface sticky top-0 z-10">${n.name} (${n.people.length})</h3>
        <ul>${n.people.map(o=>this.renderRow(o))}</ul>
      </section>`)}`}renderList(){const t=this.people.some(o=>(o.open_actions??0)>0),e=[{key:"all",label:"All"}];t&&e.push({key:"needs",label:"Needs you"});const i=this.circles.filter(o=>o.id<=9),s=this.circles.filter(o=>o.id>9),n=o=>a`<button type="button" class="shrink-0 px-2.5 py-1 text-xs rounded-full border transition-colors ${this.filter===o.key?"border-accent bg-accent text-white":"border-line text-muted hover:bg-hover"}" @click=${()=>this.filter=o.key}>${o.label}</button>`;return a`
      <header class="px-4 py-3 border-b border-line shrink-0">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-lg font-semibold text-ink">Circles</h2>
          <div class="flex items-center gap-2">
            ${this.pendingCount>0?a`<button type="button" class="text-xs px-2 py-1 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-400 hover:bg-violet-500/25" @click=${()=>void this.openReview()}>${this.pendingCount} to confirm</button>`:d}
            <button type="button" class="text-xs px-2.5 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>{this.adding=!this.adding}}>+ Add</button>
          </div>
        </div>
        ${this.adding?a`
          <div class="flex flex-wrap gap-1.5 mt-2.5">
            <input type="text" placeholder="Name" class="flex-1 min-w-[8rem] px-2 py-1.5 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
              .value=${this.draftName} @input=${o=>this.draftName=o.target.value}
              @keydown=${o=>{o.key==="Enter"&&this.addPerson(),o.key==="Escape"&&(this.adding=!1)}} autofocus />
            <input type="text" list="circle-options" placeholder="Circle" class="w-32 px-2 py-1.5 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
              .value=${this.draftCircle} @input=${o=>this.draftCircle=o.target.value}
              @keydown=${o=>{o.key==="Enter"&&this.addPerson()}} />
            <datalist id="circle-options">${this.circles.map(o=>a`<option value=${o.name}></option>`)}</datalist>
            <button type="button" class="text-sm px-3 py-1.5 rounded bg-ink text-bg hover:opacity-90 disabled:opacity-40" ?disabled=${!this.draftName.trim()} @click=${()=>void this.addPerson()}>Add</button>
          </div>`:d}
        <div class="flex items-center gap-1.5 mt-2.5 overflow-x-auto -mx-1 px-1 pb-0.5 no-scrollbar">
          ${e.map(n)}
          ${i.map(o=>n({key:o.name,label:o.name}))}
          ${s.length>0?a`<span class="shrink-0 w-px h-4 bg-line mx-0.5 self-center"></span>`:d}
          ${s.map(o=>n({key:o.name,label:o.name}))}
        </div>
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto">
        ${this.loading?a`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`:this.renderListBody()}
      </div>`}section(t,e,i){return a`
      <section class="px-4 pt-4 pb-1">
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-[11px] font-medium tracking-wide text-muted">${t}</h3>
          ${i??d}
        </div>
        ${e}
      </section>`}collapsibleSection(t,e,i,s){return a`
      <section class="px-4 pt-4 pb-1">
        <button type="button" class="flex items-center gap-1 mb-2 group/sec" @click=${i}>
          <span class="text-[11px] font-medium tracking-wide text-muted group-hover/sec:text-ink">${t}</span>
          <span class="text-[10px] text-muted group-hover/sec:text-ink transition-transform ${e?"rotate-90":""}">›</span>
        </button>
        ${e?s:d}
      </section>`}headerInput(t,e,i,s){return a`<input type="text" placeholder=${e} class="${i} bg-transparent w-full focus:outline-none focus:bg-surface rounded px-1 -mx-1"
      .value=${t??""} @change=${n=>s(n.target.value.trim())} />`}toggleNoteExpand(t){this.expandedNotes=this.expandedNotes.includes(t)?this.expandedNotes.filter(e=>e!==t):[...this.expandedNotes,t]}noteRows(t){const e=t.split(`
`).reduce((i,s)=>i+Math.max(1,Math.ceil(s.length/65)),0);return Math.min(40,Math.max(3,e+1))}autoGrow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}truncateBody(t){const e=t.split(`
`);if(e.length>=6)return e.slice(0,5).join(`
`).trimEnd();if(t.length<=280)return t;const i=t.slice(0,260),s=i.lastIndexOf(" ");return(s>200?i.slice(0,s):i).trimEnd()}renderNoteCard(t,e){const i=e.body.length>280||(e.body.match(/\n/g)?.length??0)>=6,s=this.expandedNotes.includes(e.id);return a`
      <article class="group/note rounded-lg border border-line p-3 mb-2">
        <div class="flex items-start justify-between gap-2">
          <div class="flex-1 min-w-0">
            ${this.editingField===`ntitle:${e.id}`?a`<input class="inline-edit w-full text-sm font-semibold text-ink bg-transparent focus:outline-none" .value=${e.title??""} autofocus
                  @blur=${n=>{this.patch(`/api/circle/note/${e.id}`,{title:n.target.value.trim()||null}),this.editingField=null}}
                  @keydown=${n=>{n.key==="Enter"?n.target.blur():n.key==="Escape"&&(this.editingField=null)}} />`:a`<h4 class="text-sm font-semibold text-ink cursor-text hover:bg-hover rounded px-1 -mx-1 truncate" @click=${()=>{this.editingField=`ntitle:${e.id}`}}>${e.title||a`<span class="text-muted/50 font-normal italic">Add a title</span>`}</h4>`}
          </div>
          <button type="button" class="opacity-0 group-hover/note:opacity-100 text-muted hover:text-red-500 text-xs shrink-0" @click=${()=>void this.del(`/api/circle/note/${e.id}`)}>✕</button>
        </div>
        <div class="text-[10px] text-muted mt-0.5">${this.fmtDate(e.occurred_on,e.created_at)}</div>
        ${this.editingField===`nbody:${e.id}`?a`<textarea class="inline-edit w-full text-sm text-ink/90 bg-transparent focus:outline-none leading-relaxed resize-none overflow-hidden mt-2" rows=${this.noteRows(e.body)} autofocus
              @input=${n=>this.autoGrow(n.target)}
              @blur=${n=>{this.patch(`/api/circle/note/${e.id}`,{body:n.target.value.trim()}),this.editingField=null}}>${e.body}</textarea>`:a`
              <p class="text-sm text-ink/90 mt-2 whitespace-pre-wrap leading-relaxed cursor-text hover:bg-hover rounded px-1 -mx-1" @click=${()=>{this.editingField=`nbody:${e.id}`}}>${s||!i?e.body:this.truncateBody(e.body)}${i?a`<button type="button" class="text-xs font-medium text-ink/70 hover:text-ink ml-1 align-baseline" @click=${n=>{n.stopPropagation(),this.toggleNoteExpand(e.id)}}>${s?" Show less":"… Read more"}</button>`:d}</p>`}
      </article>`}renderNewNoteCard(){return a`
      <article class="newnote-card rounded-lg border border-ink/40 p-3 mb-2">
        <input id="nn-title" type="text" placeholder="Title" class="w-full text-sm font-semibold text-ink bg-transparent focus:outline-none" />
        <div class="text-[10px] text-muted mt-0.5">${this.fmtDate(new Date().toISOString().slice(0,10),0)}</div>
        <textarea id="nn-body" rows="4" placeholder="What happened, what you talked about, your read on them…"
          class="w-full text-sm text-ink/90 bg-transparent focus:outline-none leading-relaxed resize-none mt-2" autofocus></textarea>
      </article>`}async saveNewNote(){if(this.editingNote!=="new"||this.selectedId==null)return;const t=this.renderRoot.querySelector("#nn-title")?.value.trim()||null,e=this.renderRoot.querySelector("#nn-body")?.value.trim();this.editingNote=null,e&&await this.post(`/api/circle/person/${this.selectedId}/note`,{title:t,body:e,kind:"talk",date:new Date().toISOString().slice(0,10)})}renderFacts(t){return a`
      ${t.facts.length===0?a`<p class="text-xs text-muted italic mb-1">Nothing yet. Add a detail, or it fills in as you talk about them.</p>`:d}
      <div class="space-y-1">
        ${t.facts.map(e=>a`
          <div class="flex items-center gap-2 group/f">
            <input type="text" placeholder="label" class="w-28 shrink-0 text-[11px] text-muted bg-transparent px-1 py-0.5 rounded focus:outline-none focus:bg-surface focus:text-ink"
              .value=${e.label??""} @change=${i=>void this.patch(`/api/circle/fact/${e.id}`,{label:i.target.value.trim()||null})} />
            <input type="text" class="flex-1 min-w-0 text-sm text-ink bg-transparent px-1 py-0.5 rounded focus:outline-none focus:bg-surface"
              .value=${e.value} @change=${i=>{const s=i.target.value.trim();s?this.patch(`/api/circle/fact/${e.id}`,{value:s}):this.del(`/api/circle/fact/${e.id}`)}} />
            <button type="button" class="opacity-0 group-hover/f:opacity-100 text-muted hover:text-red-500 text-xs" @click=${()=>void this.del(`/api/circle/fact/${e.id}`)}>✕</button>
          </div>`)}
      </div>
      <div class="flex gap-1.5 mt-2">
        <input id="fact-label" type="text" placeholder="label" class="w-28 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" />
        <input id="fact-value" type="text" placeholder="add a detail…" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink"
          @keydown=${e=>{e.key==="Enter"&&this.submitFact(t.id)}} />
        <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitFact(t.id)}>Add</button>
      </div>`}parseTags(t){if(!t)return[];try{const e=JSON.parse(t);return Array.isArray(e)?e.map(String):[]}catch{return[]}}async setTags(t,e){await this.patch(`/api/circle/person/${t}`,{tags:e})}renderTags(t){const e=this.parseTags(t.tags);return a`
      <div class="flex flex-wrap items-center gap-1.5">
        ${e.map(i=>a`<span class="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-surface border border-line text-ink">${i}
          <button type="button" class="text-muted hover:text-red-500" @click=${()=>void this.setTags(t.id,e.filter(s=>s!==i))}>✕</button></span>`)}
        <input type="text" placeholder="+ tag" class="w-20 text-xs bg-transparent px-1 py-0.5 focus:outline-none focus:bg-surface rounded text-ink"
          @keydown=${i=>{if(i.key==="Enter"){const s=i.target,n=s.value.trim();n&&!e.includes(n)&&(this.setTags(t.id,[...e,n]),s.value="")}}} />
      </div>`}submitFact(t){const e=this.renderRoot.querySelector("#fact-label"),i=this.renderRoot.querySelector("#fact-value"),s=i?.value.trim();s&&(this.post(`/api/circle/person/${t}/fact`,{value:s,label:e?.value.trim()||null}),e&&(e.value=""),i&&(i.value=""))}renderCheck(t,e){return a`<button type="button"
      class="shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${t?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
      style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
      aria-label=${t?"Mark not done":"Mark done"}
      @click=${e}>
      ${t?a`<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`:d}
    </button>`}renderActions(t){const e=t.actions.filter(n=>n.done!==1),i=t.actions.filter(n=>n.done===1),s=this.showCompletedActions?[...e,...i]:e;return a`
      <ul class="space-y-0.5">${s.map(n=>a`
        <li class="flex items-center gap-2 group/a text-sm">
          ${this.renderCheck(n.done===1,()=>void this.patch(`/api/circle/action/${n.id}`,{done:n.done!==1}))}
          ${this.editingField===`action:${n.id}`?a`<input type="text" class="flex-1 px-1 py-0 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
                .value=${n.body}
                @blur=${o=>{const r=o.target.value.trim();r&&r!==n.body&&this.patch(`/api/circle/action/${n.id}`,{body:r}),this.editingField=null}}
                @keydown=${o=>{o.key==="Enter"?o.target.blur():o.key==="Escape"&&(this.editingField=null)}}
                @click=${o=>o.stopPropagation()} />`:a`<span class="flex-1 cursor-text ${n.done?"line-through text-muted":"text-ink"}" @click=${()=>{this.editingField=`action:${n.id}`}}>${n.body}</span>`}
          <button type="button" class="opacity-0 group-hover/a:opacity-100 text-muted hover:text-red-500 text-xs" @click=${()=>void this.del(`/api/circle/action/${n.id}`)}>✕</button>
        </li>`)}</ul>
      ${this.editingField==="newaction"?a`<div class="newaction-form flex gap-1.5 mt-1.5">
            <input id="action-body" type="text" placeholder="something you owe them…" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" autofocus
              @keydown=${n=>{n.key==="Enter"?this.submitAction(t.id):n.key==="Escape"&&(this.editingField=null)}} />
            <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitAction(t.id)}>Add</button>
          </div>`:a`<div class="flex items-center gap-4 ${e.length?"mt-1.5":""}">
            <button type="button" class="text-xs text-muted hover:text-ink" @click=${()=>{this.editingField="newaction"}}>+ add</button>
            ${i.length?a`<button type="button" class="text-xs hover:text-ink ${this.showCompletedActions?"text-ink":"text-muted"}" @click=${()=>{this.showCompletedActions=!this.showCompletedActions}}>done (${i.length})</button>`:d}
          </div>`}`}submitAction(t){const i=this.renderRoot.querySelector("#action-body")?.value.trim();this.editingField=null,i&&this.post(`/api/circle/person/${t}/action`,{body:i})}inlineField(t,e,i){return a`
      <label class="block">
        <span class="text-[10px] text-muted">${t}</span>
        <input type="text" class="w-full px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
          .value=${e??""} @change=${s=>i(s.target.value.trim())} />
      </label>`}readKeepingInTouch(t){return t.next_meet_date?a`<div class="px-4 pt-1 pb-2 text-xs text-muted">Next meet · ${this.fmtDate(t.next_meet_date,0)}</div>`:d}readFacts(t){if(!t.facts.length)return d;const e=t.facts.filter(s=>s.label),i=t.facts.filter(s=>!s.label);return this.section("Details",a`
      ${e.map(s=>a`<div class="flex gap-3 py-0.5 text-sm">
        <span class="text-[11px] text-muted w-28 shrink-0 pt-0.5">${s.label}</span>
        <span class="text-ink flex-1">${s.value}</span></div>`)}
      ${i.length?a`<ul class="mt-1 space-y-0.5">${i.map(s=>a`<li class="text-sm text-ink flex gap-2"><span class="text-muted">•</span>${s.value}</li>`)}</ul>`:d}`)}readTags(t){const e=this.parseTags(t.tags);return e.length?this.section("Tags",a`<div class="flex flex-wrap gap-1.5">${e.map(i=>a`<span class="text-xs px-2 py-0.5 rounded-full bg-surface border border-line text-ink">${i}</span>`)}</div>`):d}readActions(t){return t.actions.length?this.section("Action items",a`<ul class="space-y-0.5">${t.actions.map(e=>a`
      <li class="flex items-center gap-2 text-sm">
        ${this.renderCheck(e.done===1,()=>void this.patch(`/api/circle/action/${e.id}`,{done:e.done!==1}))}
        <span class="${e.done?"line-through text-muted":"text-ink"}">${e.body}</span>
      </li>`)}</ul>`):d}readContact(t){const e=[];return t.email&&e.push(["Email",t.email]),t.phone&&e.push(["Phone",t.phone]),e.length?this.section("Details",a`${e.map(([i,s])=>a`<div class="flex gap-3 py-0.5 text-sm"><span class="text-[11px] text-muted w-28 shrink-0 pt-0.5">${i}</span><span class="text-ink flex-1">${s}</span></div>`)}`):d}renderDetailAvatar(t){return a`
      <div class="relative shrink-0">
        <button type="button" class="relative group/av w-16 h-16 rounded-full overflow-hidden block" title="Set photo" @click=${()=>{this.photoMenuOpen=!this.photoMenuOpen}}>
          ${t.photo?a`<img src=${t.photo} alt="" class="w-16 h-16 rounded-full object-cover" />`:a`<span class="w-16 h-16 text-xl rounded-full grid place-items-center text-white font-semibold shadow-sm" style=${this.avatarStyle(t.name)}>${this.initials(t.name)}</span>`}
          <span class="absolute inset-0 rounded-full bg-black/45 text-white text-[10px] grid place-items-center opacity-0 group-hover/av:opacity-100 transition-opacity">${t.photo?"Change":"Photo"}</span>
        </button>
        <input id="photo-file" type="file" accept="image/*" class="hidden" @change=${e=>void this.onPhotoFile(t,e)} />
        ${this.photoMenuOpen?this.renderPhotoMenu(t):d}
      </div>`}renderPhotoMenu(t){return a`
      <div class="fixed inset-0 z-20" @click=${()=>{this.photoMenuOpen=!1}}></div>
      <div class="absolute top-full left-0 mt-1.5 z-30 w-64 rounded-lg border border-line bg-bg shadow-lg p-3 text-sm" @click=${e=>e.stopPropagation()}>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-ink" @click=${()=>this.photoInput?.click()}>Upload from computer</button>
        <div class="my-2 text-[11px] text-muted text-center">or paste an image URL</div>
        <div class="flex gap-1.5">
          <input id="photo-url-input" type="text" placeholder="https://…" class="flex-1 min-w-0 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink"
            @keydown=${e=>{e.key==="Enter"&&this.setPhotoFromUrl(t.id)}} />
          <button type="button" class="text-xs px-2 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>void this.setPhotoFromUrl(t.id)}>Set</button>
        </div>
        <p class="text-[11px] text-muted mt-2">Tip: copy any image (⌘C) and press ⌘V right here.</p>
        ${t.photo?a`<button type="button" class="text-xs text-muted hover:text-red-500 mt-2" @click=${()=>{this.patchPerson(t.id,{photo:null}),this.photoMenuOpen=!1}}>Remove photo</button>`:d}
      </div>`}async setPhotoFromUrl(t){const i=this.renderRoot.querySelector("#photo-url-input")?.value.trim();if(i)try{const s=await fetch(`/api/circle/person/${t}/photo-url`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:i})});if(!s.ok){const n=await s.json().catch(()=>({}));alert(`Couldn't use that image URL: ${n.error??s.status}`);return}this.photoMenuOpen=!1,await this.refresh()}catch{alert("Couldn't fetch that image URL.")}}editable(t,e,i,s,n=""){return this.editingField===t?a`<input type="text" class="inline-edit ${i} bg-surface rounded px-1 -mx-1 ring-1 ring-ink focus:outline-none w-full"
        .value=${e??""} autofocus
        @blur=${o=>{s(o.target.value.trim()),this.editingField=null}}
        @keydown=${o=>{o.key==="Enter"?o.target.blur():o.key==="Escape"&&(this.editingField=null)}} />`:e?a`<span class="${i} cursor-text hover:bg-hover rounded px-1 -mx-1 inline-block" @click=${()=>{this.editingField=t}}>${e}</span>`:n?a`<span class="${i} opacity-40 italic cursor-text hover:opacity-70 rounded px-1 -mx-1" @click=${()=>{this.editingField=t}}>${n}</span>`:d}onCircleSelect(t,e){const i=e.target.value;if(this.editingField=null,!!i){if(i==="__new__"){this.creatingCircle=!0;return}this.post(`/api/circle/person/${t.id}/circle`,{circle_id:Number(i)})}}detailCircles(t){return t.circles?.length?t.circles:t.circle_id!=null&&t.circle_name?[{id:t.circle_id,name:t.circle_name}]:[]}renderCirclePills(t){const e=this.detailCircles(t),i=this.circles.filter(s=>!e.some(n=>n.id===s.id));return a`
      ${e.map(s=>a`<span class="group/pill inline-flex items-center text-xs px-2.5 py-0.5 rounded-full bg-surface border border-line text-ink">${s.name}
        <button type="button" class="w-0 overflow-hidden group-hover/pill:w-3.5 group-hover/pill:ml-0.5 transition-all text-muted hover:text-red-500" title="Remove from ${s.name}" @click=${()=>void this.del(`/api/circle/person/${t.id}/circle/${s.id}`)}>✕</button></span>`)}
      ${this.editingField==="circle"?a`<select class="inline-edit px-2 py-0.5 text-xs bg-surface border border-ink rounded-full focus:outline-none" autofocus @change=${s=>this.onCircleSelect(t,s)} @blur=${()=>{this.editingField=null}}>
            <option value="" selected disabled>add to…</option>
            ${i.map(s=>a`<option value=${s.id}>${s.name}</option>`)}
            <option value="__new__">+ New circle…</option>
          </select>`:this.creatingCircle?a`<input type="text" placeholder="new circle" class="w-24 px-2 py-0.5 text-xs bg-surface border border-ink rounded-full focus:outline-none" autofocus
              @keydown=${s=>{s.key==="Enter"&&this.createAndAssign(t.id,s.target.value),s.key==="Escape"&&(this.creatingCircle=!1)}}
              @blur=${()=>{this.creatingCircle=!1}} />`:a`<button type="button" class="text-xs px-2 py-0.5 rounded-full border border-line text-muted hover:text-ink hover:bg-hover" title="Add to a circle" @click=${()=>{this.editingField="circle"}}>${e.length?"+":"+ circle"}</button>`}`}renderBio(t){return this.editingField==="bio"?a`<textarea rows="5" class="inline-edit w-full text-sm text-ink bg-surface rounded p-2 ring-1 ring-ink focus:outline-none leading-relaxed resize-y"
        .value=${t.bio??""} autofocus
        @blur=${e=>{this.patchPerson(t.id,{bio:e.target.value.trim()||null}),this.editingField=null}}>${t.bio??""}</textarea>`:t.bio?a`<p class="text-sm text-ink leading-relaxed whitespace-pre-wrap cursor-text hover:bg-hover rounded p-1 -m-1" @click=${()=>{this.editingField="bio"}}>${t.bio}</p>`:a`<p class="text-sm opacity-40 italic cursor-text hover:opacity-70" @click=${()=>{this.editingField="bio"}}>Add a note on who they are to you…</p>`}isFollowingOnly(t){const e=this.detailCircles(t);return e.length>0&&e.every(i=>i.id>9)}renderKit(t){if(this.isFollowingOnly(t))return d;const e=t.next_meet_date,i="nextmeet",s=a`<button type="button" class="rounded px-1 -mx-1 hover:bg-hover ${e?"text-ink":"text-muted/50"}"
        @click=${n=>void this.querySelector(`mana-date-picker[data-field="${i}"]`)?.show(n.currentTarget)}>${e?this.fmtMeetDate(e):"—"}</button>
      <mana-date-picker headless clearable data-field=${i} label="Next meet" .value=${e??""}
        @change=${n=>void this.patchPerson(t.id,{next_meet_date:n.target.value||null})}></mana-date-picker>`;return a`<div>
      <span class="block text-[11px] text-muted">Next meet</span>
      <span class="block mt-0.5 text-sm leading-tight">${s}</span>
    </div>`}tidyLabel(t){return t===t.toUpperCase()&&t!==t.toLowerCase()?t.toLowerCase():t}renderDetailsList(t){return a`
      ${t.facts.map(e=>a`
        <div class="flex gap-3 py-0.5 text-sm group/d items-start">
          ${e.label?a`<span class="text-[11px] capitalize tracking-wide text-muted w-28 shrink-0 pt-1 cursor-text hover:text-ink" @click=${()=>{this.editingField=`factlabel:${e.id}`}}>${this.editingField===`factlabel:${e.id}`?a`<input type="text" class="inline-edit w-full bg-surface ring-1 ring-ink rounded px-1 focus:outline-none text-ink normal-case" .value=${e.label} autofocus @blur=${i=>{this.patch(`/api/circle/fact/${e.id}`,{label:i.target.value.trim()||null}),this.editingField=null}} @keydown=${i=>{i.key==="Enter"&&i.target.blur()}} />`:this.tidyLabel(e.label)}</span>`:a`<span class="text-muted pt-0.5">•</span>`}
          <span class="flex-1 min-w-0">${this.editable(`fact:${e.id}`,e.value,"text-ink",i=>i?void this.patch(`/api/circle/fact/${e.id}`,{value:i}):void this.del(`/api/circle/fact/${e.id}`))}</span>
          <button type="button" class="opacity-0 group-hover/d:opacity-100 text-muted hover:text-red-500 text-xs pt-1" @click=${()=>void this.del(`/api/circle/fact/${e.id}`)}>✕</button>
        </div>`)}
      ${this.editingField==="newfact"?a`<div class="newfact-form flex gap-1.5 mt-1.5">
            <input id="nf-label" type="text" placeholder="label" class="w-28 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            <input id="nf-value" type="text" placeholder="detail" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" autofocus
              @keydown=${e=>{e.key==="Enter"?this.submitNewFact(t.id):e.key==="Escape"&&(this.editingField=null)}} />
            <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitNewFact(t.id)}>Add</button>
          </div>`:a`<button type="button" class="text-xs text-muted hover:text-ink mt-1.5" @click=${()=>{this.editingField="newfact"}}>+ add detail</button>`}`}submitNewFact(t){const e=this.renderRoot.querySelector("#nf-label"),s=this.renderRoot.querySelector("#nf-value")?.value.trim();if(!s){this.editingField=null;return}this.post(`/api/circle/person/${t}/fact`,{value:s,label:e?.value.trim()||null}),this.editingField=null}renderDetailBody(t){return a`
      <div class="px-4 py-4 flex items-start gap-3">
        ${this.renderDetailAvatar(t)}
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <div class="text-lg font-semibold text-ink min-w-0">${this.editable("name",t.name,"text-lg font-semibold text-ink",e=>e&&void this.patchPerson(t.id,{name:e}))}</div>
            <div class="flex flex-wrap items-center justify-end gap-1 shrink-0 pt-1">${this.renderCirclePills(t)}</div>
          </div>
          <div class="text-sm text-muted">${this.editable("location",t.location,"text-sm text-muted",e=>void this.patchPerson(t.id,{location:e||null}),"+ add address")}</div>
          <div class="text-sm text-muted">${this.editable("title",t.title,"text-sm text-muted",e=>void this.patchPerson(t.id,{title:e||null}),"+ what they do")}</div>
          ${t.company||this.editingField==="company"?a`<div class="text-sm text-muted">${this.editable("company",t.company,"text-sm text-muted",e=>void this.patchPerson(t.id,{company:e||null}))}</div>`:d}
        </div>
      </div>

      ${this.isFollowingOnly(t)?d:a`<div class="px-4 pb-1">${this.renderKit(t)}</div>`}

      ${this.section("Action items",this.renderActions(t))}

      ${this.section("Notes",a`
        ${this.editingNote==="new"?this.renderNewNoteCard():d}
        ${t.notes.length===0&&this.editingNote!=="new"?a`<p class="text-xs text-muted italic">No notes yet.</p>`:d}
        ${t.notes.map(e=>this.renderNoteCard(t,e))}
      `,a`<button type="button" class="text-xs text-ink hover:underline" @click=${()=>{this.editingNote="new"}}>+ New note</button>`)}

      ${this.collapsibleSection("Details",this.detailsOpen,()=>{this.detailsOpen=!this.detailsOpen},a`
        <div class="mb-3">
          <span class="block text-[11px] text-muted mb-1">About</span>
          ${this.renderBio(t)}
        </div>
        ${this.renderDetailsList(t)}
        <div class="mt-4">
          <button type="button" class="text-xs text-muted/60 hover:text-red-500" @click=${()=>void this.removePerson(t)}>Remove contact</button>
        </div>
      `)}`}renderSettingsPanel(){return this.settingsOpen?a`
      <div class="fixed inset-0 z-30" @click=${()=>{this.settingsOpen=!1}}></div>
      <div class="absolute right-3 top-12 z-40 w-56 rounded-lg border border-line bg-bg shadow-lg p-2 text-sm" @click=${t=>t.stopPropagation()}>
        <div class="px-2 py-1 text-[11px] font-medium tracking-wide text-muted">Circles settings</div>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-muted cursor-default">Import contacts · soon</button>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-muted cursor-default">Manage circles · soon</button>
      </div>`:d}renderDetail(){const t=this.detail;return t?a`
      <header class="relative px-3 py-2.5 shrink-0 flex items-center justify-between gap-2">
        <button type="button" class="text-base text-ink hover:bg-hover flex items-center gap-1 px-2 py-1 -ml-1 rounded" @click=${()=>this.back()}>‹ All</button>
        <button type="button" class="text-muted hover:text-ink p-1.5 rounded hover:bg-hover" title="Settings" @click=${()=>{this.settingsOpen=!this.settingsOpen}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        ${this.renderSettingsPanel()}
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto">
        ${this.renderDetailBody(t)}
      </div>`:a`<div class="flex-1 grid place-items-center text-muted text-sm">Loading…</div>`}async openReview(){try{const t=await fetch("/api/circle/pending");t.ok&&(this.pending=(await t.json()).pending)}catch{}this.view="review"}async confirmPending(t,e){await fetch(`/api/circle/pending/${t}/confirm`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({person_id:e})}),this.pending=this.pending.filter(i=>i.id!==t),await this.refresh(),this.pending.length===0&&(this.view="list")}async rejectPending(t){await this.del(`/api/circle/pending/${t}`),this.pending=this.pending.filter(e=>e.id!==t),this.pending.length===0&&(this.view="list")}renderReview(){return a`
      <header class="px-3 py-2.5 border-b border-line shrink-0 flex items-center gap-2">
        <button type="button" class="text-sm text-muted hover:text-ink flex items-center gap-1 px-1.5 py-1 rounded hover:bg-hover" @click=${()=>{this.view="list"}}>‹ All</button>
        <span class="text-sm text-ink font-medium">Confirm what I picked up</span>
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto px-4 py-3">
        ${this.pending.length===0?a`<p class="text-sm text-muted">Nothing to confirm.</p>`:d}
        <ul class="space-y-3">${this.pending.map(t=>{const e=t.target_kind==="person",i=t.person_id==null&&!e;return a`
          <li class="border border-line rounded-lg p-3">
            ${e?a`<p class="text-sm font-medium text-ink mb-0.5">Add ${t.person_hint??"this person"} to your circle?</p>`:d}
            <p class="text-sm ${e?"text-muted":"text-ink"} mb-2">${t.suggestion}</p>
            ${i?a`
              <div class="flex items-center gap-1.5 mb-2">
                <span class="text-[10px] tracking-wide text-muted">Who?</span>
                <select id=${`pend-${t.id}`} class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="">pick a person…</option>
                  ${this.people.map(s=>a`<option value=${s.id}>${s.name}</option>`)}
                </select>
              </div>`:d}
            <div class="flex justify-end gap-2">
              <button type="button" class="text-xs px-2.5 py-1 text-muted hover:text-red-500" @click=${()=>void this.rejectPending(t.id)}>${e?"Not now":"No"}</button>
              <button type="button" class="text-xs px-3 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>{const s=this.renderRoot.querySelector(`#pend-${t.id}`),n=t.person_id??(s?.value?Number(s.value):null);if(i&&n==null){alert("Pick a person first.");return}this.confirmPending(t.id,n)}}>${e?"Add":"Yes"}</button>
            </div>
          </li>`})}</ul>
      </div>`}render(){return a`<div class="flex flex-col h-full">
      ${this.view==="detail"?this.renderDetail():this.view==="review"?this.renderReview():this.renderList()}
    </div>`}};J([h()],Y.prototype,"view",2);J([h()],Y.prototype,"circles",2);J([h()],Y.prototype,"people",2);J([h()],Y.prototype,"pendingCount",2);J([h()],Y.prototype,"loading",2);J([h()],Y.prototype,"filter",2);J([h()],Y.prototype,"selectedId",2);J([h()],Y.prototype,"detail",2);J([h()],Y.prototype,"adding",2);J([h()],Y.prototype,"pending",2);J([h()],Y.prototype,"draftName",2);J([h()],Y.prototype,"draftCircle",2);J([h()],Y.prototype,"editingNote",2);J([h()],Y.prototype,"creatingCircle",2);J([h()],Y.prototype,"editingField",2);J([h()],Y.prototype,"settingsOpen",2);J([h()],Y.prototype,"showCompletedActions",2);J([h()],Y.prototype,"detailsOpen",2);J([h()],Y.prototype,"expandedNotes",2);J([h()],Y.prototype,"photoMenuOpen",2);J([V("#photo-file")],Y.prototype,"photoInput",2);Y=J([$("circle-section")],Y);var ev=Object.defineProperty,iv=Object.getOwnPropertyDescriptor,ke=(t,e,i,s)=>{for(var n=s>1?void 0:s?iv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&ev(e,i,n),n};const Vs="/api/learn/practice",sv=[{value:"understand",label:"Understand",icon:"lightbulb"},{value:"apply",label:"Apply",icon:"wrench"},{value:"rehearse",label:"Rehearse",icon:"mic"}],je=t=>a`<sc-icon name=${"lucide-"+t} aria-hidden="true"></sc-icon>`;async function Qs(t,e){const i=await fetch(t,e&&{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),s=await i.json().catch(()=>null);if(!i.ok||!s)throw new Error(typeof s?.error=="string"?s.error:"Learn couldn't connect. Try again.");return s}let ee=class extends C{constructor(){super(...arguments),this.recent=[],this.loading=!0,this.listFailed=!1,this.topic="",this.mode="understand",this.session=null,this.answer="",this.busy="",this.error=""}connectedCallback(){super.connectedCallback(),this.loadRecent()}async loadRecent(){this.loading=!0,this.listFailed=!1;try{const{sessions:t}=await Qs(Vs);this.recent=[...this.recent,...t.filter(e=>!this.recent.some(i=>i.id===e.id))].slice(0,30)}catch{this.listFailed=!0}finally{this.loading=!1}}async perform(t,e){if(!this.busy){this.error="",this.busy=t;try{await e()}catch(i){this.error=i instanceof Error?i.message:"Something went wrong. Try again."}finally{this.busy=""}}}focusTarget(t){this.updateComplete.then(()=>this.renderRoot.querySelector(t)?.focus())}showSession(t,e=!0){const i=this.session?.id!==t.id;this.session=t,i&&(this.answer=t.answer??t.exercise.starterJson??"",this.focusTarget(".lp-session-title")),e&&(this.recent=[t,...this.recent.filter(s=>s.id!==t.id)].slice(0,30))}create(t){!t&&!this.topic.trim()||this.perform("Preparing your exercise…",async()=>{const e=t?{previousId:t}:{topic:this.topic.trim(),mode:this.mode};this.showSession(await Qs(Vs,e))})}open(t){this.perform("Opening practice…",async()=>{this.showSession(await Qs(`${Vs}/${t}`),!1)})}checkAnswer(){const t=this.session;!t||!this.answer.trim()||this.perform(t.exercise.starterJson?"Running your payload…":"Reading your response…",async()=>{this.showSession(await Qs(`${Vs}/${t.id}`,{answer:this.answer.trim(),attempts:t.attempts}))})}home(){this.session=null,this.error="",this.focusTarget("#lp-home-title")}renderStatus(){return a`
      ${this.busy?a`<p class="lp-status" role="status">${this.busy}</p>`:d}
      ${this.error?a`<p class="lp-error" role="alert">${this.error}</p>`:d}
    `}renderHome(){const t=this.recent[0];return a`
      <section class="lp-home" aria-label="Practice">
        ${t?a`
          <button class="lp-resume" ?disabled=${!!this.busy} @click=${()=>this.open(t.id)}>
            ${je("play")}
            <span><strong>Continue practicing</strong><small>${t.title}</small></span>
            ${je("arrow-right")}
          </button>
        `:d}
        <form class="lp-new" @submit=${e=>{e.preventDefault(),this.create()}}>
          <h2 id="lp-home-title" tabindex="-1"><label for="lp-topic">What do you want to learn?</label></h2>
          <textarea id="lp-topic" .value=${this.topic} rows="5" maxlength=${Dh}
            placeholder="Describe what you want to learn, what you already know, or what you’d like to be able to do."
            @input=${e=>{this.topic=e.target.value}} ?disabled=${!!this.busy}></textarea>
          <div class="lp-entry-actions">
            <fieldset class="lp-modes" ?disabled=${!!this.busy}>
              <legend class="sr-only">How do you want to practice?</legend>
              ${sv.map(({value:e,label:i,icon:s})=>a`
                <label>${je(s)}<input type="radio" name="practice-mode" .value=${e} .checked=${this.mode===e}
                  @change=${()=>{this.mode=e}}><span>${i}</span></label>
              `)}
            </fieldset>
            <button class="lp-primary" ?disabled=${!!this.busy||!this.topic.trim()}>Start practice ${je("arrow-right")}</button>
          </div>
        </form>
        ${this.renderStatus()}
        ${this.loading?a`<p class="lp-status" role="status">Loading practice history…</p>`:d}
        ${this.listFailed?a`<button class="lp-quiet" @click=${this.loadRecent}>Retry loading your practice history</button>`:d}
        ${this.recent.length>1?a`
          <section class="lp-history" aria-label="Recent practice">
            <h3>Recent practice</h3>
            ${this.recent.slice(1).map(e=>a`
              <button class="lp-history-row" ?disabled=${!!this.busy} @click=${()=>this.open(e.id)}>
                <span><strong>${e.title}</strong><small>${e.topic}</small></span>${je("chevron-right")}
              </button>
            `)}
          </section>
        `:d}
      </section>
    `}renderSession(t){const{exercise:e,feedback:i,topic:s}=t,n=s.length>100||s.includes(`
`),o=!!this.busy;return a`
      <div><button class="lp-quiet" ?disabled=${o} @click=${this.home}>${je("arrow-left")} Practice</button></div>
      <section class="lp-work" aria-labelledby="lp-session-title">
        <header>
          ${n?d:a`<p class="lp-topic">${s}</p>`}
          <h2 id="lp-session-title" class="lp-session-title" tabindex="-1">${e.title}</h2>
          ${n?a`<details class="lp-detail lp-learning-goal"><summary>Learning goal</summary><p>${s}</p></details>`:d}
        </header>
        <form class="lp-prompt" @submit=${r=>{r.preventDefault(),this.checkAnswer()}}>
          <p>${e.prompt}</p>
          ${e.selfGuided?d:a`
            <details class="lp-detail">
              <summary>See an example</summary>
              <div class="chat-md">${X(er(e.example))}</div>
            </details>
          `}
          <textarea id="lp-answer" class=${e.starterJson?"lp-json":""} aria-label="Answer" placeholder="Answer"
            rows=${e.starterJson?8:4} maxlength="6000" .value=${this.answer} ?readonly=${o}
            spellcheck=${e.starterJson?"false":"true"}
            @input=${r=>{this.answer=r.target.value}}></textarea>
          <div class="lp-answer-actions">
            <details class="lp-detail lp-hint">
              <summary>Hint</summary>
              <p>${e.hint}</p>
            </details>
            <button class="lp-primary" ?disabled=${!this.answer.trim()} aria-disabled=${o?"true":d}>
              ${e.starterJson?"Run payload":e.selfGuided?"Review":"Get feedback"} ${je("arrow-right")}
            </button>
          </div>
        </form>
        <div class="lp-outcome">
          <div class="lp-feedback" role="status" aria-label=${e.starterJson?"Payload result":"Review"}>
            ${i?a`
              ${e.selfGuided?d:a`<p>${i.observation}</p>`}
              <p>${i.nextMove}</p>
            `:d}
          </div>
          ${i?a`
            <div class="lp-actions">
              <button class=${i.ready?"lp-primary":"lp-quiet"} ?disabled=${o}
                @click=${()=>this.create(t.id)}>Next exercise ${je("arrow-right")}</button>
            </div>
          `:d}
          ${this.renderStatus()}
        </div>
      </section>
    `}render(){return a`
      <div class="lp-scroll">
        <div class="lp-card">
          ${this.session?this.renderSession(this.session):this.renderHome()}
        </div>
      </div>
    `}};ke([h()],ee.prototype,"recent",2);ke([h()],ee.prototype,"loading",2);ke([h()],ee.prototype,"listFailed",2);ke([h()],ee.prototype,"topic",2);ke([h()],ee.prototype,"mode",2);ke([h()],ee.prototype,"session",2);ke([h()],ee.prototype,"answer",2);ke([h()],ee.prototype,"busy",2);ke([h()],ee.prototype,"error",2);ee=ke([$("learn-section")],ee);var nv=Object.defineProperty,ov=Object.getOwnPropertyDescriptor,ur=(t,e,i,s)=>{for(var n=s>1?void 0:s?ov(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&nv(e,i,n),n};let Mn=class extends C{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./been-to-section-Cdl_HU38.js"),__vite__mapDeps([14,7,8,9,15,10,6,16])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?a`<been-to-section class="flex flex-col flex-1 min-h-0"></been-to-section>`:a`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load Been to. Retry</button>`:a`<span>Loading your map…</span>`}</div>${d}`}};ur([h()],Mn.prototype,"ready",2);ur([h()],Mn.prototype,"failed",2);Mn=ur([$("been-to-loader")],Mn);var av=Object.defineProperty,rv=Object.getOwnPropertyDescriptor,pr=(t,e,i,s)=>{for(var n=s>1?void 0:s?rv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&av(e,i,n),n};let _n=class extends C{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./about-section-Dr0DVL9V.js"),__vite__mapDeps([17,7,8,18,4,11,12,9,10,6,19,3,20])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?a`<about-section class="flex flex-col flex-1 min-h-0"></about-section>`:a`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load About Serdar. Retry</button>`:a`<span>Loading…</span>`}</div>`}};pr([h()],_n.prototype,"ready",2);pr([h()],_n.prototype,"failed",2);_n=pr([$("about-loader")],_n);var lv=Object.defineProperty,cv=Object.getOwnPropertyDescriptor,mr=(t,e,i,s)=>{for(var n=s>1?void 0:s?cv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&lv(e,i,n),n};let In=class extends C{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./quran-section-DHpvO1JT.js"),__vite__mapDeps([21,7,8,9,22,23,10,6,24])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?a`<quran-section class="flex flex-col flex-1 min-h-0"></quran-section>`:a`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load the Quran. Retry</button>`:a`<span>Opening the Quran…</span>`}</div>`}};mr([h()],In.prototype,"ready",2);mr([h()],In.prototype,"failed",2);In=mr([$("quran-loader")],In);var dv=Object.defineProperty,hv=Object.getOwnPropertyDescriptor,fr=(t,e,i,s)=>{for(var n=s>1?void 0:s?hv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&dv(e,i,n),n};let On=class extends C{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./books-section-C-6jgEkF.js").then(t=>t.b),__vite__mapDeps([25,7,8,23,26])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?a`<books-section class="flex flex-col flex-1 min-h-0"></books-section>`:a`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Couldn't open Books. Retry</button>`:a`<span>Opening Books…</span>`}</div>`}};fr([h()],On.prototype,"ready",2);fr([h()],On.prototype,"failed",2);On=fr([$("books-loader")],On);var uv=Object.defineProperty,pv=Object.getOwnPropertyDescriptor,gr=(t,e,i,s)=>{for(var n=s>1?void 0:s?pv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&uv(e,i,n),n};let Ln=class extends C{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./lapbook-section-CfYlHFao.js"),__vite__mapDeps([27,7,8,9,10,6,28])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?a`<lapbook-section class="flex flex-col flex-1 min-h-0"></lapbook-section>`:a`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Couldn't open Lap Book. Retry</button>`:a`<span>Opening Lap Book…</span>`}</div>`}};gr([h()],Ln.prototype,"ready",2);gr([h()],Ln.prototype,"failed",2);Ln=gr([$("lapbook-loader")],Ln);var mv=Object.defineProperty,fv=Object.getOwnPropertyDescriptor,so=(t,e,i,s)=>{for(var n=s>1?void 0:s?fv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&mv(e,i,n),n};let ys=class extends C{constructor(){super(...arguments),this.embedded=!1,this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./visitor-chat-box-PW7VRDUA.js"),__vite__mapDeps([18,7,8,4,11,12,9,10,6,19])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?this.embedded?a`<visitor-chat-box variant="embedded" class="flex flex-col flex-1 min-h-0"></visitor-chat-box>`:a`<div class="vc-page">
          <visitor-chat-box variant="page"></visitor-chat-box>
        </div>`:a`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load the chat. Retry</button>`:a`<span>Loading…</span>`}</div>`}};so([v({type:Boolean})],ys.prototype,"embedded",2);so([h()],ys.prototype,"ready",2);so([h()],ys.prototype,"failed",2);ys=so([$("visitor-chat-loader")],ys);var gv=Object.defineProperty,bv=Object.getOwnPropertyDescriptor,no=(t,e,i,s)=>{for(var n=s>1?void 0:s?bv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&gv(e,i,n),n};let xs=class extends C{constructor(){super(...arguments),this.assistant=!1,this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./whatsapp-section-CLvxKMho.js"),__vite__mapDeps([29,7,8,4,18,11,12,9,10,6,19,30,31,32])),this.ready=!0}catch{this.failed=!0}}async openAssistant(){this.ready||await this.load(),await this.updateComplete,await this.querySelector("whatsapp-section")?.openAssistant()}render(){return this.ready?a`<whatsapp-section class="flex flex-col flex-1 min-h-0" .assistant=${this.assistant}></whatsapp-section>`:a`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Couldn't load ManaMeet. Retry</button>`:a`<span>Loading…</span>`}</div>`}};no([v({type:Boolean})],xs.prototype,"assistant",2);no([h()],xs.prototype,"ready",2);no([h()],xs.prototype,"failed",2);xs=no([$("whatsapp-loader")],xs);var vv=Object.defineProperty,yv=Object.getOwnPropertyDescriptor,br=(t,e,i,s)=>{for(var n=s>1?void 0:s?yv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&vv(e,i,n),n};let ql=null,Ao=null;const Mo=new Set,Xs={get:()=>ql,set(t,e){ql=t,e&&(Ao=e);for(const i of Mo)i()},toggle:()=>Ao?.toggle(),stop:()=>Ao?.stop(),subscribe(t){return Mo.add(t),()=>Mo.delete(t)}};let Rn=class extends C{constructor(){super(...arguments),this.compact=!1,this.tick=0,this.rerender=()=>{this.tick++}}connectedCallback(){super.connectedCallback(),this.off=Xs.subscribe(this.rerender)}disconnectedCallback(){this.off?.(),super.disconnectedCallback()}render(){const t=Xs.get();if(!t)return d;const e=t.paused?"Resume recitation":"Pause recitation",i=a`<button type="button" class="qnp-button" aria-label=${e} title=${e} @click=${()=>Xs.toggle()}>
      <sc-icon name=${t.paused?"lucide-play":"lucide-pause"}></sc-icon></button>`;return this.compact?a`<div class="qnp is-compact">${i}</div>`:a`<div class="qnp" role="group" aria-label="Quran recitation">
      <a class="qnp-label" href="#/tools/quran" title="Open the Quran">${de("quran")?a`<img src=${de("quran")} alt="" />`:d}<span>${t.label}</span></a>
      ${i}
      <button type="button" class="qnp-button" aria-label="Stop recitation" title="Stop recitation" @click=${()=>Xs.stop()}><sc-icon name="lucide-x"></sc-icon></button>
    </div>`}};br([v({type:Boolean})],Rn.prototype,"compact",2);br([h()],Rn.prototype,"tick",2);Rn=br([$("quran-now-playing")],Rn);var xv=Object.defineProperty,wv=Object.getOwnPropertyDescriptor,rt=(t,e,i,s)=>{for(var n=s>1?void 0:s?wv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&xv(e,i,n),n};const oo="h-8 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-colors duration-[120ms] disabled:opacity-50 disabled:pointer-events-none",ws=`${oo} bg-ink text-surface hover:opacity-85`,Aa=`${oo} bg-surface text-ink ring-1 ring-line shadow-card hover:bg-hover`,$v=`${oo} text-ink-2 hover:text-[#dc2626] hover:bg-[#dc2626]/10`,kv=`${oo} bg-[#dc2626] text-white hover:bg-[#b91c1c]`,Hl="h-9 w-full px-3 rounded-lg bg-surface text-sm text-ink ring-1 ring-line placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink/40",_o="inline-flex items-center gap-1.5 h-5 px-2 rounded-full text-xs font-medium shrink-0",Nn=t=>t.name||t.login;function vr(t){return new Date(t*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric"})}function sh(t){if(!t)return"";const e=Math.floor((Date.now()/1e3-t)/60);return e<2?"Now":e<60?`${e}m ago`:e<1440?`${Math.floor(e/60)}h ago`:e<1440*7?`${Math.floor(e/1440)}d ago`:vr(t)}async function nh(t,e,i){const s=await fetch(e,{method:t,headers:{"content-type":"application/json"},body:i===void 0?void 0:JSON.stringify(i)}),n=await s.json().catch(()=>({}));if(!s.ok||!n.member)throw new Error(n.error||"Something went wrong. Try again.");return{member:n.member}}const Sv=(t,e)=>nh("PATCH",`/api/members/${encodeURIComponent(t)}`,e).then(i=>i.member);function zl(t){return a`<span class="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-hover text-xs font-semibold text-ink">${(t||"?").slice(0,1).toUpperCase()}</span>`}let $s=class extends C{constructor(){super(...arguments),this.data=null,this.failed=!1,this.showRemoved=!1}connectedCallback(){super.connectedCallback(),this.refresh()}async refresh(){try{const t=await fetch("/api/members");if(!t.ok)throw new Error(String(t.status));this.data=await t.json(),this.failed=!1}catch{this.failed=!this.data}}openAdd(){const t=document.createElement("member-add-dialog");t.signInUrl=this.data?.signInUrl||location.origin,t.addEventListener("member-changed",()=>void this.refresh()),document.body.append(t)}openMember(t){const e=document.createElement("member-dialog");e.member=t,e.signInUrl=this.data?.signInUrl||location.origin,e.addEventListener("member-changed",()=>void this.refresh()),document.body.append(e)}renderRow(t){const e=Nn(t),i=t.status==="removed",s=!i&&!t.lastSeen,n=()=>this.openMember(t);return a`
      <tr
        class="group cursor-pointer hover:bg-hover focus-visible:bg-hover outline-none"
        tabindex="0"
        @click=${n}
        @keydown=${o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),n())}}
      >
        <td class="py-2.5 pr-3">
          <div class="flex items-center gap-3 min-w-0">
            ${zl(e)}
            <div class="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span class="text-sm text-ink truncate group-hover:underline underline-offset-2">${e}</span>
              ${t.name?a`<span class="text-sm text-ink truncate">${t.login}</span>`:d}
            </div>
            ${s?a`<span class="${_o} bg-warn/12 text-warn"><span class="w-1.5 h-1.5 rounded-full bg-warn"></span>Not signed in yet</span>`:d}
            ${!i&&t.ai==="off"?a`<span class="${_o} bg-ink/6 text-ink-2">AI off</span>`:d}
          </div>
        </td>
        <td class="py-2.5 text-sm text-muted text-right whitespace-nowrap">
          ${i?t.removedAt?vr(t.removedAt):"":sh(t.lastSeen)}
        </td>
      </tr>
    `}renderTable(t,e){const i=this.data?.owner;return a`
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
            ${e&&i?a`<tr>
                  <td class="py-2.5 pr-3">
                    <div class="flex items-center gap-3 min-w-0">
                      ${zl(i.name||i.login)}
                      <div class="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                        <span class="text-sm text-ink truncate">${i.name||i.login}</span>
                        <span class="text-sm text-ink truncate">${i.login}</span>
                      </div>
                      <span class="${_o} bg-ink/6 text-ink-2">You</span>
                    </div>
                  </td>
                  <td></td>
                </tr>`:d}
            ${t.map(s=>this.renderRow(s))}
          </tbody>
        </table>
      </div>
    `}render(){const t=this.data?.members??[],e=t.filter(s=>s.status==="active"),i=t.filter(s=>s.status==="removed");return a`
      <div class="flex-1 min-h-0 overflow-y-auto">
        <div class="mx-auto w-full max-w-[58rem] px-4 py-5 space-y-3">
          <div class="flex justify-end">
            <button type="button" class=${ws} @click=${()=>this.openAdd()}>
              <sc-icon name="lucide-plus" class="w-4 h-4"></sc-icon>Add member
            </button>
          </div>

          ${this.failed?a`<div class="mana-card px-4 py-3 text-sm text-ink">Couldn't load members. <button type="button" class="underline underline-offset-2" @click=${()=>void this.refresh()}>Try again</button></div>`:this.data?this.renderTable(e,!0):a`<div class="mana-card px-4 py-3"><div class="h-5 rounded bg-hover animate-pulse"></div></div>`}

          ${i.length?a`
                <button type="button" class="text-sm text-muted hover:text-ink px-1" @click=${()=>{this.showRemoved=!this.showRemoved}}>
                  ${this.showRemoved?"Hide removed":`Show ${i.length} removed`}
                </button>
                ${this.showRemoved?this.renderTable(i,!1):d}
              `:d}
        </div>
      </div>
    `}};rt([h()],$s.prototype,"data",2);rt([h()],$s.prototype,"failed",2);rt([h()],$s.prototype,"showRemoved",2);$s=rt([$("members-section")],$s);let ge=class extends C{constructor(){super(...arguments),this.signInUrl="",this.email="",this.name="",this.ai=!0,this.busy=!1,this.error="",this.added=null,this.copied=!1}close(){this.busy||this.remove()}firstUpdated(){requestAnimationFrame(()=>this.querySelector("input[name=email]")?.focus())}async submit(){if(!(this.busy||!this.email.trim())){this.busy=!0,this.error="";try{const{member:t}=await nh("POST","/api/members",{email:this.email,name:this.name,ai:this.ai?"on":"off"});this.added=t,this.dispatchEvent(new CustomEvent("member-changed"))}catch(t){this.error=t instanceof Error?t.message:String(t)}finally{this.busy=!1}}}async copyUrl(){try{await navigator.clipboard.writeText(this.signInUrl),this.copied=!0,setTimeout(()=>{this.copied=!1},2e3)}catch{}}renderAdded(t){const e=this.signInUrl.replace(/^https?:\/\//,"");return a`<sc-dialog label="${Nn(t)} can sign in now" open @sc-hide=${this.close}>
      <div class="space-y-3 text-sm text-ink">
        <p>Send them this link. They sign in with the Google account for <span class="font-medium">${t.login}</span>.</p>
        <div class="flex items-center gap-2">
          <span class="flex-1 min-w-0 h-9 px-3 inline-flex items-center rounded-lg bg-hover truncate">${e}</span>
          <button type="button" class=${Aa} @click=${()=>void this.copyUrl()}>
            <sc-icon name="lucide-${this.copied?"check":"copy"}" class="w-4 h-4"></sc-icon>${this.copied?"Copied":"Copy"}
          </button>
        </div>
      </div>
      <div slot="footer" class="flex justify-end">
        <button type="button" class=${ws} @click=${()=>this.close()}>Done</button>
      </div>
    </sc-dialog>`}render(){if(this.added)return this.renderAdded(this.added);const t=e=>{e.key==="Enter"&&(e.preventDefault(),this.submit())};return a`<sc-dialog label="Add member" open @sc-hide=${this.close}>
      <div class="space-y-4">
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-ink-2">Email</span>
          <input name="email" type="email" autocomplete="off" placeholder="name@gmail.com" class=${Hl}
            .value=${this.email} @input=${e=>{this.email=e.target.value,this.error=""}} @keydown=${t} />
        </label>
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-ink-2">Name</span>
          <input name="name" type="text" autocomplete="off" placeholder="Optional" class=${Hl}
            .value=${this.name} @input=${e=>{this.name=e.target.value}} @keydown=${t} />
        </label>
        <div class="flex items-center justify-between gap-4">
          <span class="text-sm text-ink">Uses your AI subscription</span>
          <sc-toggle .checked=${this.ai} @sc-change=${e=>{this.ai=e.detail.checked}}></sc-toggle>
        </div>
        ${this.error?a`<p class="text-sm text-[#dc2626]">${this.error}</p>`:d}
      </div>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${Aa} @click=${()=>this.close()}>Cancel</button>
        <button type="button" class=${ws} ?disabled=${this.busy||!this.email.trim()} @click=${()=>void this.submit()}>
          ${this.busy?"Adding…":"Add member"}
        </button>
      </div>
    </sc-dialog>`}};rt([v({attribute:!1})],ge.prototype,"signInUrl",2);rt([h()],ge.prototype,"email",2);rt([h()],ge.prototype,"name",2);rt([h()],ge.prototype,"ai",2);rt([h()],ge.prototype,"busy",2);rt([h()],ge.prototype,"error",2);rt([h()],ge.prototype,"added",2);rt([h()],ge.prototype,"copied",2);ge=rt([$("member-add-dialog")],ge);let Qe=class extends C{constructor(){super(...arguments),this.member=null,this.signInUrl="",this.saving=!1,this.saved=!1,this.error="",this.confirming=!1}close(){this.saving||this.remove()}async save(t){if(!this.member)return!1;this.saving=!0,this.error="";try{return this.member=await Sv(this.member.login,t),this.saved=!0,setTimeout(()=>{this.saved=!1},1500),this.dispatchEvent(new CustomEvent("member-changed")),!0}catch(e){return this.error=e instanceof Error?e.message:String(e),!1}finally{this.saving=!1}}saveName(t){const i=t.target.value.trim().replace(/\s+/g," ");!this.member||i===this.member.name||this.save({name:i})}renderConfirm(t){const e=Nn(t);return a`<sc-dialog label="Remove ${e}?" open @sc-hide=${()=>{this.confirming=!1}}>
      <p class="text-sm text-ink leading-relaxed">${e} won't be able to sign in on any device. Their notes, goals and chats stay, and adding them back restores everything.</p>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${Aa} autofocus @click=${()=>{this.confirming=!1}}>Cancel</button>
        <button type="button" class=${kv} ?disabled=${this.saving}
          @click=${async()=>{await this.save({status:"removed"})&&this.remove()}}>
          ${this.saving?"Removing…":"Remove access"}
        </button>
      </div>
    </sc-dialog>`}render(){const t=this.member;if(!t)return d;if(this.confirming)return this.renderConfirm(t);const e=t.status==="removed",i=t.lastSeen?`${sh(t.lastSeen)}${t.lastDoor?` via ${t.lastDoor==="google"?"Google":"Tailscale"}`:""}`:"";return a`<sc-dialog label=${Nn(t)} open @sc-hide=${this.close}>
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
          ${e?d:a`<dt class="text-ink-2">AI</dt>
                <dd class="flex items-center justify-between gap-3">
                  <span class="text-ink">Uses your AI subscription</span>
                  <sc-toggle .checked=${t.ai==="on"} ?disabled=${this.saving}
                    @sc-change=${s=>void this.save({ai:s.detail.checked?"on":"off"})}></sc-toggle>
                </dd>`}
          <dt class="text-ink-2">Last seen</dt>
          <dd class=${i?"text-ink":"text-muted"}>${i||"Not signed in yet"}</dd>
          <dt class="text-ink-2">${e?"Removed":"Added"}</dt>
          <dd class="text-ink">${vr(e&&t.removedAt?t.removedAt:t.addedAt)}</dd>
        </dl>
        ${this.error?a`<p class="text-sm text-[#dc2626]">${this.error}</p>`:d}
      </div>
      <div slot="footer" class="w-full flex items-center justify-between gap-2">
        ${e?a`<span></span>`:a`<button type="button" class=${$v} @click=${()=>{this.confirming=!0}}>Remove access</button>`}
        <div class="flex items-center gap-3">
          <span class="text-sm text-muted" aria-live="polite">${this.saving?"Saving…":this.saved?"Saved":""}</span>
          ${e?a`<button type="button" class=${ws} ?disabled=${this.saving}
                @click=${async()=>{await this.save({status:"active"})&&this.remove()}}>Restore access</button>`:a`<button type="button" class=${ws} @click=${()=>this.close()}>Done</button>`}
        </div>
      </div>
    </sc-dialog>`}};rt([v({attribute:!1})],Qe.prototype,"member",2);rt([v({attribute:!1})],Qe.prototype,"signInUrl",2);rt([h()],Qe.prototype,"saving",2);rt([h()],Qe.prototype,"saved",2);rt([h()],Qe.prototype,"error",2);rt([h()],Qe.prototype,"confirming",2);Qe=rt([$("member-dialog")],Qe);const Io=3,Oo=600,Lo=1200,Ma=3e3,Wl=80,_a=1250,Tv=[/\bdelv(e|es|ing)\b/i,/\btapestry\b/i,/\btestament to\b/i,/\b(ever-evolving|fast-paced)\b/i,/\bin today'?s\b/i,/\bgame[- ]?changer\b/i,/\bunlock(s|ing)?\b/i,/\bunleash/i,/\belevate(s|d)?\b/i,/\bseamless(ly)?\b/i,/\brobust\b/i,/\bleverag(e|es|ing)\b/i,/\bharness(es|ing)?\b/i,/\bpivotal\b/i,/\bembark/i,/\brevolutioni[sz]e/i,/\bcutting-edge\b/i,/\bsynerg/i,/\bsupercharge/i,/\bnavigat(e|ing) the\b/i,/\brealm\b/i,/\bhere'?s the thing\b/i,/\blet that sink in\b/i,/\b(it'?s|this is|that'?s) not (just|only|about) [^.\n]{1,50}[,;:]\s*(it'?s|but|this is)\b/i,/\bunpopular opinion\b/i,/\bhot take\b/i,/\bplot twist\b/i,/^the result\?/im,/\bnobody (talks|tells you) about\b/i,/\bwhat nobody tells you\b/i,/\btoday years old\b/i,/\b(thrilled|humbled) to (announce|share)\b/i,/\bread that again\b/i,/\bbuckle up\b/i,/\blet me explain\b/i,/\bthat'?s it\. that'?s the post\b/i,/(^|\n)\s*(agree|thoughts)\?\s*$/i,/\brepost\s*♻/i,/\bfollow me for more\b/i,/\bin der heutigen\b/i,/\bnahtlos/i,/\bbahnbrechend/i,/\brevolutionier/i,/\bgamechanger\b/i];function Cv(t){const e=[];for(const i of Tv){const s=t.match(i);s&&e.push(s[0])}return e}const Kl=/https?:\/\/|\bwww\.[a-z]/i;function oh({body:t,firstComment:e,hasImage:i}){const s=[],n=t.trim(),o=n.length,r=n.split(`
`).find(g=>g.trim())??"";s.push(r.length<=Wl?{key:"hook",kind:"reach",level:"pass",label:'Opening line lands before "see more"'}:{key:"hook",kind:"reach",level:"warn",label:`Opening line is ${r.length} characters`,detail:`Under ${Wl} so it lands before "see more" on a phone.`}),o>Ma?s.push({key:"length",level:"fail",label:`${o} characters, over LinkedIn's ${Ma}`}):o<Oo?s.push({key:"length",kind:"style",level:"warn",label:`${o} characters, on the short side`,detail:`Posts that do well run ${Oo}-${Lo}.`}):o>Lo?s.push({key:"length",kind:"style",level:"warn",label:`${o} characters, on the long side`,detail:`Posts that do well run ${Oo}-${Lo}.`}):s.push({key:"length",kind:"style",level:"pass",label:`${o} characters`});const l=(e??"").trim();Kl.test(n)?s.push({key:"link",kind:"reach",level:"warn",label:"Link in the post",detail:"A link in the body costs 11-36% of reach. Move it to the first comment."}):s.push({key:"link",kind:"reach",level:"pass",label:Kl.test(l)?"The link goes in the first comment":"No link in the post"}),i!==void 0&&s.push(i?{key:"image",kind:"reach",level:"pass",label:"Has an image"}:{key:"image",kind:"reach",level:"warn",label:"No image",detail:"Posts with an image stop the scroll more often than text alone."}),l.length>_a&&s.push({key:"comment",level:"fail",label:`First comment is ${l.length} characters, over LinkedIn's ${_a}`});const c=n.match(/(^|\s)#[\p{L}\d_]+/gu)??[];c.length>3&&s.push({key:"hashtags",kind:"style",level:"warn",label:`${c.length} hashtags`,detail:"Three at most; LinkedIn treats them as a nice-to-have."});const u=(n.match(/—| – /g)??[]).length;u&&s.push({key:"dashes",kind:"style",level:"warn",label:`${u} em dash${u===1?"":"es"}`,detail:"A strong AI tell. Use a full stop or a comma."});const p=Cv(n);return p.length&&s.push({key:"ai",kind:"style",level:"warn",label:"Sounds machine-written in places",detail:p.join(", ")}),s}function Ev(t,e){return oh({body:t,firstComment:e}).filter(s=>s.level==="fail").map(s=>s.key==="numbers"&&s.detail?`${s.label}: ${s.detail}`:s.label)}var Dv=Object.defineProperty,Pv=Object.getOwnPropertyDescriptor,At=(t,e,i,s)=>{for(var n=s>1?void 0:s?Pv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Dv(e,i,n),n};let Gl=null;function Av(){return Gl??=fetch("/api/me").then(t=>t.ok?t.json():null).catch(()=>null),Gl}const hn="publisher.li_headline",Mv='-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, Cantarell, "Droid Sans", "Apple Color Emoji", "Segoe UI Emoji", Helvetica, Arial, sans-serif',Yl="rgba(0,0,0,.9)",Se="rgba(0,0,0,.6)",es={like:Ue`<path d="M7 10v11H3V10h4Zm2 10.5V10.2l4.6-7.2c.3-.4.8-.6 1.3-.4 1 .3 1.6 1.3 1.4 2.3L15.5 9H20a2 2 0 0 1 2 2.3l-1.3 7.6A2.5 2.5 0 0 1 18.2 21H10a1 1 0 0 1-1-.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,comment:Ue`<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 9.5h10M7 12.5h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,repost:Ue`<path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,send:Ue`<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Zm-11 10 4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>`,chart:Ue`<rect x="3.5" y="3.5" width="17" height="17" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 16v-4M12 16V8M16 16v-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,more:Ue`<circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/>`,globe:Ue`<circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.7 3.8 2.7 6.2S9.8 12.5 8 14.2C6.2 12.5 5.3 10.4 5.3 8S6.2 3.5 8 1.8Z" fill="none" stroke="currentColor" stroke-width="1.2"/>`},Js=20;function _v(t){const e=Math.max(0,Date.now()/1e3-t);return e<3600?`${Math.max(1,Math.floor(e/60))}m`:e<86400?`${Math.floor(e/3600)}h`:e<7*86400?`${Math.floor(e/86400)}d`:e<30*86400?`${Math.floor(e/(7*86400))}w`:e<365*86400?`${Math.floor(e/(30*86400))}mo`:`${Math.floor(e/(365*86400))}yr`}let St=class extends C{constructor(){super(...arguments),this.text="",this.mode="mobile",this.imageUrl=null,this.authorName=null,this.stats=null,this.postedAt=null,this.analyticsUrl=null,this.editable=!1,this.readonly=!1,this.placeholder="",this.maxLength=0,this.expanded=!0,this.truncated=!1,this.me=null}connectedCallback(){super.connectedCallback(),Av().then(t=>{this.me=t})}willUpdate(t){t.has("mode")&&(this.expanded=!0)}updated(){const t=this.querySelector("textarea[data-li-text]");t&&this.grow(t);const e=this.querySelector("[data-li-text]"),i=!!e&&e.scrollHeight>Io*Js+1;i!==this.truncated&&(this.truncated=i)}grow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}renderEditableText(){return a`
      <div class="relative" style="margin:8px 16px 0 16px;">
        <textarea data-li-text data-grow data-draft-body rows="4"
          class="block w-full resize-none overflow-hidden bg-transparent outline-none border-0 p-0 placeholder:text-[rgba(0,0,0,.4)]"
          style="font:inherit;font-size:14px;line-height:${Js}px;color:${Yl};min-height:${Io*Js}px"
          placeholder=${this.placeholder} maxlength=${this.maxLength||d} ?readonly=${this.readonly}
          aria-label="Post text"
          .value=${this.text}
          @input=${t=>this.grow(t.target)}></textarea>
      </div>`}renderHeadline(t){const e=(m.getState().settings[hn]??"").trim();return e?a`<span class="block truncate" style="font-size:${t};line-height:16px;color:${Se}">${e}</span>`:d}render(){const t=m.getState().settings,e=this.me,i=(e?t[`user:${e.login}:profile_pic_url`]:"")||(e?.role==="owner"?t["cockpit.profile_pic_url"]:"")||e?.profilePic||"",s=this.authorName||e?.displayName||"You",n=this.mode==="mobile",o=this.expanded?"":`display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${Io};overflow:hidden;`,r=n?"...more":"…more",l=[["like","Like"],["comment","Comment"],["repost","Repost"],["send","Send"]],c=a`
      <div style="background:#fff;color:${Yl};font-family:${Mv};border-radius:8px;box-shadow:0 0 0 1px rgba(140,140,140,.2);overflow:hidden;">
        <div class="flex gap-2" style="padding:12px 16px 0 16px;">
          <span class="shrink-0 rounded-full overflow-hidden grid place-items-center font-semibold" style="width:48px;height:48px;background:#e9e5df;color:${Se};font-size:18px">
            ${i?a`<img src=${i} alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover" />`:s.slice(0,1)}
          </span>
          <span class="min-w-0 flex-1">
            <span class="block truncate" style="font-size:14px;line-height:20px;font-weight:600">${s}<span style="font-weight:400;color:${Se}"> • You</span></span>
            ${this.renderHeadline("12px")}
            <span class="flex items-center gap-1" style="font-size:12px;line-height:16px;color:${Se}">${this.postedAt?_v(this.postedAt):"now"} •
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">${es.globe}</svg></span>
          </span>
          <svg viewBox="0 0 24 24" width="24" height="24" class="shrink-0" style="color:${Se}" aria-hidden="true">${es.more}</svg>
        </div>
        ${this.editable&&this.expanded?this.renderEditableText():a`
        <div class="relative" style="margin:8px 16px 0 16px;">
          <div data-li-text class="whitespace-pre-wrap break-words" style="font-size:14px;line-height:${Js}px;${o}">${this.text}</div>
          ${this.truncated&&!this.expanded?a`<button type="button" class="absolute right-0 bottom-0 hover:underline" style="font-size:14px;line-height:20px;color:${Se};background:#fff;padding-left:6px;box-shadow:-12px 0 8px #fff"
                @click=${()=>{this.expanded=!0}}>${r}</button>`:d}
        </div>`}
        ${this.expanded&&this.truncated?a`<button type="button" class="hover:underline" style="margin:2px 16px 0 16px;font-size:12px;color:${Se}" @click=${()=>{this.expanded=!1}}>show less</button>`:d}
        ${this.imageUrl?a`<img src=${this.imageUrl} alt="" class="w-full block" style="margin-top:8px" />`:a`<div style="height:8px"></div>`}
        ${this.stats?this.renderPostedBar(n):a`
        <div style="margin:0 ${n?16:12}px;border-top:1px solid rgba(0,0,0,.08)"></div>
        <div class="flex ${n?"justify-between":"justify-around"}" style="padding:${n?"6px 20px 10px":"4px 8px"};color:${Se}">
          ${l.map(([u,p])=>n?a`<span class="flex flex-col items-center gap-0.5" style="font-size:12px;line-height:16px;font-weight:600">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${es[u]}</svg>${p}</span>`:a`<span class="flex items-center gap-1.5 rounded" style="padding:10px 8px;font-size:14px;line-height:20px;font-weight:600">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${es[u]}</svg>${p}</span>`)}
        </div>`}
      </div>`;return a`<div class="mx-auto" style="width:${n?390:555}px;max-width:100%">${c}</div>`}renderPostedBar(t){const e=this.stats,i=(s,n,o)=>a`
      <span class="flex items-center gap-1.5" title=${n}>
        <svg viewBox="0 0 24 24" width=${t?18:21} height=${t?18:21} aria-hidden="true">${es[s]}</svg>
        <span class="sr-only">${n} </span>${o?.toLocaleString()??"—"}
      </span>`;return a`
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2" style="padding:10px 16px 12px;color:${Se};font-size:${t?13:14}px;line-height:20px;font-weight:600">
        <div class="flex items-center ${t?"gap-3":"gap-5"} tabular-nums">
          ${i("like","Reactions",e.reactions)}
          ${i("comment","Comments",e.comments)}
          ${i("chart","Impressions",e.impressions)}
        </div>
        ${this.analyticsUrl?a`<a href=${this.analyticsUrl} target="_blank" rel="noopener" class="ml-auto hover:underline" style="color:#0a66c2">View analytics</a>`:d}
      </div>`}};At([v()],St.prototype,"text",2);At([v()],St.prototype,"mode",2);At([v()],St.prototype,"imageUrl",2);At([v()],St.prototype,"authorName",2);At([v({attribute:!1})],St.prototype,"stats",2);At([v({attribute:!1})],St.prototype,"postedAt",2);At([v()],St.prototype,"analyticsUrl",2);At([v({type:Boolean})],St.prototype,"editable",2);At([v({type:Boolean})],St.prototype,"readonly",2);At([v()],St.prototype,"placeholder",2);At([v({type:Number})],St.prototype,"maxLength",2);At([h()],St.prototype,"expanded",2);At([h()],St.prototype,"truncated",2);At([h()],St.prototype,"me",2);St=At([$("linkedin-preview")],St);function W(t,e,i={}){t.dispatchEvent(new CustomEvent("publisher-toast",{detail:{text:e,...i},bubbles:!0,composed:!0}))}function He(t,e){return new Promise(i=>{const s={...e,resolve:i};t.dispatchEvent(new CustomEvent("publisher-confirm",{detail:s,bubbles:!0,composed:!0})),s.handled||i(!1)})}const Iv=t=>new Date(t*1e3).toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});var Ov=Object.defineProperty,Lv=Object.getOwnPropertyDescriptor,B=(t,e,i,s)=>{for(var n=s>1?void 0:s?Lv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Ov(e,i,n),n};const Oi=(t,e)=>{if(!t)return e;try{return JSON.parse(t)}catch{return e}},Rv=1500,Ro=(t,e,i,s,n,o,r)=>JSON.stringify([t.trim(),e,[...i].sort((l,c)=>l-c),s,n.trim(),o,r.trim()]);let R=class extends C{constructor(){super(...arguments),this.draft=null,this.topics=[],this.defaultTopicId=null,this.linkedinConnected=!1,this.webhookConfigured=!1,this.twoCol=!0,this.defaultScheduleAt=null,this.aiWriting=!1,this.improving=!1,this.aiError="",this.backLabel="Drafts",this.authorName=null,this.body="",this.pillar="story",this.aiAngle="",this.startedNew=!1,this.commentOpen=!1,this.verticalId=null,this.proofIds=[],this.hooks=[],this.firstComment="",this.questions=[],this.answers={},this.fixing=!1,this.fixResult=null,this.dirty=!1,this.saveState="idle",this.posting=!1,this.proofs=[],this.mode="desktop",this.postMenu=!1,this.scheduleAt="",this.copiedFor=null,this.leaveBlocked=!1,this.loadedFor=null,this.draftId=null,this.editSeq=0,this.inflight=null,this.autosaveTimer=null,this.synced="",this.superseded=new Set,this.beforeFix=null,this.onVisibility=()=>{document.visibilityState==="hidden"&&this.dirty&&this.flush()},this.onPublisherReference=t=>{const e=t.detail?.text;if(!e)return;const i=gd(this.body,e),s=this.renderRoot.querySelector("textarea[data-draft-body]");!i||!s||(s.focus({preventScroll:!0}),s.setSelectionRange(i.start,i.end,"forward"),this.scrollReferenceIntoView(s,i.start))},this.menuHost=null,this.menuAnchor=null,this.closeMenu=()=>{this.postMenu=!1},this.onMenuPress=t=>{const e=t.target;e&&(this.menuHost?.contains(e)||this.menuAnchor?.contains(e))||(this.postMenu=!1)},this.onMenuKey=t=>{t.key==="Escape"&&(t.stopPropagation(),this.postMenu=!1,this.menuAnchor?.focus())},this.onMenuScroll=t=>{const e=t.target;e instanceof Node&&this.menuHost?.contains(e)||this.menuHost?.contains(document.activeElement)||(this.postMenu=!1)}}connectedCallback(){super.connectedCallback(),this.loadProofs(),document.addEventListener("visibilitychange",this.onVisibility),document.addEventListener("publisher-reference",this.onPublisherReference)}disconnectedCallback(){super.disconnectedCallback(),this.removeMenu(),document.removeEventListener("visibilitychange",this.onVisibility),document.removeEventListener("publisher-reference",this.onPublisherReference),this.dirty&&this.flush()}scrollReferenceIntoView(t,e){const i=getComputedStyle(t),s=document.createElement("div");s.style.cssText=["position:fixed","left:-10000px","top:0","visibility:hidden","pointer-events:none",`box-sizing:${i.boxSizing}`,`width:${t.getBoundingClientRect().width}px`,`padding:${i.padding}`,`border:${i.border}`,`font:${i.font}`,`letter-spacing:${i.letterSpacing}`,`line-height:${i.lineHeight}`,"white-space:pre-wrap","overflow-wrap:break-word","word-break:break-word"].join(";"),s.append(document.createTextNode(t.value.slice(0,e)));const n=document.createElement("span");n.textContent="​",s.append(n),document.body.append(s);const o=n.offsetTop;s.remove();let r=t.parentElement;for(;r;){const c=getComputedStyle(r).overflowY;if((c==="auto"||c==="scroll")&&r.scrollHeight>r.clientHeight)break;r=r.parentElement}if(!r){t.scrollIntoView({behavior:"smooth",block:"center"});return}const l=t.getBoundingClientRect().top-r.getBoundingClientRect().top+r.scrollTop;r.scrollTo({top:Math.max(0,l+o-r.clientHeight*.32),behavior:"smooth"})}willUpdate(t){if(!t.has("draft"))return;const e=this.draft,i=e?.id??this.draftId??"new";if(i!==this.loadedFor){i==="new"?this.startedNew=!0:this.loadedFor!=="new"&&(this.startedNew=!1),this.loadedFor=i,this.draftId=e?.id??null,this.body=e?.body??"",this.pillar=e?.pillar??"story",this.aiAngle=e?.source_note??"",this.commentOpen=!1,this.verticalId=e?.vertical_id??this.defaultTopicId??this.topics[0]?.id??null,this.proofIds=Oi(e?.proof_ids??null,[]),this.hooks=Oi(e?.hooks??null,[]),this.firstComment=e?.first_comment??"",this.questions=Oi(e?.questions??null,[]),this.answers={},this.fixResult=null,this.beforeFix=null,this.dirty=!1,this.saveState="idle",this.leaveBlocked=!1,this.superseded.clear(),this.synced=e?Ro(e.body,e.pillar,this.proofIds,this.hooks,this.firstComment,this.questions,this.aiAngle):"";return}if(!e)return;const s=Oi(e.proof_ids,[]),n=Oi(e.hooks,[]),o=Oi(e.questions??null,[]),r=Ro(e.body,e.pillar,s,n,e.first_comment??"",o,e.source_note??"");r===this.synced||this.superseded.has(r)||this.dirty||this.inflight||this.fixing||(e.body!==this.body&&(this.beforeFix={body:this.body,hooks:this.hooks,pillar:this.pillar,questions:this.questions},this.fixResult={reply:"Changed from chat.",changes:[],warnings:[]}),this.aiAngle=e.source_note??"",this.body=e.body,this.pillar=e.pillar,this.proofIds=s,this.hooks=n,this.firstComment=e.first_comment??"",this.questions=o,this.synced=r)}async loadProofs(){try{const t=await fetch("/api/publisher/proofs");t.ok&&(this.proofs=(await t.json()).proofs.filter(e=>e.status==="active"))}catch{}}emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}get linkedProofs(){return this.proofs.filter(t=>this.proofIds.includes(t.id))}get checks(){return oh({body:this.body,proofs:this.linkedProofs,firstComment:this.firstComment,hasImage:this.draftId!=null?!!this.draft?.image_url:void 0})}touched(){this.editSeq++,this.dirty=!0,this.leaveBlocked=!1,this.autosaveTimer&&clearTimeout(this.autosaveTimer),this.autosaveTimer=setTimeout(()=>{this.autosaveTimer=null,this.autosave()},Rv)}async autosave(){const t=this.draftId!=null&&this.dirty;await this.flush()&&t&&!this.dirty&&W(this,"Saved")}edit(t){this.body=t,this.fixResult=null,this.beforeFix=null,this.touched()}async fix(t=[]){if(this.fixing||!this.body.trim())return;if(!await this.flush()||this.draftId==null){W(this,"Couldn't save the post first. Try again.",{tone:"error"});return}const e=this.draftId,i=this.body;this.fixing=!0;try{const s=await this.patch(e,{action:"fix",...t.length?{answers:t}:{}}),n=await s.json().catch(()=>({}));if(!s.ok||typeof n.body!="string"){W(this,n.error||"Mana's rewrite didn't come back. Try again.",{tone:"error"});return}if(this.draftId!==e||this.body!==i)return;this.beforeFix={body:this.body,hooks:this.hooks,pillar:this.pillar,questions:this.questions},this.body=n.body,this.hooks=n.hooks??[],n.format&&(!this.draft||this.draft.status==="draft"||this.draft.status==="approved")&&(this.pillar=n.format),this.questions=n.questions??[],this.answers={},this.fixResult={reply:n.reply??"",changes:n.changes??[],warnings:n.warnings??[]},this.touched(),await this.flush()&&this.emit("improved",{id:e,image:n.image??""})}catch{W(this,"No answer from the cockpit. Try again.",{tone:"error"})}finally{this.fixing=!1}}undoFix(){const t=this.beforeFix;t&&(this.body=t.body,this.hooks=t.hooks,this.pillar=t.pillar,this.questions=t.questions,this.beforeFix=null,this.fixResult=null,this.touched(),W(this,"Back to the version before Fix it"))}addAnswers(){const t=this.questions.map((e,i)=>({question:e,answer:(this.answers[i]??"").trim()})).filter(e=>e.answer);t.length&&this.fix(t)}dismissQuestions(){this.questions=[],this.answers={},this.touched()}swapHook(t){const e=this.body.split(`
`),i=e.findIndex(o=>o.trim()),s=i>=0?e[i]:"";i>=0?e[i]=t:e.unshift(t),this.body=e.join(`
`);const n=this.hooks.filter(o=>o!==t);this.hooks=s.trim()?[s,...n].slice(0,3):n,this.touched()}async flush(){for(this.autosaveTimer&&(clearTimeout(this.autosaveTimer),this.autosaveTimer=null);this.inflight;)await this.inflight;if(!this.dirty)return!0;this.inflight=this.saveOnce();try{return await this.inflight}finally{this.inflight=null}}async saveOnce(){const t=this.editSeq,e=this.body.trim();if(!e||this.verticalId==null)return!0;const i=Ro(e,this.pillar,this.proofIds,this.hooks,this.firstComment,this.questions,this.aiAngle),s={body:e,source_note:this.aiAngle.trim()||null,pillar:this.pillar,proof_ids:this.proofIds,hooks:this.hooks,first_comment:this.firstComment.trim(),questions:this.questions};this.saveState="saving";try{const n=this.draftId==null,o=n?await fetch("/api/publisher/draft",{method:"POST",headers:{"content-type":"application/json"},keepalive:!0,body:JSON.stringify({verticalId:this.verticalId,...s})}):await fetch(`/api/publisher/drafts/${this.draftId}`,{method:"PATCH",headers:{"content-type":"application/json"},keepalive:!0,body:JSON.stringify(s)});if(!o.ok)throw new Error(String(o.status));if(n){const{id:r}=await o.json();this.draftId=r,this.loadedFor=r}return this.synced&&this.synced!==i&&this.superseded.add(this.synced),this.synced=i,this.editSeq===t&&(this.dirty=!1),this.saveState="idle",n&&(this.emit("opened",{id:this.draftId}),this.emit("changed")),!0}catch{return this.saveState="error",!1}}async beforeClose(){return await this.flush()||this.leaveBlocked?!0:(this.leaveBlocked=!0,!1)}get blockers(){return Ev(this.body,this.firstComment)}patch(t,e){return fetch(`/api/publisher/drafts/${t}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)})}async act(t,e){this.postMenu=!1;const i=this.blockers;if(t==="publish"){if(i.length){await He(this,{title:"This post can't go out yet",body:"Fix these first:",items:i});return}if(!await He(this,{title:this.linkedinConnected?"Post to LinkedIn now?":"Post through n8n now?",body:this.linkedinConnected?"It goes out as soon as you confirm, with its image and first comment.":"The n8n webhook posts the text only, without the image.",confirm:"Post now",tone:"primary"}))return}if(t==="schedule"&&i.length&&!await He(this,{title:"Some checks still fail",body:"It's scheduled, but it won't post until these are fixed:",items:i,confirm:"Schedule anyway",tone:"warning"}))return;if(!await this.flush()||this.draftId==null){W(this,"Couldn't save the post first. Try again.",{tone:"error"});return}const s=this.draftId,n={status:this.draft?.status??"draft",scheduledAt:this.draft?.scheduled_at??null};this.postMenu=!1,t==="publish"&&(this.posting=!0);let o;try{o=await this.patch(s,{action:t,...e?{at:e}:{}})}catch{this.posting=!1,W(this,"No answer from the cockpit. Check Published before trying again.",{tone:"error"}),this.emit("changed");return}this.posting=!1;const r=await o.json().catch(()=>({}));if(!o.ok){r.reasons?.length?await He(this,{title:r.error??"Not posted",items:r.reasons}):W(this,r.error||"That didn't work. Try again.",{tone:"error"}),this.emit("changed");return}const l=this.closest("publisher-section"),c={label:"Undo",run:()=>void this.restore(l,s,n)};t==="schedule"&&e?(W(this,`Scheduled for ${Iv(e)}`,{action:c}),this.emit("moved",{stage:"scheduled"})):t==="publish"?r.status==="posted"?(W(this,r.commentError?"Posted. The first comment didn't go up; the notification has it.":"Posted to LinkedIn"),this.emit("moved",{stage:"posted"})):(W(this,"Mana can't post it. Copy it to LinkedIn by hand, then tap I posted it."),this.emit("changed")):t==="discard"?(W(this,"Draft deleted",{action:c}),this.emit("moved",{stage:"draft"})):t==="mark-posted"?(W(this,"Marked as posted"),this.emit("moved",{stage:"posted"})):this.emit("changed")}async restore(t,e,i){const s=i.scheduledAt?{action:"schedule",at:i.scheduledAt}:{action:"reopen"},n=await this.patch(e,s),o=i.scheduledAt?"scheduled":"draft",r=t??this;n.ok||W(r,(await n.json().catch(()=>({}))).error||"Couldn't undo that.",{tone:"error"}),r.dispatchEvent(new CustomEvent("publisher-refresh",{detail:{stage:n.ok?o:void 0},bubbles:!0,composed:!0}))}openPostMenu(t){if(this.menuAnchor=t.currentTarget,!this.scheduleAt){const e=this.defaultScheduleAt&&this.defaultScheduleAt*1e3>Date.now()+6e4?new Date(this.defaultScheduleAt*1e3):null,i=e??new Date(Date.now()+864e5);e||i.setHours(9,0,0,0);const s=n=>String(n).padStart(2,"0");this.scheduleAt=`${i.getFullYear()}-${s(i.getMonth()+1)}-${s(i.getDate())}T${s(i.getHours())}:${s(i.getMinutes())}`}this.postMenu=!this.postMenu}updated(){this.renderRoot.querySelectorAll("textarea[data-grow]").forEach(t=>this.growTextarea(t)),this.postMenu?(this.menuHost||(this.menuHost=document.createElement("div"),document.body.appendChild(this.menuHost),document.addEventListener("pointerdown",this.onMenuPress,!0),document.addEventListener("keydown",this.onMenuKey,!0),window.addEventListener("scroll",this.onMenuScroll,!0),window.addEventListener("resize",this.closeMenu)),ut(this.renderPostMenu(),this.menuHost,{host:this}),this.placeMenu()):this.menuHost&&this.removeMenu()}growTextarea(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}removeMenu(){document.removeEventListener("pointerdown",this.onMenuPress,!0),document.removeEventListener("keydown",this.onMenuKey,!0),window.removeEventListener("scroll",this.onMenuScroll,!0),window.removeEventListener("resize",this.closeMenu),this.menuHost&&(ut(d,this.menuHost),this.menuHost.remove()),this.menuHost=null}placeMenu(){const t=this.menuHost?.firstElementChild;if(!t||!this.menuAnchor)return;const e=this.menuAnchor.getBoundingClientRect(),i=this.getBoundingClientRect(),s=8,n=Math.max(i.left,0)+s,o=Math.min(i.right,window.innerWidth)-s,r=Math.max(220,Math.min(320,o-n));t.style.width=`${r}px`,t.style.left=`${Math.max(n,Math.min(e.right-r,o-r))}px`;const l=t.offsetHeight,c=window.innerHeight-e.bottom-s,u=l<=c||c>=e.top-s,p=u?e.bottom+4:Math.max(s,e.top-4-l);t.style.top=`${p}px`,t.style.maxHeight=`${Math.max(160,u?c:e.top-s-4)}px`}renderPostMenu(){const t=Date.now()/1e3,e=this.scheduleAt?Math.floor(new Date(this.scheduleAt).getTime()/1e3):0,i=l=>{const c=new Date;return c.setDate(c.getDate()+l),c.setHours(9,0,0,0),Math.floor(c.getTime()/1e3)},s=(8-new Date().getDay())%7||7,n=[];this.defaultScheduleAt&&this.defaultScheduleAt>t+60&&n.push({label:"Next free slot",at:this.defaultScheduleAt}),n.push({label:"Tomorrow morning",at:i(1)}),s>1&&n.push({label:"Monday morning",at:i(s)});const o=new Set,r=l=>new Date(l*1e3).toLocaleString(void 0,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});return a`
      <div class="fixed z-[1000] p-1.5 rounded-xl border border-line bg-surface shadow-lg overflow-y-auto" role="dialog" aria-label="Schedule post">
        ${n.filter(l=>!o.has(l.at)&&o.add(l.at)).map(l=>a`
          <button type="button" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-hover" @click=${()=>void this.act("schedule",l.at)}>
            <span class="flex-1 text-sm text-ink">${l.label}</span>
            <span class="text-[12px] text-muted tabular-nums">${r(l.at)}</span>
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
          ${this.linkedinConnected?d:a`<p class="text-[11px] text-muted">${this.webhookConfigured?"Goes out through n8n, text only.":"Connect LinkedIn so it goes out on its own."}</p>`}
        </div>
      </div>`}async copyAndOpen(){window.open("https://www.linkedin.com/feed/?shareActive=true","_blank","noopener"),await this.copy(),this.copiedFor=this.draftId}async copy(){try{await navigator.clipboard.writeText(this.body),W(this,this.firstComment.trim()?"Copied. The first comment is below the text.":"Copied")}catch{W(this,"Couldn't copy. Select the text and copy it by hand.",{tone:"error"})}}renderSaveState(){return this.saveState==="error"?a`<span class="inline-flex items-center gap-2 text-[11px] text-red-600">Couldn't save
        <button type="button" class="font-medium text-ink hover:underline" @click=${()=>void this.flush()}>Retry</button>
        ${this.leaveBlocked?a`<button type="button" class="text-muted hover:text-ink hover:underline" @click=${()=>this.emit("force-close")}>Leave without saving</button>`:d}</span>`:d}get statusNow(){const t=this.draft,e=t?.status==="approved"&&t.scheduled_at?t.scheduled_at:null;return{status:t?.status==="approved"&&!e?"draft":t?.status??"draft",scheduled:e}}renderHeader(){this.draft;const{status:t,scheduled:e}=this.statusNow,i=e?`Scheduled ${new Date(e*1e3).toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"})}`:t==="posting"?"Posting…":t==="posted"?"Published":t==="draft"?"Draft":"Discarded";return a`
      <div class="shrink-0 px-3 pt-3">
        <div class="relative flex flex-wrap items-center gap-2 px-4 py-3 w-full mx-auto max-w-[40rem] mana-card">
          <button type="button" class="flex items-center h-7 pl-0.5 pr-1.5 -ml-1 rounded-lg text-sm text-accent hover:bg-hover"
            @click=${()=>this.emit("close")}><sc-icon name="lucide-chevron-left" class="w-4 h-4"></sc-icon>${this.backLabel}</button>
          <span class="flex-1"></span>
          ${this.renderSaveState()}
          <span class="text-[11px] px-2 py-0.5 rounded-full font-medium ${e||t==="posting"?"bg-accent-soft text-accent":"bg-line text-muted"}">${i}</span>
        </div>
      </div>`}renderActions(){const{status:t,scheduled:e}=this.statusNow;if(this.posting)return a`<p class="flex items-center justify-end gap-1.5 text-[12px] text-ink">
      <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Posting…</p>`;if(this.draftId==null||t!=="draft"&&!e)return d;const i=this.linkedinConnected||this.webhookConfigured,s="inline-flex items-center gap-1 px-3 py-1.5 text-[13px] rounded-lg border border-line text-ink hover:bg-hover",n="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] rounded-lg bg-accent text-white font-medium hover:brightness-105";return a`
      <div class="flex flex-wrap items-center justify-end gap-2">
        ${e?a`<button type="button" class="text-[12px] text-muted hover:text-ink px-1 mr-auto" @click=${()=>void this.act("unschedule")}>Unschedule</button>`:a`<button type="button" class="mr-auto px-3 py-1.5 text-[13px] rounded-lg border border-line text-muted hover:text-red-600 hover:border-red-600/60" @click=${()=>void this.act("discard")}>Delete draft</button>`}
        <button type="button" class=${s} aria-haspopup="dialog" aria-expanded=${this.postMenu}
          @click=${o=>this.openPostMenu(o)}><sc-icon name="lucide-clock" class="w-3.5 h-3.5"></sc-icon>${e?"Reschedule":"Schedule"}</button>
        ${i?a`<button type="button" class=${n} @click=${()=>void this.act("publish")}><sc-icon name="lucide-send" class="w-3.5 h-3.5"></sc-icon>Post now</button>`:this.copiedFor===this.draftId?a`<button type="button" class=${n} @click=${()=>void this.act("mark-posted")}><sc-icon name="lucide-check" class="w-3.5 h-3.5"></sc-icon>I posted it</button>`:a`<button type="button" class=${n} title="Copies the text and opens LinkedIn"
                @click=${()=>void this.copyAndOpen()}><sc-icon name="lucide-copy" class="w-3.5 h-3.5"></sc-icon>Copy and open LinkedIn</button>`}
      </div>`}renderChecks(){const t=this.checks.filter(e=>e.level==="fail");return t.length?a`
      <section class="rounded-xl border border-red-500/40 bg-surface px-3 py-2.5 space-y-1.5">
        <h4 class="text-[12px] font-semibold text-red-600">Before it can go out</h4>
        ${t.map(e=>a`<div class="text-[12px] leading-snug">
          <p class="text-ink">${e.label}</p>
          ${e.detail?a`<p class="text-[11px] text-muted whitespace-pre-wrap">${e.detail}</p>`:d}
        </div>`)}
      </section>`:d}renderFix(){const t=this.fixResult;return a`
      ${this.fixing||this.improving?a`<p class="flex items-center gap-2 px-1 text-[11px] text-ink">
          <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>
          Mana is looking at strong posts on this and rewriting yours. About two minutes.</p>`:d}
      ${t?a`
        <section class="rounded-xl border border-accent/40 bg-surface px-3 py-2.5 space-y-2">
          <div class="flex items-center gap-2">
            <h4 class="flex-1 flex items-center gap-1.5 text-[12px] font-semibold text-ink"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5 text-accent"></sc-icon>Mana</h4>
            <button type="button" class="text-[12px] font-medium text-accent hover:underline" @click=${()=>this.undoFix()}>Undo</button>
          </div>
          ${t.reply?a`<p class="text-[13px] text-ink leading-relaxed whitespace-pre-wrap">${t.reply}</p>`:d}
          ${t.changes.length?a`<div class="space-y-0.5">
            <p class="text-[11px] font-semibold text-muted">What I changed</p>
            ${t.changes.map(e=>a`<p class="text-[12px] text-muted leading-snug">· ${e}</p>`)}
          </div>`:d}
          ${t.warnings.map(e=>a`<p class="text-[12px] text-amber-600 leading-snug">! ${e}</p>`)}
        </section>`:d}
      ${this.questions.length?this.renderQuestions():d}`}renderQuestions(){const t=this.questions.some((e,i)=>(this.answers[i]??"").trim());return a`
      <section class="rounded-xl border border-accent/40 bg-surface px-3 py-2.5 space-y-2">
        <div class="flex items-center gap-2">
          <h4 class="flex-1 text-[12px] font-semibold text-ink">Mana needs from you</h4>
          <button type="button" class="text-[11px] text-muted hover:text-ink" ?disabled=${this.fixing} @click=${()=>this.dismissQuestions()}>Dismiss</button>
        </div>
        <p class="text-[11px] text-muted leading-snug">Answer any of these and Mana works them in. It won't guess them.</p>
        ${this.questions.map((e,i)=>a`
          <label class="block text-[12px] text-ink leading-snug">${e}
            <input type="text" class="mt-1 w-full px-2.5 py-1.5 text-[12px] bg-bg border border-line rounded-lg focus:outline-none focus:border-ink text-ink"
              ?disabled=${this.fixing} .value=${this.answers[i]??""}
              @input=${s=>{this.answers={...this.answers,[i]:s.target.value}}}
              @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),this.addAnswers())}} /></label>`)}
        <button type="button" class="px-3 py-1.5 text-[12px] rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium disabled:opacity-40 disabled:pointer-events-none"
          ?disabled=${!t||this.fixing} @click=${()=>this.addAnswers()}>Add to post</button>
      </section>`}renderAiStart(){const t=this.aiWriting,e=this.draftId==null&&!this.body.trim(),i=!this.draft||this.draft.status==="draft"||this.draft.status==="approved",s=()=>{t||this.verticalId==null||!e||this.emit("ai-draft",{topicId:this.verticalId,angle:this.aiAngle})};return a`
      <div class="space-y-1.5">
        <!-- The subject box only starts a new post: Write it needs to know what to write about. An open draft
             already says what it's about (Serdar 2026-12-06: "we don't need a what's it about box"). -->
        ${this.startedNew?a`<div class="flex items-center gap-2">
          <input type="text" class="flex-1 min-w-0 px-3 py-2 text-[15px] font-semibold bg-surface border border-line rounded-xl focus:outline-none focus:border-ink text-ink placeholder:font-normal"
            placeholder="What's it about?" aria-label="Title" ?disabled=${t} ?readonly=${!i}
            .value=${this.aiAngle}
            @input=${n=>{this.aiAngle=n.target.value,this.draftId!=null&&this.touched()}}
            @keydown=${n=>{n.key==="Enter"&&(n.preventDefault(),s())}} />
          ${e&&!t?a`<button type="button" class="shrink-0 inline-flex items-center gap-1 px-3 py-2 text-sm rounded-xl border border-accent text-accent hover:bg-accent/10 font-medium ${this.verticalId==null?"opacity-40 pointer-events-none":""}"
                title="Mana writes the post from the title" @click=${s}><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon> Write it</button>`:d}
        </div>`:d}
        ${t?a`<p class="flex items-center gap-2 px-1 text-xs text-ink">
            <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Mana is writing it. About two minutes.</p>`:d}
        ${this.aiError&&e?a`<p class="px-1 text-[11px] text-red-600">The draft didn't come back: ${this.aiError}</p>`:d}
      </div>`}renderImprove(){if(!(!this.draft||this.draft.status==="draft"||this.draft.status==="approved")||!this.body.trim()||this.aiWriting)return d;const e=!this.fixing&&!this.improving;return a`<button type="button" class="inline-flex items-center gap-1 h-7 px-2 text-[12px] font-medium rounded-lg text-accent hover:bg-accent-soft disabled:opacity-40 disabled:pointer-events-none"
      ?disabled=${!e} title="Mana rewrites this into a post worth reading, in your voice. You can undo it."
      @click=${()=>void this.fix()}><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon> Improve</button>`}render(){const t=this.draft,e=!t||t.status==="draft"?this.hooks:[],i=!t||t.status==="draft"||t.status==="approved",s=this.posting||this.draftId!=null&&(this.statusNow.status==="draft"||!!this.statusNow.scheduled),n=a`
      <section class="min-w-0 mana-card p-3 space-y-3">
        ${this.renderAiStart()}
        <div class="flex items-center gap-1">
          ${["desktop","mobile"].map(r=>a`<button type="button"
            class="px-2.5 py-1 text-[11px] rounded-full ${this.mode===r?"bg-hover text-ink font-medium":"text-muted hover:text-ink"}"
            @click=${()=>{this.mode=r}}>${r==="mobile"?"Phone":"Desktop"}</button>`)}
          <span class="flex-1"></span>
          ${this.renderImprove()}
        </div>
        <linkedin-preview editable .text=${this.body} .mode=${this.mode} .imageUrl=${t?.image_url??null} .authorName=${this.authorName}
          .placeholder=${"Hook first. One line that makes them need the second."} .maxLength=${Ma}
          .readonly=${!i||this.aiWriting||this.fixing||this.improving}
          @input=${r=>{const l=r.target;l.matches?.("textarea[data-draft-body]")&&this.edit(l.value)}}
          @keydown=${r=>{(r.metaKey||r.ctrlKey)&&r.key==="s"&&(r.preventDefault(),this.flush())}}></linkedin-preview>
      </section>`,o=a`
      <section class="space-y-3 min-w-0 mana-card p-4">
        ${i&&this.body.trim()?this.renderFix():d}
        ${this.commentOpen||this.firstComment.trim()?a`<label class="block text-[12px] text-muted">First comment (links go here)
          <textarea data-grow class="mt-1 w-full min-h-[3.25rem] overflow-hidden px-3 py-2 text-sm bg-surface border border-line rounded-xl resize-none focus:outline-none focus:border-ink leading-relaxed text-ink"
            placeholder=${this.linkedinConnected?"Mana posts it as a comment right after the post":"Shown with the post, to add as the first comment"}
            ?readonly=${!i}
            maxlength=${_a}
            .value=${this.firstComment}
            @input=${r=>{const l=r.target;this.growTextarea(l),this.firstComment=l.value,this.touched()}}></textarea></label>`:i?a`<button type="button" class="text-[12px] text-muted hover:text-ink"
              @click=${()=>{this.commentOpen=!0,this.updateComplete.then(()=>this.querySelector("label textarea")?.focus())}}>+ First comment</button>`:d}
        ${e.length?a`<div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] text-muted/70 font-semibold">Other hooks</span>
              ${e.map(r=>a`<button type="button" title=${r}
                class="max-w-full truncate px-2 py-0.5 text-[11px] rounded-full border border-line text-muted hover:text-ink hover:border-ink"
                @click=${()=>this.swapHook(r)}>${r}</button>`)}
            </div>`:d}
        ${this.renderChecks()}
        ${t&&this.renderImage?this.renderImage(t):d}
      </section>`;return a`
      <div class="flex flex-col flex-1 min-h-0">
        ${this.renderHeader()}
        <div class="flex-1 min-h-0 overflow-y-auto p-3 pb-24" style="scrollbar-gutter:stable both-edges">
          <div class="mx-auto max-w-[40rem] space-y-3">${n}${o}${s?a`<div class="mana-card px-4 py-3">${this.renderActions()}</div>`:d}</div>
        </div>
      </div>`}};B([v({attribute:!1})],R.prototype,"draft",2);B([v({attribute:!1})],R.prototype,"topics",2);B([v({attribute:!1})],R.prototype,"defaultTopicId",2);B([v({type:Boolean})],R.prototype,"linkedinConnected",2);B([v({type:Boolean})],R.prototype,"webhookConfigured",2);B([v({type:Boolean})],R.prototype,"twoCol",2);B([v({attribute:!1})],R.prototype,"defaultScheduleAt",2);B([v({attribute:!1})],R.prototype,"renderImage",2);B([v({type:Boolean})],R.prototype,"aiWriting",2);B([v({type:Boolean})],R.prototype,"improving",2);B([v()],R.prototype,"aiError",2);B([v()],R.prototype,"backLabel",2);B([v()],R.prototype,"authorName",2);B([h()],R.prototype,"body",2);B([h()],R.prototype,"pillar",2);B([h()],R.prototype,"aiAngle",2);B([h()],R.prototype,"startedNew",2);B([h()],R.prototype,"commentOpen",2);B([h()],R.prototype,"verticalId",2);B([h()],R.prototype,"proofIds",2);B([h()],R.prototype,"hooks",2);B([h()],R.prototype,"firstComment",2);B([h()],R.prototype,"questions",2);B([h()],R.prototype,"answers",2);B([h()],R.prototype,"fixing",2);B([h()],R.prototype,"fixResult",2);B([h()],R.prototype,"dirty",2);B([h()],R.prototype,"saveState",2);B([h()],R.prototype,"posting",2);B([h()],R.prototype,"proofs",2);B([h()],R.prototype,"mode",2);B([h()],R.prototype,"postMenu",2);B([h()],R.prototype,"scheduleAt",2);B([h()],R.prototype,"copiedFor",2);B([h()],R.prototype,"leaveBlocked",2);R=B([$("publisher-editor")],R);var Nv=Object.defineProperty,Fv=Object.getOwnPropertyDescriptor,D=(t,e,i,s)=>{for(var n=s>1?void 0:s?Fv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Nv(e,i,n),n};const Vl="mana.publisher.copy",Bv=640,Ql=176,Xl=400,Zs=224,ht=(t,e="w-4 h-4")=>a`<sc-icon name="lucide-${t}" class=${e}></sc-icon>`,No=[{key:"draft",label:"Drafts",icon:"file-text"},{key:"scheduled",label:"Scheduled",icon:"clock"},{key:"posted",label:"Published",icon:"send"}];function Jl(t){return t.status==="posting"?"scheduled":t.status==="approved"?t.scheduled_at?"scheduled":"draft":t.status==="draft"||t.status==="posted"?t.status:null}const Fo=()=>Math.floor(Date.now()/1e3),jv=t=>new Date(t*1e3).toLocaleString(void 0,{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),Bo=["impressions","reactions","comments"],jo={proof:"Case study",teach:"How-to",take:"Opinion",story:"Story"},le=t=>t.format==="yt_script",is=[{key:"name",q:"Name this topic.",hint:'Shows in the sidebar, e.g. "Voice agents" or "EDU APAC"',required:!0},{key:"audience",q:"Who are you writing for?",hint:"People, interests or roles, e.g. clinic owners in DACH who still book by phone",required:!0},{key:"goal",q:"What should posting about this get you?",hint:'One concrete outcome, e.g. "2 demo calls a month"',required:!1}],Zl={name:"",goal:"",audience:"",offer:"",opinions:"",cta:"",extra:""};function tc(t,e=Date.now()){const i=Math.floor((e-t*1e3)/36e5);if(i<1)return"now";if(i<24)return`${i}h`;if(i<192)return`${Math.floor(i/24)}d`;const s=new Date(t*1e3);return s.toLocaleDateString(void 0,s.getFullYear()===new Date(e).getFullYear()?{month:"short",day:"numeric"}:{month:"short",day:"numeric",year:"numeric"})}const Uo=4;function Uv(t){if(!t)return[];if(!t.trim().startsWith("["))return[t];try{const e=JSON.parse(t);return Array.isArray(e)?e.filter(i=>typeof i=="string"):[]}catch{return[]}}let E=class extends C{constructor(){super(...arguments),this.chatOpen=!1,this.verticals=[],this.drafts=[],this.webhookConfigured=!1,this.linkedinConfigured=!1,this.loading=!0,this.fromCopy=!1,this.activeVerticalId=(()=>{try{const t=Number(localStorage.getItem("cockpit.publisher_vertical"));return Number.isFinite(t)&&t>0?t:null}catch{return null}})(),this.draftSort=null,this.stage="draft",this.view="queue",this.postId=null,this.wizardFrom="queue",this.wide=!0,this.navOpen=!1,this.navWidth=(()=>{try{const t=Number(localStorage.getItem("cockpit.publisher_nav_width"));return t>=Ql&&t<=Xl?t:Zs}catch{return Zs}})(),this.navHidden=(()=>{try{return localStorage.getItem("cockpit.publisher_nav_hidden")==="1"}catch{return!1}})(),this.wizardEditId=null,this.wizardStep=0,this.wizard={...Zl},this.wizardLang="de",this.wizardFormality="du",this.langOther=!1,this.editPostsPerWeek=4,this.editImageDna="",this.editImageRefs=[],this.imaging=[],this.improving=[],this.imageErrors={},this.toldImageErrors=new Set,this.started=!1,this.imagePromptFor={},this.describingFor=null,this.libraryFor=null,this.saving=!1,this.editingId=null,this.editBody="",this.composing=!1,this.editorId=null,this.createdId=null,this.twoCol=!0,this.aiTopicId=null,this.aiStartedAt=null,this.aiError="",this.generating=!1,this.genStartedAt=null,this.genTicker=null,this.webhookUrl="",this.webhookSecret="",this.linkedinToken="",this.linkedin=null,this.liClientId="",this.liClientSecret="",this.liSaving=!1,this.showLegacy=!1,this.postUrlForId=null,this.postUrlDraft="",this.syncingId=null,this.copiedId=null,this.researchOpenId=null,this.toastMsg=null,this.toastTimer=null,this.ask=null,this.insights=null,this.resultsRange="all",this.postPreviewMode="desktop",this.metricsForId=null,this.metricsDraft={impressions:"",reactions:"",comments:""},this.poll=null,this.topicDrag=new Xd(this,{type:"text/x-publisher-topic",onReorder:(t,e)=>this.reorderTopic(t,e)}),this.dirtyFields=new Set,this.onToast=t=>{t.stopPropagation(),this.toastMsg=t.detail,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastMsg=null},this.toastMsg.action?8e3:5e3)},this.onConfirm=t=>{t.stopPropagation();const e=t.detail;e.handled=!0,this.ask?.resolve(!1),this.ask=e,this.updateComplete.then(()=>requestAnimationFrame(()=>this.querySelector("[data-dialog-default]")?.focus()))},this.onNotifNavigate=t=>{t.detail?.mode==="publisher"&&(this.view==="editor"||this.view==="wizard"||this.openResults())},this.onOutsideChange=()=>{this.refresh()},this.onRefreshRequest=t=>{const e=t.detail?.stage;e&&this.view==="queue"&&this.setStage(e),this.refresh()},this.topicSaveTimer=null,this.viewKey="",this.insightsFor=""}connectedCallback(){super.connectedCallback(),this.paintSavedCopy(),this.refresh(),this.resizeObs=new ResizeObserver(()=>{const t=this.clientWidth>=Bv;t!==this.wide&&(this.wide=t);const e=this.clientWidth>=1100;e!==this.twoCol&&(this.twoCol=e)}),this.resizeObs.observe(this),this.addEventListener("publisher-toast",this.onToast),this.addEventListener("publisher-confirm",this.onConfirm),this.viewKey="",this.addEventListener("publisher-refresh",this.onRefreshRequest),document.addEventListener("notif-navigate",this.onNotifNavigate),document.addEventListener("ops-event",this.onOutsideChange),document.addEventListener("publisher-live",this.onOutsideChange),this.poll=setInterval(()=>{const t=this.view==="queue"&&this.editingId===null&&this.metricsForId===null&&this.postUrlForId===null&&!this.composing&&!this.topicDrag.active,e=this.view==="wizard"&&this.wizardEditId!=null,i=this.aiStartedAt!==null,s=this.imaging.length>0||this.improving.length>0;(t||e||i||s)&&this.refresh()},5e3)}disconnectedCallback(){super.disconnectedCallback(),this.flushTopicSave(),this.poll&&clearInterval(this.poll),this.genTicker&&clearInterval(this.genTicker),this.resizeObs?.disconnect(),this.removeEventListener("publisher-toast",this.onToast),this.removeEventListener("publisher-confirm",this.onConfirm),this.removeEventListener("publisher-refresh",this.onRefreshRequest),document.removeEventListener("notif-navigate",this.onNotifNavigate),document.removeEventListener("ops-event",this.onOutsideChange),document.removeEventListener("publisher-live",this.onOutsideChange),this.toastTimer&&clearTimeout(this.toastTimer),this.ask?.resolve(!1)}answer(t){const e=this.ask;this.ask=null,e?.resolve(t)}renderToast(){const t=this.toastMsg;return t?a`
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 w-max max-w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2 rounded-xl ${t.tone==="error"?"bg-red-600":"bg-ink"} text-surface text-sm shadow-lg" role="status">
        <span class="min-w-0">${t.text}</span>
        ${t.action?a`<button type="button" class="shrink-0 font-semibold hover:underline"
          @click=${()=>{const e=t.action.run;this.toastMsg=null,e()}}>${t.action.label}</button>`:d}
      </div>`:d}renderDialog(){const t=this.ask;if(!t)return d;const e=t.tone==="danger"?"bg-red-600":t.tone==="warning"?"bg-amber-500":"bg-accent";return a`
      <sc-dialog open label=${t.title}
        @sc-hide=${()=>this.answer(!1)}
        @keydown=${i=>{i.key==="Escape"?(i.preventDefault(),this.answer(!1)):i.key==="Enter"&&t.confirm&&!(i.target instanceof HTMLTextAreaElement)&&(i.preventDefault(),this.answer(!0))}}>
        ${t.body?a`<p class="text-sm text-muted leading-snug">${t.body}</p>`:d}
        ${t.items?.length?a`<ul class="mt-2 space-y-1 text-sm text-ink list-disc pl-5">${t.items.map(i=>a`<li>${i}</li>`)}</ul>`:d}
        <div slot="footer" class="flex items-center justify-end gap-2">
          <button type="button" class="px-3 py-1.5 text-sm rounded-lg text-muted hover:text-ink hover:bg-hover" ?data-dialog-default=${!t.confirm}
            @click=${()=>this.answer(!1)}>${t.cancel??(t.confirm?"Cancel":"Close")}</button>
          ${t.confirm?a`<button type="button" data-dialog-default class="px-3 py-1.5 text-sm rounded-lg font-semibold text-white hover:opacity-90 ${e}"
            @click=${()=>this.answer(!0)}>${t.confirm}</button>`:d}
        </div>
      </sc-dialog>`}setVertical(t){this.activeVerticalId=t,this.composing=!1,this.editingId=null,this.view="queue",this.navOpen=!1;try{localStorage.setItem("cockpit.publisher_vertical",String(t??0))}catch{}}setStage(t){this.stage=t==="scheduled"?"draft":t,this.postId=null,this.metricsForId=null,this.view="queue",this.navOpen=!1}openPost(t){this.postId=t,this.metricsForId=null,this.view="post",this.navOpen=!1}willUpdate(t){super.willUpdate(t),this.activeVerticalId!==null&&(this.verticals.length<2||!this.verticals.some(e=>e.id===this.activeVerticalId))&&(this.activeVerticalId=null)}takenTimes(t){return this.drafts.filter(e=>(e.status==="approved"||e.status==="posting")&&e.scheduled_at&&e.id!==t).map(e=>e.scheduled_at)}postedThisWeek(t){const e=Os(Fo());return this.drafts.filter(i=>i.vertical_id===t.id&&i.status==="posted"&&(i.posted_at??0)>=e).length}async reorderTopic(t,e){const i=this.verticals.findIndex(o=>o.id===t);if(i<0)return;const s=[...this.verticals],[n]=s.splice(i,1);s.splice(i<e?e-1:e,0,n),!s.every((o,r)=>o.id===this.verticals[r]?.id)&&(this.verticals=s,await fetch("/api/publisher/verticals/order",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({ids:s.map(o=>o.id)})}))}async deleteTopic(t){const e=this.drafts.filter(n=>n.vertical_id===t.id).length;if(!await He(this,{title:`Delete ${t.name}?`,body:`${e?`Its ${e} post${e===1?"":"s"} go with it. `:""}This can't be undone. Anything already on LinkedIn stays there, and its proof and voice samples stay as general items.`,confirm:"Delete topic",tone:"danger"}))return;if(!(await fetch(`/api/publisher/verticals/${t.id}?drafts=delete`,{method:"DELETE"})).ok){W(this,"Couldn't delete the topic. Try again.",{tone:"error"});return}this.activeVerticalId===t.id&&this.setVertical(null),await this.refresh(),W(this,`Deleted ${t.name}`)}openCompose(){this.navOpen=!1,this.editorId=null,this.composing=!0,this.aiStartedAt===null&&(this.aiError=""),this.view="editor"}openEditor(t){if(this.fromCopy){W(this,"Still fetching the latest version of this post. Try again in a moment.");return}this.navOpen=!1,this.composing=!1,this.editorId=t,this.view="editor"}async closeEditor(){const t=this.querySelector("publisher-editor");if(t&&!await t.beforeClose()){W(this,"Couldn't save your last edit.",{tone:"error",action:{label:"Leave anyway",run:()=>this.leaveEditor()}});return}this.leaveEditor()}follow(t){this.leaveEditor(),this.setStage(t)}leaveEditor(){this.composing=!1,this.editorId=null,this.createdId=null,this.view="queue",this.refresh()}pickUpAiDraft(){if(this.aiStartedAt===null||this.generating)return;const t=Math.floor(this.aiStartedAt/1e3)-5,e=this.drafts.filter(i=>i.created_at>=t&&i.vertical_id===this.aiTopicId).sort((i,s)=>s.created_at-i.created_at)[0];e?(this.aiStartedAt=null,(this.view==="editor"&&this.composing||this.view==="queue")&&this.openEditor(e.id)):Date.now()-this.aiStartedAt>480*1e3&&(this.aiStartedAt=null)}paintSavedCopy(){try{const t=JSON.parse(localStorage.getItem(Vl)||"null");if(!t||t.login!==localStorage.getItem("mana.api.login"))return;this.verticals=t.data.verticals??[],this.drafts=t.data.drafts??[],this.webhookConfigured=t.data.webhookConfigured??!1,this.linkedinConfigured=t.data.linkedinConfigured??!1,this.linkedin=t.data.linkedin??null,this.fromCopy=!0,this.loading=!1}catch{}}async refresh(){try{const t=await fetch("/api/publisher");if(t.ok){const e=await t.text();try{const n=localStorage.getItem("mana.api.login");n&&e.length<3e5&&localStorage.setItem(Vl,JSON.stringify({login:n,data:JSON.parse(e)}))}catch{}this.fromCopy=!1;const i=JSON.parse(e);this.linkedin=i.linkedin??null;const s=this.imaging;this.imaging=i.imaging??[],this.improving=i.improving??[],this.imageErrors=i.imageErrors??{};for(const[n,o]of Object.entries(this.imageErrors)){const r=`${n}:${o}`;this.toldImageErrors.has(r)||(this.toldImageErrors.add(r),this.started&&W(this,`The image didn't come: ${o}`,{tone:"error"}))}if(this.started=!0,s.some(n=>!this.imaging.includes(n))&&tt(()=>import("./notes-media-DVJdL_lT.js"),__vite__mapDeps([13,7,8,9,10,6])).then(n=>n.forgetMediaCache()),this.verticals=i.verticals,this.drafts=i.drafts,this.webhookConfigured=i.webhookConfigured,this.linkedinConfigured=i.linkedinConfigured??!1,this.setGenerating(i.generating??!1),this.view==="results"&&this.loadInsights(),this.aiStartedAt!==null&&i.draftError&&i.draftError.at>=this.aiStartedAt&&!i.generating&&(this.aiStartedAt=null,this.aiError=i.draftError.message),this.pickUpAiDraft(),this.view==="wizard"&&this.wizardEditId!=null){const n=this.verticals.find(o=>o.id===this.wizardEditId);n&&this.mergeServerIntoForm(n)}this.loading=!1}}catch{}}setGenerating(t){const e=this.genStartedAt!==null&&Date.now()-this.genStartedAt<8e3,i=t||e;i&&!this.generating&&(this.genStartedAt===null&&(this.genStartedAt=Date.now()),this.genTicker||(this.genTicker=setInterval(()=>this.requestUpdate(),1e3))),!i&&this.generating&&(this.genStartedAt=null,this.genTicker&&(clearInterval(this.genTicker),this.genTicker=null)),this.generating=i}genStatusText(){const t=this.genStartedAt?Math.floor((Date.now()-this.genStartedAt)/1e3):0;return`${t<40?"searching what your buyers are talking about":t<100?"reading sources + writing the draft":"still writing — long research pass"}… ${t}s (typically 60–120s)`}mergeServerIntoForm(t){const e={name:t.name,goal:t.goal??"",audience:t.audience??"",offer:t.offer??"",opinions:t.opinions??"",cta:t.cta??"",extra:t.extra??""};let i=this.wizard,s=!1;for(const n of Object.keys(e))!this.dirtyFields.has(n)&&e[n]!==i[n]&&(s||(i={...i}),i[n]=e[n],s=!0);s&&(this.wizard=i),!this.dirtyFields.has("language")&&t.language!==this.wizardLang&&(this.wizardLang=t.language),!this.dirtyFields.has("formality")&&t.formality!==this.wizardFormality&&(this.wizardFormality=t.formality),!this.dirtyFields.has("posts_per_week")&&t.posts_per_week!==this.editPostsPerWeek&&(this.editPostsPerWeek=t.posts_per_week)}openWizard(t){this.flushTopicSave(),this.wizardFrom=this.view==="topics"?"topics":"queue",t?(this.wizardEditId=t.id,this.wizard={name:t.name,goal:t.goal??"",audience:t.audience??"",offer:t.offer??"",opinions:t.opinions??"",cta:t.cta??"",extra:t.extra??""},this.wizardLang=t.language,this.wizardFormality=t.formality,this.editPostsPerWeek=t.posts_per_week,this.editImageDna=t.image_dna||"",this.editImageRefs=Uv(t.image_ref_url)):(this.wizardEditId=null,this.wizard={...Zl},this.wizardLang="de",this.wizardFormality="du",this.editPostsPerWeek=3,this.editImageDna="",this.editImageRefs=[]),this.dirtyFields=new Set,this.wizardStep=0,this.view="wizard",this.navOpen=!1,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus())}updated(t){super.updated?.(t),this.reportView();const e=["wizard","wizardLang","wizardFormality","editPostsPerWeek","editImageDna","editImageRefs"];this.view!=="wizard"||this.wizardEditId==null||!this.dirtyFields.size||e.some(i=>t.has(i))&&(this.topicSaveTimer&&clearTimeout(this.topicSaveTimer),this.topicSaveTimer=setTimeout(()=>void this.flushTopicSave(),1e3))}reportView(){const t=this.composing?null:this.drafts.find(n=>n.id===this.editorId)??null,e=n=>this.verticals.find(o=>o.id===n)?.name??"no topic",i=t?`Publisher · editing draft#${t.id} (${e(t.vertical_id)})${t.source_note?`: "${t.source_note.slice(0,120)}"`:""}`:this.composing?"Publisher · writing a new post (not saved yet, no draft id)":this.view==="post"&&this.postId!=null?`Publisher · reading published post draft#${this.postId}`:`Publisher · ${this.view==="queue"?`${No.find(n=>n.key===this.stage)?.label??this.stage} list`:this.view}`,s=`${i}|${t?.id??""}`;s!==this.viewKey&&(this.viewKey=s,m.getState().setViewContext({tool:"publisher",summary:i,item:t?.id??null}))}async flushTopicSave(){this.topicSaveTimer&&(clearTimeout(this.topicSaveTimer),this.topicSaveTimer=null);const t=this.wizardEditId;if(t==null||!this.dirtyFields.size||!this.wizard.name.trim())return;const e=new Set(this.dirtyFields);this.dirtyFields=new Set;const i={...this.wizard,language:this.wizardLang.trim()||"en",formality:this.wizardFormality,image_dna:this.editImageDna,image_ref_url:this.editImageRefs.length?JSON.stringify(this.editImageRefs):null,posts_per_week:this.editPostsPerWeek};if(!(await fetch(`/api/publisher/verticals/${t}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(i)}).catch(()=>null))?.ok){for(const n of e)this.dirtyFields.add(n);W(this,"Couldn't save the topic. Try again.",{tone:"error"});return}W(this,"Saved"),this.refresh()}async closeEditForm(){await this.flushTopicSave(),this.view=this.wizardFrom}async saveWizard(){if(!this.saving){this.saving=!0;try{const t={...this.wizard,language:this.wizardLang,formality:this.wizardFormality};if(t.image_dna=this.editImageDna,t.image_ref_url=this.editImageRefs.length?JSON.stringify(this.editImageRefs):null,t.posts_per_week=this.editPostsPerWeek,this.wizardEditId!=null)await fetch(`/api/publisher/verticals/${this.wizardEditId}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(t)});else{const e=await fetch("/api/publisher/verticals",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});if(e.ok){const{id:i}=await e.json();this.setVertical(i)}}await this.refresh(),this.view="queue"}finally{this.saving=!1}}}renderLangPills(){const t=[["en","English"],["tr","Türkçe"],["de","Deutsch"]],e=this.wizardLang==="de+en"?"de":this.wizardLang,i=this.langOther||!t.some(([c])=>c===e),s=(c,u,p)=>a`
      <button type="button"
        class="px-3 py-1 rounded-full text-xs border ${c?"border-ink bg-ink text-surface":"border-line text-muted hover:text-ink hover:border-ink/40"}"
        @click=${p}>${u}</button>`,n=c=>{this.dirtyFields.add("language"),this.wizardLang=c},o=e==="de"?["Du","Sie"]:e==="tr"?["Sen","Siz"]:null,r=c=>{this.dirtyFields.add("formality"),this.wizardFormality=c};return a`
      <div class="mt-1 flex flex-wrap items-center gap-2">
        <select aria-label="Language" class=${"h-9 pl-3 pr-8 text-sm bg-surface border border-line rounded-lg text-ink focus:outline-none focus:border-ink"}
          @change=${c=>{const u=c.target.value;u==="other"?(this.langOther=!0,n("")):(this.langOther=!1,n(u))}}>
          ${t.map(([c,u])=>a`<option value=${c} ?selected=${!i&&e===c}>${u}</option>`)}
          <option value="other" ?selected=${i}>Other…</option>
        </select>
        ${i?a`<input class="w-40 h-9 px-3 text-sm bg-surface border border-line rounded-lg text-ink focus:outline-none focus:border-ink"
          placeholder="Which language?" maxlength="30" .value=${this.wizardLang}
          @input=${c=>n(c.target.value)} />`:d}
      </div>
      ${o?a`<div class="mt-3">Anrede<div class="mt-1 flex gap-1.5">
        ${s(this.wizardFormality!=="sie",o[0],()=>r("du"))}
        ${s(this.wizardFormality==="sie",o[1],()=>r("sie"))}
      </div></div>`:d}`}renderEditForm(){const t=this.verticals.find(i=>i.id===this.wizardEditId),e=(i,s,n=!1)=>a`
      <label class="block text-xs text-muted">${s}
        <textarea class="mt-1 w-full ${n?"h-40":"h-20"} px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-y focus:outline-none focus:border-ink text-ink"
          .value=${this.wizard[i]}
          @input=${o=>{this.dirtyFields.add(i),this.wizard={...this.wizard,[i]:o.target.value}}}
        ></textarea></label>`;return a`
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
              <span class="inline-flex text-muted/70 hover:text-ink cursor-help" tabindex="0" title="Your target. Drafts and Results show this week's posts against it.">${ht("info","w-3.5 h-3.5")}</span></span>
              <input type="number" min="1" max="7" class="w-20 px-2 py-1.5 text-sm bg-surface border border-line rounded-lg text-right"
                .value=${String(this.editPostsPerWeek)}
                @input=${i=>{this.dirtyFields.add("posts_per_week"),this.editPostsPerWeek=Number(i.target.value)||3}} /></label>
          </div>
          ${this.renderImageConfig()}
            </div>
          <div class="flex items-center justify-end pt-4">
            ${t?a`<button type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-red-500 hover:bg-red-500/10"
              @click=${()=>void this.deleteTopic(t)}>${ht("trash-2")} Delete topic</button>`:d}
          </div>
        </div>
      </div>
    `}renderWizard(){const t=this.wizardStep===is.length,e=t?null:is[this.wizardStep],i=!e?.required||!!this.wizard[e.key].trim(),s=!!this.wizard.name.trim();return a`
      <div class="flex-1 min-h-0 overflow-y-auto p-4">
        <div class="max-w-lg mana-card p-4 mt-4 mb-24">
          <div class="flex items-center gap-1.5 mb-6">
            ${[...is,null].map((n,o)=>a`<button type="button"
              class="h-2.5 flex-1 rounded-full transition-colors ${o<=this.wizardStep?"bg-accent":"bg-line hover:bg-muted/40"}"
              title=${o<is.length?is[o].q:"Language & tone"}
              aria-label="Go to step ${o+1}"
              @click=${()=>{this.wizardStep=o,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus())}}
            ></button>`)}
            <button type="button"
              class="shrink-0 ml-1 w-6 h-6 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-hover text-base leading-none"
              title=${s?"Save what's here and close":"Close without saving"}
              @click=${()=>{s?this.saveWizard():this.view="queue"}}
            >×</button>
          </div>
          ${e?a`
              <h3 class="text-base font-semibold text-ink mb-1">${e.q}</h3>
              <p class="text-xs text-muted mb-3">${e.hint}</p>
              <textarea
                class="wizard-input w-full ${e.key==="name"?"h-12":"h-24"} px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-none focus:outline-none focus:border-ink placeholder:text-muted/50"
                .value=${this.wizard[e.key]}
                placeholder=${e.required?"":"optional"}
                @input=${n=>{this.wizard={...this.wizard,[e.key]:n.target.value}}}
                @keydown=${n=>{n.key==="Escape"?this.view="queue":n.key==="Enter"&&e.key==="name"&&(n.preventDefault(),i&&(this.wizardStep+=1))}}
              ></textarea>`:a`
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
    `}async draftWithAi(t){if(this.generating||this.aiStartedAt!==null)return;this.aiTopicId=t.topicId,this.aiError="",this.genStartedAt=Date.now(),this.setGenerating(!0);const e=await fetch("/api/publisher/draft",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({verticalId:t.topicId,pillar:t.pillar,angle:t.angle?.trim()||void 0})}).catch(()=>null);if(!e?.ok){this.genStartedAt=null,this.setGenerating(!1),W(this,e?.status===409?"A draft is already being written. Give it a minute.":"Couldn't start the draft. Try again.",{tone:"error"});return}this.aiStartedAt=Date.now()}async removeDraft(t){await He(this,{title:"Delete this post for good?",body:"It leaves the archive and its numbers leave Results. The post on LinkedIn stays.",confirm:"Delete",tone:"danger"})&&(await fetch(`/api/publisher/drafts/${t.id}`,{method:"DELETE"}),await this.refresh())}async act(t,e,i){e==="discard"&&!await He(this,{title:"Discard this draft?",body:"It will leave Drafts.",confirm:"Discard draft",tone:"danger"})||(await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({action:e,...i!==void 0?{body:i}:{}})}),await this.refresh())}startEdit(t){this.editingId=t.id,this.editBody=t.body}swapHook(t,e){const s=(this.editingId===t.id?this.editBody:t.body).split(`
`),n=s.findIndex(o=>o.trim());n>=0?s[n]=e:s.unshift(e),this.editingId=t.id,this.editBody=s.join(`
`)}parseHooks(t){if(!t.hooks)return[];try{const e=JSON.parse(t.hooks);return Array.isArray(e)?e.map(String).map(i=>i.trim()).filter(Boolean):[]}catch{return[]}}async commitEdit(t,e=!1){const i=this.editBody.trim();this.editingId=null,i&&i!==t.body&&await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({body:i})}),e?await this.act({...t,body:i},"approve"):await this.refresh()}async copyBody(t){try{await navigator.clipboard.writeText(t.body),this.copiedId=t.id,setTimeout(()=>{this.copiedId===t.id&&(this.copiedId=null)},2e3)}catch{W(this,"Couldn't copy. Open the post and copy the text by hand.",{tone:"error"})}}openMetrics(t){this.metricsForId=t.id,this.metricsDraft={impressions:t.impressions!=null?String(t.impressions):"",reactions:t.reactions!=null?String(t.reactions):"",comments:t.comments!=null?String(t.comments):""}}async saveMetrics(t){const e={};for(const i of Bo)e[i]=this.metricsDraft[i].trim()===""?null:Number(this.metricsDraft[i]);this.metricsForId=null,await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),await this.refresh()}async savePosting(){const t={webhookUrl:this.webhookUrl.trim(),webhookSecret:this.webhookSecret.trim()};this.linkedinToken.trim()&&(t.linkedinToken=this.linkedinToken.trim()),await fetch("/api/publisher/posting",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),this.linkedinToken="",await this.refresh()}async savePostUrl(t){const e=this.postUrlDraft.trim();this.postUrlForId=null,await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({post_url:e})}),await this.refresh()}async syncMetrics(t){this.syncingId=t.id;try{const e=await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({action:"sync"})});if(!e.ok){const i=await e.json().catch(()=>({}));W(this,`Metrics sync failed: ${i.error||e.status}`,{tone:"error"})}}finally{this.syncingId=null,await this.refresh()}}fileToUploadUrl(t){return new Promise(e=>{const i=new FileReader;i.onload=async()=>{try{const s=await fetch("/api/upload",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({dataUrl:i.result,name:t.name})});if(!s.ok){e(null);return}const{url:n}=await s.json();e(n)}catch{e(null)}},i.onerror=()=>e(null),i.readAsDataURL(t)})}async uploadRefImage(t){const e=t.target,i=[...e.files??[]].slice(0,Uo-this.editImageRefs.length);e.value="";for(const s of i){const n=await this.fileToUploadUrl(s);n&&(this.editImageRefs=[...this.editImageRefs,n],this.dirtyFields.add("image_ref_url"))}}async genImage(t,e="",i=""){this.imaging=[...new Set([...this.imaging,t.id])];const s={...this.imageErrors};delete s[t.id],this.imageErrors=s;for(const o of[...this.toldImageErrors])o.startsWith(`${t.id}:`)&&this.toldImageErrors.delete(o);let n=null;try{n=await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(i?{action:"gen-image",prompt:i}:{action:"gen-image",direction:e,style:"auto"})})}catch{}if(!n||!n.ok&&n.status!==409){this.imaging=this.imaging.filter(r=>r!==t.id);const o=n?(await n.json().catch(()=>null))?.error:null;this.imageErrors={...this.imageErrors,[t.id]:o||"Couldn't reach Mana to start the image."},W(this,"Couldn't start the image. Try again.",{tone:"error"});return}setTimeout(()=>void this.refresh(),2500)}async setDraftImage(t,e){await fetch(`/api/publisher/drafts/${t.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({image_url:e})}),await this.refresh()}async openLibrary(t){await tt(()=>import("./notes-media-DVJdL_lT.js"),__vite__mapDeps([13,7,8,9,10,6])),this.libraryFor=t}renderImageConfig(){return a`
      <div class="space-y-2">
        <label class="block text-xs text-muted">Image brand notes: palette, motifs, do's and don'ts
          <textarea class="mt-1 w-full h-20 px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-y focus:outline-none focus:border-ink text-ink"
            .value=${this.editImageDna}
            @input=${t=>{this.dirtyFields.add("image_dna"),this.editImageDna=t.target.value}}></textarea></label>
        <div>
          <span class="flex items-center gap-1 text-xs text-muted">Reference images
            <span class="inline-flex text-muted/70 hover:text-ink cursor-help" tabindex="0" title="Mana's images match their palette and texture, not what they show. Up to ${Uo}.">${ht("info","w-3.5 h-3.5")}</span></span>
          <div class="mt-1.5 flex flex-wrap gap-2">
            ${this.editImageRefs.map(t=>a`<div class="relative group">
              <img src=${t} alt="Style reference" class="w-20 h-20 object-cover rounded-lg border border-line" />
              <button type="button" aria-label="Remove this reference" title="Remove"
                class="absolute -top-1.5 -right-1.5 w-5 h-5 grid place-items-center rounded-full bg-surface border border-line text-muted hover:text-red-600 shadow-sm"
                @click=${()=>{this.editImageRefs=this.editImageRefs.filter(e=>e!==t),this.dirtyFields.add("image_ref_url")}}>${ht("x","w-3 h-3")}</button>
            </div>`)}
            ${this.editImageRefs.length<Uo?a`<label class="w-20 h-20 grid place-items-center rounded-lg border border-dashed border-line text-muted hover:text-ink hover:border-ink/40 cursor-pointer" title="Add reference images">
              ${ht("image-plus")}<input type="file" accept="image/*" multiple class="hidden" @change=${t=>void this.uploadRefImage(t)} /></label>`:d}
          </div>
        </div>
      </div>`}renderResearch(t){let e=null;try{e=t.research?JSON.parse(t.research):null}catch{}if(!e||!e.queries?.length&&!e.items?.length)return d;const i=this.researchOpenId===t.id;return a`
      <div class="px-4 pt-1">
        <button type="button" class="text-[11px] text-muted hover:text-ink underline decoration-line underline-offset-2"
          @click=${()=>{this.researchOpenId=i?null:t.id}}
        >${i?"▾":"▸"} research trail (${e.items?.length??0} sources)</button>
        ${i?a`<div class="mt-1.5 mb-1 rounded-lg border border-line/60 bg-bg px-3 py-2 space-y-1.5">
              ${e.queries?.length?a`<p class="text-[11px] text-muted"><span class="font-semibold text-[10px]">searched</span> ${e.queries.join(" · ")}</p>`:d}
              ${(e.items??[]).map(s=>a`
                <p class="text-[11px] leading-snug">
                  ${s.url?a`<a class="text-ink underline decoration-line underline-offset-2 hover:decoration-ink" href=${s.url} target="_blank" rel="noopener">${s.title||s.url}</a>`:a`<span class="text-ink">${s.title||"(untitled)"}</span>`}
                  ${s.note?a`<span class="text-muted"> — ${s.note}</span>`:d}
                </p>`)}
            </div>`:d}
      </div>
    `}renderHookAlts(t){if(t.status!=="draft")return d;const e=this.parseHooks(t);return e.length?a`
      <div class="px-4 pt-1 flex flex-wrap items-center gap-1.5">
        <span class="text-[10px] text-muted/70 font-semibold">try hook</span>
        ${e.map(i=>a`
          <button type="button" title=${i}
            class="max-w-[16rem] truncate px-2 py-0.5 text-[11px] rounded-full border border-line text-muted hover:text-ink hover:border-ink"
            @click=${()=>this.swapHook(t,i)}
          >${i}</button>`)}
      </div>`:d}renderDraftImage(t){if(le(t)||t.status==="posted")return d;const e=this.imaging.includes(t.id),i="shrink-0 px-2.5 py-1.5 text-[12px] rounded-lg border border-line text-ink hover:border-ink disabled:opacity-40";return a`
      <section class="px-1 space-y-1.5">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="w-14 shrink-0 text-[12px] font-semibold text-muted">Image</span>
          <button type="button" class=${i} ?disabled=${e} title="Mana reads the post and picks the image" @click=${()=>void this.genImage(t)}>${t.image_url?"New image":"Make image"}</button>
          <button type="button" class=${i} ?disabled=${e} title="Say what the image should show" @click=${()=>{this.describingFor=t.id}}>Describe</button>
          <button type="button" class=${i} @click=${()=>void this.openLibrary(t.id)}>Library</button>
          ${t.image_url?a`<button type="button" class="shrink-0 px-1 text-[12px] text-muted hover:text-red-600" @click=${()=>void this.setDraftImage(t,null)}>Remove</button>`:d}
        </div>
        ${e?a`<p class="flex items-center gap-1.5 px-1 text-[11px] text-ink">
            <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Making the image, about 40 seconds</p>`:this.imageErrors[t.id]?a`<p role="alert" class="px-1 text-[11px] text-red-600">The image didn't come: ${this.imageErrors[t.id]}</p>`:d}
      </section>`}renderDescribeDialog(){const t=this.describingFor!=null?this.drafts.find(n=>n.id===this.describingFor):void 0;if(!t)return d;const e=()=>(this.imagePromptFor[t.id]??"").trim(),i=()=>{this.describingFor=null},s=()=>{const n=e();n&&(i(),this.genImage(t,"",n))};return a`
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
      </sc-dialog>`}renderDraftCard(t){const e=this.editingId===t.id,i=e?this.editBody:t.body,s=i.length,n=i.split(/\s+/).filter(Boolean).length;return a`
      <div class="mana-card">
        <p class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 px-4 pt-3 text-[12px] text-muted">
          <span>${le(t)?"Script":jo[t.pillar]}</span>
          ${t.posted_at?a`<span aria-hidden="true">·</span><span>${new Date(t.posted_at*1e3).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"})}</span>`:d}
          ${this.topicName(t)?a`<span aria-hidden="true">·</span><span>${this.topicName(t)}</span>`:d}
          <span aria-hidden="true">·</span><span class=${!le(t)&&s>1300?"text-amber-600":""}>${le(t)?`${n} words`:`${s} chars`}</span>
          ${t.source_note||t.source_url?a`<span class="inline-flex" title=${t.source_note??""} aria-label="Why this post">${ht("info","w-3.5 h-3.5")}</span>`:d}
          ${t.source_url?a`<a class="underline decoration-line underline-offset-2 hover:text-ink" href=${t.source_url} target="_blank" rel="noopener">source</a>`:d}
        </p>
        ${this.renderResearch(t)}
        ${e?a`<textarea
              class="mx-4 my-2 w-[calc(100%-2rem)] h-56 px-3 py-2 text-sm bg-bg border border-line rounded-lg resize-y focus:outline-none focus:border-ink leading-relaxed"
              .value=${this.editBody}
              @input=${o=>{this.editBody=o.target.value}}
              @keydown=${o=>{o.key==="Escape"&&(this.editingId=null)}}
            ></textarea>`:a`<pre class="px-4 py-2 text-sm text-ink whitespace-pre-wrap font-sans leading-relaxed cursor-text" @click=${()=>t.status==="draft"&&this.startEdit(t)}>${t.body}</pre>`}
        ${this.renderHookAlts(t)}
        ${this.renderDraftImage(t)}
        <div class="flex flex-wrap items-center gap-x-2 gap-y-2 px-4 pb-3">
          ${t.status==="draft"?a`
              <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium"
                @click=${()=>e?void this.commitEdit(t,!0):void this.act(t,"approve")}
              >${!le(t)&&this.webhookConfigured?"Approve & post":"Approve"}</button>
              ${e?a`<button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover" @click=${()=>void this.commitEdit(t)}>Save edit</button>`:a`<button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-muted hover:text-ink hover:bg-hover" @click=${()=>this.startEdit(t)}>Edit</button>`}
              <button type="button" class="ml-auto text-[11px] text-muted hover:text-red-600" @click=${()=>void this.act(t,"discard")}>discard</button>`:t.status==="approved"?a`
                <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover"
                  @click=${()=>void this.copyBody(t)}>${this.copiedId===t.id?"Copied ✓":le(t)?"Copy script":"Copy post"}</button>
                <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10"
                  @click=${()=>void this.act(t,"mark-posted")}>${le(t)?"Video is up":"I posted it"}</button>
                <button type="button" class="ml-auto text-[11px] text-muted hover:text-ink" @click=${()=>void this.act(t,"reopen")}>back to drafts</button>`:a`${le(t)?d:this.renderMetrics(t)}
                <span class="ml-auto inline-flex items-center gap-2">
                  <button type="button" class="text-[11px] text-muted hover:text-ink" title="Mis-tap? Back to approved (doesn't touch LinkedIn)" @click=${()=>void this.act(t,"unpost")}>Undo</button>
                  <button type="button" class="text-[11px] text-muted hover:text-red-600" title="Delete from the archive" @click=${()=>void this.removeDraft(t)}>Delete</button>
                  <button type="button" class="px-2 py-1 text-[11px] rounded-md border border-line text-muted hover:text-ink" @click=${()=>void this.copyBody(t)}>${this.copiedId===t.id?"Copied ✓":"Copy"}</button>
                </span>`}
        </div>
      </div>
    `}renderMetrics(t){if(this.metricsForId===t.id)return a`<span class="inline-flex items-center gap-1.5 flex-wrap">
        ${Bo.map(s=>a`<label class="inline-flex items-center gap-1 text-[11px] text-muted">${s[0].toUpperCase()+s.slice(1)}
          <input type="number" min="0" class="w-14 px-1 py-0.5 text-[11px] bg-bg border border-line rounded text-right focus:outline-none focus:border-ink"
            .value=${this.metricsDraft[s]}
            @input=${n=>{this.metricsDraft={...this.metricsDraft,[s]:n.target.value}}}
            @keydown=${n=>{n.key==="Enter"?this.saveMetrics(t):n.key==="Escape"&&(this.metricsForId=null)}}
          /></label>`)}
        <button type="button" class="px-1.5 py-0.5 text-[10px] rounded border border-ink text-ink hover:bg-hover" @click=${()=>void this.saveMetrics(t)}>save</button>
      </span>`;const e=Bo.some(s=>t[s]!=null),i=(s,n)=>s==null?d:a`<span class="whitespace-nowrap"><span class="text-ink tabular-nums">${s.toLocaleString()}</span> ${n}${s===1?"":"s"}</span>`;return a`<span class="inline-flex items-center gap-3 flex-wrap">
      <button type="button" class="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-left text-[12px] text-muted hover:text-ink"
        title=${t.metrics_synced_at!=null?"Read from LinkedIn when you open it. Click to correct by hand.":"Enter this post's numbers"}
        @click=${()=>this.openMetrics(t)}>
        ${e?a`${i(t.impressions,"impression")}${i(t.reactions,"reaction")}${i(t.comments,"comment")}`:a`<span class="underline decoration-line underline-offset-2">Enter numbers</span>`}
      </button>
      ${this.renderMetricsSource(t)}
    </span>`}renderMetricsSource(t){return this.postUrlForId===t.id?a`<span class="inline-flex items-center gap-1">
        <input type="url" placeholder="https://linkedin.com/…/posts/…" .value=${this.postUrlDraft}
          class="w-52 px-1.5 py-0.5 text-[10px] bg-bg border border-line rounded focus:outline-none focus:border-ink"
          @input=${e=>{this.postUrlDraft=e.target.value}}
          @keydown=${e=>{e.key==="Enter"?this.savePostUrl(t):e.key==="Escape"&&(this.postUrlForId=null)}} />
        <button type="button" class="px-1 py-0.5 text-[10px] rounded border border-ink text-ink hover:bg-hover" @click=${()=>void this.savePostUrl(t)}>save</button>
      </span>`:a`
      ${t.post_url?a`<a class="inline-flex items-center gap-1 text-[12px] text-muted hover:text-ink" href=${t.post_url} target="_blank" rel="noopener">View on LinkedIn ${ht("external-link","w-3 h-3")}</a>`:a`<button type="button" class="text-[10px] text-muted/70 hover:text-ink" title="Paste the LinkedIn post URL to enable metric auto-sync"
            @click=${()=>{this.postUrlForId=t.id,this.postUrlDraft=t.post_url??""}}>Link the post</button>`}
      ${this.linkedinConfigured&&(t.post_url||t.post_urn)?a`<button type="button" class="text-[10px] text-accent/90 hover:text-accent ${this.syncingId===t.id?"opacity-50 pointer-events-none":""}"
            title="Pull real impressions/reactions/comments from LinkedIn now"
            @click=${()=>void this.syncMetrics(t)}>${this.syncingId===t.id?"syncing…":"⟳ sync"}</button>`:d}`}topicName(t){return this.verticals.find(e=>e.id===t.vertical_id)?.name}postTitle(t){return t.body.split(`
`).find(e=>e.trim())?.trim()||t.hook_used||"(no text)"}renderPublishedRow(t){const e=this.postTitle(t),i=tc(t.posted_at??t.created_at),s=n=>a`<span class="pub-num">${n?n.toLocaleString():""}</span>`;return a`
      <li class="pub-row">
        <button type="button" class="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-hover"
          @click=${()=>this.openPost(t.id)}>
          <span class="flex-1 min-w-0 text-sm text-ink whitespace-normal [overflow-wrap:anywhere]">${e}
            ${this.wide?d:a`<span class="block text-[11px] text-muted tabular-nums">${i}</span>`}
          </span>
          ${this.wide?a`<span class="pub-date">${i}</span>`:d}
          ${s(t.impressions)}${s(t.reactions)}${s(t.comments)}
        </button>
      </li>`}async saveLinkedInApp(){if(!(!this.liClientId.trim()||this.liSaving)){this.liSaving=!0;try{if(!(await fetch("/api/publisher/linkedin/app",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({clientId:this.liClientId.trim(),clientSecret:this.liClientSecret.trim()||void 0})})).ok){W(this,"Couldn't save the app details. Try again.",{tone:"error"});return}this.liClientSecret="",await this.refresh()}finally{this.liSaving=!1}}}async disconnectLinkedIn(){await He(this,{title:"Disconnect LinkedIn?",body:"Scheduled posts won't go out until you connect again.",confirm:"Disconnect",tone:"warning"})&&(await fetch("/api/publisher/linkedin",{method:"DELETE"}),await this.refresh(),W(this,"LinkedIn disconnected"))}async saveHeadline(t){const e=t.trim();if(e!==(m.getState().settings[hn]??""))try{await m.getState().setSetting(hn,e),W(this,"Headline saved")}catch{W(this,"Couldn't save the headline",{tone:"error"})}}renderSettingsPage(){const t=n=>a`<span class="inline-block w-1.5 h-1.5 rounded-full ${n?"bg-accent":"bg-line"}"></span>`,e=this.linkedin,i=e?.expiresAt?Math.ceil((e.expiresAt-Date.now())/864e5):null,s="mt-1 w-full px-2.5 py-1.5 text-sm bg-bg border border-line rounded-lg focus:outline-none focus:border-ink text-ink";return a`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
        <div class="max-w-[40rem] space-y-3 pb-6">
          <section class="mana-card p-4 space-y-1">
            <label class="block text-sm text-ink font-medium" for="pub-headline">Your LinkedIn headline</label>
            <p class="text-[12px] text-muted">Shown under your name on every post preview.</p>
            <input id="pub-headline" type="text" class=${s} placeholder="Workflow Automation Engineer | Product Developer"
              .value=${m.getState().settings[hn]??""}
              @keydown=${n=>{n.key==="Enter"&&n.target.blur()}}
              @change=${n=>void this.saveHeadline(n.target.value)} />
          </section>
          <section class="mana-card p-4 space-y-3">
            <div class="flex items-center gap-2">
              <span class="text-sm text-ink font-medium">LinkedIn</span>
              <span class="ml-auto inline-flex items-center gap-1.5 text-[12px] text-muted">${t(!!e?.connected)}
                ${e?.connected?`Connected as ${e.name??"you"}${i!==null?` · ${i} day${i===1?"":"s"} left`:""}`:e?.expiresAt?"Connection expired":"Not connected"}</span>
            </div>
            ${e?.connected?a`<div class="flex items-center gap-2">
                  <a class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover" href="/api/publisher/linkedin/connect">Reconnect</a>
                  <button type="button" class="text-[12px] text-muted hover:text-red-600" @click=${()=>void this.disconnectLinkedIn()}>Disconnect</button>
                  <span class="ml-auto text-[11px] text-muted">LinkedIn logins last 60 days. Mana reminds you 5 days before.</span>
                </div>`:a`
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
            ${this.showLegacy?a`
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
      </div>`}renderQueue(){if(this.loading)return a`<div class="flex-1"></div>`;if(!this.verticals.length&&!this.drafts.length&&this.stage!=="posted")return a`<div class="flex-1 min-h-0 overflow-y-auto p-3">
        <div class="max-w-[40rem] mana-card px-4 py-6 text-center">
          <p class="text-sm text-ink font-medium">Start with a topic.</p>
          <p class="text-xs text-muted mt-1 max-w-md mx-auto">A topic is one thing you post about, with its own audience, voice, language and weekly target. Nothing posts without your approval.</p>
          <button type="button" class="mt-3 px-4 py-1.5 text-sm rounded-lg border border-ink text-ink hover:bg-hover" @click=${()=>this.openWizard()}>Create a topic</button>
        </div>
      </div>`;const t=e=>this.drafts.filter(i=>Jl(i)===e).sort((i,s)=>e==="scheduled"?(i.scheduled_at??0)-(s.scheduled_at??0):(s.posted_at??s.created_at)-(i.posted_at??i.created_at));return a`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
       <div class="w-full space-y-4 pb-6">
        ${this.generating?a`<div class="px-4 py-3 mana-card">
              <div class="flex items-center gap-2 text-xs text-ink">
                <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>
                ${this.genStatusText()}
              </div>
            </div>`:d}
        ${this.stage==="posted"?this.renderPublished(t("posted")):this.renderDrafts(t("scheduled"),t("draft"))}
       </div>
      </div>`}renderDraftTable(t,e){if(!t.length)return d;const i=e?"Scheduled":"Drafts",s=["Title","Date","Topic"],{column:n,descending:o}=this.draftSort??{column:"Date",descending:!e},r=c=>{this.draftSort={column:c,descending:c===n?!o:c==="Date"}},l=t.map(c=>({draft:c,Title:this.postTitle(c),Topic:this.topicName(c)??"",Date:e?c.scheduled_at??c.created_at:c.created_at}));return l.sort((c,u)=>{const p=n==="Date"?c.Date-u.Date:c[n].localeCompare(u[n],void 0,{sensitivity:"base",numeric:!0});return(o?-p:p)||u.Date-c.Date||u.draft.id-c.draft.id}),a`<div class="mana-card overflow-hidden">
      ${e?a`<h4 class="px-3 py-2 text-sm font-semibold">${i}</h4>`:d}
      <table aria-label=${i} class="w-full table-fixed text-left text-xs text-muted">
        <colgroup>
          <col />
          <col style=${e?"width:10rem":"width:5.5rem"} />
          <col style=${this.wide?"width:9rem":"width:24%"} />
        </colgroup>
        <thead><tr class="border-b border-line">
          ${s.map(c=>a`<th scope="col" class="font-normal"
            aria-sort=${n===c?o?"descending":"ascending":"none"}>
            <button type="button" class="w-full text-left px-2 sm:px-3 py-2 hover:text-ink" @click=${()=>r(c)}>
              ${c}${n===c?a`<span aria-hidden="true">${o?" ↓":" ↑"}</span>`:d}
            </button></th>`)}
        </tr></thead>
        <tbody>${l.map(({draft:c,Title:u,Date:p,Topic:g})=>a`
          <tr class="cursor-pointer hover:bg-hover border-b last:border-b-0 border-line" @click=${()=>this.openEditor(c.id)}>
            <td><button type="button" class="w-full text-sm text-left text-ink whitespace-normal [overflow-wrap:anywhere] px-2 sm:px-3 py-2">${u}</button></td>
            <td class="tabular-nums px-2 sm:px-3 py-2">${c.status==="posting"?"Posting…":e?jv(p):new Date(p*1e3).toLocaleDateString("en-US",{month:"short",day:"numeric"})}</td>
            <td class="px-2 sm:px-3 py-2 [overflow-wrap:anywhere]">${g||"—"}</td>
          </tr>`)}</tbody>
      </table>
    </div>`}renderDrafts(t,e){return!t.length&&!e.length?this.generating?d:a`<p class="px-1 py-6 text-center text-xs text-muted">No drafts. New post writes one.</p>`:a`${this.renderDraftTable(e,!1)}${this.renderDraftTable(t,!0)}`}renderPublished(t){if(!t.length)return a`<p class="px-1 py-6 text-center text-xs text-muted">Nothing published yet. Posts you put on LinkedIn show up here once you open LinkedIn.</p>`;const e=this.wide?["Impressions","Reactions","Comments"]:["Views","Likes","Replies"];return a`
      <div class="mana-card overflow-hidden">
        <div class="flex items-center gap-3 px-3 py-2 text-[12px] text-muted border-b border-line">
          <span class="flex-1 min-w-0">Post</span>
          ${this.wide?a`<span class="pub-date">Date</span>`:d}
          ${e.map(i=>a`<span class="pub-num pub-th">${i}</span>`)}
        </div>
        <ul>${t.map(i=>this.renderPublishedRow(i))}</ul>
      </div>`}renderPostPage(){const t=this.drafts.find(e=>e.id===this.postId);return a`
      <div class="flex-1 min-h-0 overflow-y-auto p-3" style="scrollbar-gutter:stable both-edges">
        <div class="mx-auto max-w-[40rem] pb-6">
          ${t?le(t)?this.renderDraftCard(t):this.renderPublishedPost(t):a`<p class="px-1 py-6 text-center text-xs text-muted">That post is gone.</p>`}
        </div>
      </div>`}renderPublishedPost(t){const e=t.posted_at?new Date(t.posted_at*1e3).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"}):"",i=this.verticals.find(r=>r.id===t.vertical_id)?.name,s=t.post_urn?.startsWith("urn:li:")?t.post_urn:null,n=s?`https://www.linkedin.com/analytics/post-summary/${s}/`:t.post_url??null,o="text-[12px] text-muted hover:text-ink";return a`
      <section class="mana-card p-3 max-w-[40rem]">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
          <p class="text-[12px] text-muted mr-auto">${[e,i].filter(Boolean).join(" · ")}</p>
          ${t.post_url?a`<a class="inline-flex items-center gap-1 ${o}" href=${t.post_url} target="_blank" rel="noopener">View on LinkedIn ${ht("external-link","w-3 h-3")}</a>`:d}
          <button type="button" class=${o} title="Correct the numbers by hand" @click=${()=>this.openMetrics(t)}>Edit numbers</button>
          <button type="button" class=${o} @click=${()=>void this.copyBody(t)}>${this.copiedId===t.id?"Copied":"Copy text"}</button>
          <button type="button" class=${o} title="Mis-tap? Back to drafts (doesn't touch LinkedIn)" @click=${()=>void this.act(t,"unpost")}>Undo</button>
          <button type="button" class="text-[12px] text-muted hover:text-red-600" @click=${()=>void this.removeDraft(t)}>Delete</button>
        </div>
        ${this.metricsForId===t.id?a`<div class="px-1 pt-3">${this.renderMetrics(t)}</div>`:d}
        <div class="flex items-center gap-1 mt-3 mb-2">
          ${["desktop","mobile"].map(r=>a`<button type="button"
            class="px-2.5 py-1 text-[11px] rounded-full ${this.postPreviewMode===r?"bg-hover text-ink font-medium":"text-muted hover:text-ink"}"
            @click=${()=>{this.postPreviewMode=r}}>${r==="mobile"?"Phone":"Desktop"}</button>`)}
        </div>
        <linkedin-preview .text=${t.body} .mode=${this.postPreviewMode} .imageUrl=${t.image_url??null} .authorName=${this.linkedin?.name??null}
          .stats=${{impressions:t.impressions,reactions:t.reactions,comments:t.comments}} .postedAt=${t.posted_at} .analyticsUrl=${n}></linkedin-preview>
      </section>`}renderTopicsPage(){return a`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
        <div class="max-w-[40rem] pb-6">
          ${this.verticals.length?a`<div class="mana-card overflow-hidden">
              <!-- A table like Published: how each topic is doing this week, and when it last went out (Serdar 2026-12-06) -->
              <div class="flex items-center gap-3 px-3 py-2 text-[12px] text-muted border-b border-line">
                <span class="flex-1 min-w-0">Topic</span>
                <span class="pub-num pub-th">${this.wide?"This week":"Week"}</span>
                <span class="pub-date">${this.wide?"Last post":"Last"}</span>
              </div>
              <ul>${this.verticals.map((t,e)=>{const i=Math.max(0,...this.drafts.filter(n=>n.vertical_id===t.id&&n.status==="posted").map(n=>n.posted_at??0)),s=this.postedThisWeek(t);return a`
                <li class="pub-row relative ${this.topicDrag.dropClass(t.id)}" draggable="true"
                  @mousedown=${()=>this.topicDrag.arm(t.id)} @mouseup=${this.topicDrag.disarm}
                  @dragstart=${n=>this.topicDrag.onDragStart(n,t.id)} @dragend=${this.topicDrag.onDragEnd}
                  @dragover=${n=>this.topicDrag.onDragOver(n,t.id,e)} @dragleave=${this.topicDrag.onDragLeave}
                  @drop=${n=>this.topicDrag.onDrop(n,t.id,e)}>
                  <button type="button" class="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-hover ${this.topicDrag.isDragging(t.id)&&this.topicDrag.active?"opacity-40":""}"
                    @click=${()=>this.openWizard(t)}>
                    <span class="flex-1 min-w-0 text-sm text-ink truncate">${t.name}</span>
                    <span class="pub-num" title="${s} of ${t.posts_per_week} posts this week">${s} of ${t.posts_per_week}</span>
                    <span class="pub-date">${i?tc(i):"Not yet"}</span>
                  </button>
                </li>`})}</ul></div>`:a`<p class="px-1 py-6 text-center text-xs text-muted">No topics yet. New topic sets one up.</p>`}
        </div>
      </div>`}navRow(t,e){return a`
      <button type="button" class="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-sm text-left ${e.active?"bg-accent-soft text-ink font-medium":"text-muted hover:text-ink hover:bg-hover"}"
        @click=${e.onClick}>
        ${ht(e.icon,"w-4 h-4 shrink-0")}
        <span class="flex-1 min-w-0 truncate">${t}</span>
        ${e.badge?a`<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-soft text-accent font-medium">${e.badge}</span>`:d}
        ${e.count?a`<span class="text-xs text-muted">${e.count}</span>`:d}
      </button>`}toggleNav(){this.navHidden=!this.navHidden;try{localStorage.setItem("cockpit.publisher_nav_hidden",this.navHidden?"1":"0")}catch{}}startResize(t){const e=t.currentTarget,i=t.clientX,s=this.navWidth;e.setPointerCapture(t.pointerId);const n=r=>{this.navWidth=Math.min(Xl,Math.max(Ql,s+r.clientX-i))},o=()=>{e.removeEventListener("pointermove",n),e.removeEventListener("pointerup",o),e.removeEventListener("pointercancel",o);try{localStorage.setItem("cockpit.publisher_nav_width",String(this.navWidth))}catch{}};e.addEventListener("pointermove",n),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),t.preventDefault()}pipelineItems(){const t=i=>this.drafts.filter(s=>i.includes(Jl(s))).length,e=this.view==="queue"||this.view==="post";return[{label:"Results",icon:"bar-chart",active:this.view==="results",count:0,onClick:()=>this.openResults()},{label:"Drafts",icon:"file-text",active:e&&this.stage==="draft",count:t(["draft","scheduled"]),onClick:()=>this.setStage("draft")},{label:"Published",icon:"send",active:e&&this.stage==="posted",count:t(["posted"]),onClick:()=>this.setStage("posted")},{label:"Topics",icon:"tag",active:this.view==="topics"||this.view==="wizard"&&this.wizardFrom==="topics",count:this.verticals.length>1?this.verticals.length:0,onClick:()=>this.openTopics()}]}openTopics(){this.view="topics",this.navOpen=!1}openResults(){this.view="results",this.navOpen=!1,this.loadInsights(!0)}renderNavRail(){const t="relative w-9 h-9 grid place-items-center rounded-lg";return a`
      <aside class="shrink-0 w-12 h-full flex flex-col items-center gap-1 pt-3 pb-2 bg-surface border-r border-line/60 overflow-y-auto">
        <button type="button" class="${t} text-muted hover:text-ink hover:bg-hover" aria-label="Show sidebar" title="Show sidebar"
          @click=${()=>this.toggleNav()}>${ht("layout-sidebar")}</button>
        ${this.pipelineItems().map(e=>a`<button type="button" class="${t} ${e.active?"bg-accent-soft text-ink":"text-muted hover:text-ink hover:bg-hover"}"
          aria-label=${e.label} title=${e.count?`${e.label} (${e.count})`:e.label} @click=${e.onClick}>${ht(e.icon)}</button>`)}
        <div class="flex-1"></div>
        <button type="button" class="${t} ${this.view==="settings"?"bg-accent-soft text-ink":"text-muted hover:text-ink hover:bg-hover"}"
          aria-label="Settings" title="Settings" @click=${()=>{this.view="settings",this.navOpen=!1}}>${ht("settings")}</button>
      </aside>`}renderNav(){return a`
      ${this.wide?a`<div class="flex justify-end pr-2 pt-3 pb-1 shrink-0">
        <button type="button" class="w-8 h-8 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-hover"
          aria-label="Hide sidebar" title="Hide sidebar" @click=${()=>this.toggleNav()}>${ht("layout-sidebar")}</button>
      </div>`:d}
      <nav class="flex-1 min-h-0 overflow-y-auto px-2 ${this.wide?"":"pt-3"} pb-2" aria-label="Publisher">
        ${this.pipelineItems().map(t=>this.navRow(t.label,t))}
      </nav>
      <div class="px-2 pb-2 shrink-0 border-t border-line/60 pt-2">
        ${this.navRow("Settings",{icon:"settings",active:this.view==="settings",onClick:()=>{this.view="settings",this.navOpen=!1}})}
      </div>`}renderResults(){const t=Fo(),e=this.resultsRange==="all"?0:t-Number(this.resultsRange)*86400,i=this.drafts.filter(T=>T.status==="posted"&&!le(T)&&(this.activeVerticalId==null||T.vertical_id===this.activeVerticalId)),s=i.filter(T=>(T.posted_at??T.created_at)>=e),n=this.resultsRange==="all"?"all time":`last ${this.resultsRange} days`;if(!s.length)return a`<div class="flex-1 min-h-0 overflow-y-auto p-3"><div class="max-w-[65rem]">
      <p class="mana-card px-4 py-8 text-center text-sm text-muted">Nothing published in the ${n}.</p></div></div>`;const o=T=>Math.round(T).toLocaleString(),r=T=>T>=1e4?`${Math.round(T/1e3)}k`:T>=1e3?`${(T/1e3).toFixed(1)}k`:String(Math.round(T)),l=(T,I)=>I>0?`${(T/I*100).toFixed(T/I<.1?1:0)}%`:"",c=(T,I)=>T.reduce((Mt,ae)=>Mt+(ae[I]??0),0),u=s.filter(T=>T.impressions!=null),p=c(u,"impressions"),g=c(s,"reactions"),f=c(s,"comments"),b=T=>{const I=T.filter(Mt=>Mt.impressions);return l(c(I,"reactions")+c(I,"comments"),c(I,"impressions"))},y=this.activeVerticalId==null?this.verticals:this.verticals.filter(T=>T.id===this.activeVerticalId),x=Os(t),w=i.filter(T=>(T.posted_at??0)>=x).length,S=y.reduce((T,I)=>T+I.posts_per_week,0),U=a`<svg viewBox="0 0 24 24" class="w-4 h-4 text-[var(--link)]" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,z=(T,I,Mt,ae,Ai)=>a`
      <div class="mana-card px-4 py-3.5 min-w-0">
        <div class="flex items-center gap-1.5 text-[13px] text-ink">${T}</div>
        <div class="mt-1.5 flex items-baseline gap-2 min-w-0">
          <span class="text-2xl font-semibold text-ink tabular-nums">${I}</span>
          ${Mt?a`<span class="text-[15px] font-medium text-ink tabular-nums">${Mt}</span><span class="text-[12px] text-muted truncate">${ae}</span>`:d}
        </div>
        <div class="mt-1 text-[12px] text-muted truncate">${Ai}</div>
      </div>`,P=this.resultsRange!=="all",Q=T=>{const I=new Date(T*1e3);if(!P)return{key:`${I.getFullYear()}-${String(I.getMonth()+1).padStart(2,"0")}`,label:I.toLocaleDateString(void 0,{month:"short"})};const Mt=Os(T);return{key:String(Mt),label:new Date(Mt*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric"})}},k=new Map;if(P)for(let T=Os(e);T<=t;T+=7*86400){const I=Q(T);k.set(I.key,{label:I.label,imp:0,posts:0})}else{const T=new Date(Math.min(...s.map(I=>I.posted_at??I.created_at))*1e3);for(let I=new Date(T.getFullYear(),T.getMonth(),1);I.getTime()<=t*1e3;I.setMonth(I.getMonth()+1)){const Mt=Q(I.getTime()/1e3);k.set(Mt.key,{label:Mt.label,imp:0,posts:0})}}for(const T of s){const I=k.get(Q(T.posted_at??T.created_at).key);I&&(I.imp+=T.impressions??0,I.posts+=1)}const M=[...k.values()],ot=T=>getComputedStyle(document.documentElement).getPropertyValue(T).trim(),ei={type:"bar",data:{labels:M.map(T=>T.label),datasets:[{label:"Impressions",data:M.map(T=>T.imp),backgroundColor:ot("--link")||"#0a66c2",borderRadius:4,maxBarThickness:44}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{callbacks:{afterLabel:T=>{const I=M[T.dataIndex]?.posts??0;return`${I} post${I===1?"":"s"}`}}}},scales:{x:{grid:{display:!1},border:{display:!1},ticks:{color:ot("--muted")}},y:{beginAtZero:!0,border:{display:!1},grid:{color:ot("--line")},ticks:{color:ot("--muted"),maxTicksLimit:4,callback:T=>r(Number(T))}}}}},Et=(T,I,Mt)=>a`
      <section class="mana-card px-4 pt-3.5 pb-1">
        <h3 class="text-[15px] font-semibold text-ink">${T}</h3>
        <table class="mt-2 w-full text-[13px] tabular-nums">
          <thead><tr class="text-muted border-b border-line">
            <th class="py-2 pr-3 text-left font-medium">${I}</th>
            <th class="py-2 pl-3 text-right font-medium">Posts</th>
            ${this.wide?a`<th class="py-2 pl-3 text-right font-medium">Impressions</th>`:d}
            <th class="py-2 pl-3 text-right font-medium">${this.wide?"Per post":"Avg"}</th>
            ${this.wide?a`<th class="py-2 pl-3 text-right font-medium">Reactions</th><th class="py-2 pl-3 text-right font-medium">Comments</th>`:d}
            <th class="py-2 pl-3 text-right font-medium">Engaged</th>
          </tr></thead>
          <tbody>${Mt.map(ae=>{const Ai=ae.list.filter(wh=>wh.impressions!=null),$r=c(Ai,"impressions"),kr=b(ae.list);return a`<tr class="border-b border-line last:border-0">
              <td class="py-2.5 pr-3 text-ink truncate max-w-[16rem]">${ae.name}</td>
              <td class="py-2.5 pl-3 text-right text-ink">${ae.list.length}</td>
              ${this.wide?a`<td class="py-2.5 pl-3 text-right text-ink">${Ai.length?o($r):""}</td>`:d}
              <td class="py-2.5 pl-3 text-right text-ink">${Ai.length?o($r/Ai.length):""}</td>
              ${this.wide?a`<td class="py-2.5 pl-3 text-right text-ink">${c(ae.list,"reactions")||""}</td><td class="py-2.5 pl-3 text-right text-ink">${c(ae.list,"comments")||""}</td>`:d}
              <td class="py-2.5 pl-3 text-right">${kr?a`<span class="pub-pill">${kr}</span>`:""}</td>
            </tr>`})}</tbody>
        </table>
      </section>`,ii=Object.keys(jo).map(T=>({name:jo[T],list:s.filter(I=>I.pillar===T)})).filter(T=>T.list.length).sort((T,I)=>c(I.list,"impressions")/I.list.length-c(T.list,"impressions")/T.list.length),Is=y.map(T=>({name:T.name,list:s.filter(I=>I.vertical_id===T.id)})).filter(T=>T.list.length);return a`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
       <div class="max-w-[65rem] space-y-3 pb-6">
        <div class="grid grid-cols-2 ${this.wide?"lg:grid-cols-4":""} gap-3">
          ${z(a`${U}<span>LinkedIn</span>`,u.length?o(p):"",b(s),"engaged",`impressions on ${s.length} post${s.length===1?"":"s"}`)}
          ${z("Posts",String(s.length),"","",S?`${w} of ${S} this week`:`${w} this week`)}
          ${z("Reactions",g?o(g):"",u.length&&g?r(g/s.length):"","per post",p?`${(g/p*1e3).toFixed(1)} per 1,000 impressions`:"")}
          ${z("Comments",f?o(f):"",f?r(f/s.length):"","per post",`on ${s.filter(T=>T.comments).length} of ${s.length} posts`)}
        </div>
        <section class="mana-card px-4 pt-3.5 pb-3">
          <div class="flex items-baseline justify-between gap-3">
            <h3 class="text-[15px] font-semibold text-ink">Impressions</h3>
            <span class="text-[12px] text-muted tabular-nums">${o(p)} · ${n}</span>
          </div>
          <finance-chart class="block mt-2" label="Impressions per ${P?"week":"month"}" .config=${ei} height="220px"></finance-chart>
        </section>
        ${Et("Formats","Format",ii)}
        ${Is.length>1?Et("Topics","Topic",Is):d}
       </div>
      </div>`}async loadInsights(t=!1){const e=this.drafts.filter(i=>i.status==="posted").map(i=>`${i.id}:${i.pillar}:${i.posted_at}:${i.impressions}:${i.reactions}:${i.comments}:${i.leads}`).join(",");if(!(!t&&e===this.insightsFor&&this.insights)){this.insightsFor=e;try{const i=await fetch("/api/publisher/insights");i.ok&&(this.insights=(await i.json()).insights)}catch{}}}renderEditor(){const t=this.composing?null:this.drafts.find(n=>n.id===this.editorId)??null;if(!this.composing&&!t&&this.editorId!==this.createdId)return a`<p class="p-6 text-center text-xs text-muted">That post is gone.</p>`;const e=this.verticals.find(n=>n.id===(t?.vertical_id??this.activeVerticalId))??this.verticals[0],i=this.drafts.filter(n=>n.id!==t?.id),s=e?Ph(e,i,Fo(),this.takenTimes(t?.id)):null;return a`<publisher-editor class="flex flex-col flex-1 min-h-0"
      .draft=${t} .topics=${this.verticals} .defaultTopicId=${this.activeVerticalId??this.verticals[0]?.id??null} .defaultScheduleAt=${s}
      .backLabel=${No.find(n=>n.key===this.stage).label}
      .linkedinConnected=${!!this.linkedin?.connected} .webhookConfigured=${this.webhookConfigured} .twoCol=${this.twoCol} .authorName=${this.linkedin?.name??null}
      .renderImage=${n=>this.renderDraftImage(n)}
      .improving=${t!=null&&this.improving.includes(t.id)}
      .aiWriting=${this.composing&&(this.aiStartedAt!==null||this.generating)} .aiError=${this.composing?this.aiError:""}
      @ai-draft=${n=>void this.draftWithAi(n.detail)}
      @changed=${()=>void this.refresh()}
      @improved=${n=>{const o=this.drafts.find(r=>r.id===n.detail.id);o&&(!o.image_url||n.detail.image)&&!this.imaging.includes(o.id)&&this.genImage(o,n.detail.image)}}
      @opened=${n=>{this.composing=!1,this.editorId=n.detail.id,this.createdId=n.detail.id}}
      @moved=${n=>this.follow(n.detail.stage)}
      @close=${()=>void this.closeEditor()}
      @force-close=${()=>this.leaveEditor()}></publisher-editor>`}renderMainHeader(){if(this.view==="editor")return d;const t=this.view==="queue",e=this.verticals.length===1?this.verticals[0]:null,i=No.find(u=>u.key===this.stage).label,s=this.view==="settings"?"Settings":this.view==="wizard"?this.wizardEditId!=null?"":"New topic":this.view==="results"?"Results":this.view==="topics"?"Topics":this.view==="post"?"":i,n=t&&this.stage==="posted",o=this.view==="wizard"&&this.wizardEditId==null?"max-w-lg":t?"":this.view==="results"?"max-w-[65rem]":"max-w-[40rem]",r=this.view==="wizard"&&this.wizardEditId!=null,l=(u,p)=>a`<button type="button" class="flex items-center h-8 pl-1 pr-2 -ml-1 rounded-lg text-sm font-medium text-accent hover:bg-hover min-w-0"
      @click=${p}>${ht("chevron-left")} <span class="truncate">${u}</span></button>`,c="shrink-0 w-8 h-8 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-hover";return a`
      <header class="px-3 pt-3 shrink-0"><div class="${o} ${this.view==="post"?"mx-auto":""} w-full flex items-center gap-2 px-1 py-1">
        ${r?l(this.wizardFrom==="topics"?"Topics":this.verticals.find(u=>u.id===this.wizardEditId)?.name??"Back",()=>void this.closeEditForm()):this.view==="post"?l("Published",()=>this.setStage("posted")):this.wide?d:a`<button type="button" class="${c} -ml-2 text-accent" aria-label="Menu" title="Menu" @click=${()=>{this.navOpen=!0}}>${ht("chevron-left")}</button>`}
        <div class="${this.wide?"flex-1 min-w-0 min-h-8 flex flex-col justify-center":"flex-1 min-w-[4.5rem]"}">
          ${s?a`<h3 class="text-sm font-semibold text-ink truncate" title=${s}>${s}</h3>`:d}
          ${t&&this.stage==="draft"&&e?a`<span class="block text-[11px] text-muted tabular-nums truncate">${this.postedThisWeek(e)} of ${e.posts_per_week} posted this week</span>`:d}
        </div>
        ${this.view==="results"?a`<select aria-label="Period" class="${this.wide?"shrink-0":"w-[7.25rem] min-w-0"} h-8 pl-2 pr-7 text-sm rounded-lg border border-line bg-bg text-ink"
          @change=${u=>{this.resultsRange=u.target.value}}>
          ${[["30","Last 30 days","30 days"],["90","Last 90 days","90 days"],["all","All time","All time"]].map(([u,p,g])=>a`<option value=${u} ?selected=${this.resultsRange===u}>${this.wide?p:g}</option>`)}
        </select>`:d}
        ${this.view==="results"&&this.verticals.length>1?a`<select aria-label="Topic" class="${this.wide?"shrink-0 max-w-[10rem]":"w-[5.5rem] min-w-0"} h-8 pl-2 pr-7 text-sm rounded-lg border border-line bg-bg text-ink truncate"
          @change=${u=>{const p=Number(u.target.value);this.setVertical(p>0?p:null),this.view="results"}}>
          <option value="0" ?selected=${this.activeVerticalId===null}>${this.wide?"All topics":"All"}</option>
          ${this.verticals.map(u=>a`<option value=${u.id} ?selected=${this.activeVerticalId===u.id}>${u.name}</option>`)}
        </select>`:d}
        ${t&&!n&&e?a`<button type="button" class=${c} aria-label=${`Settings for ${e.name}`} title="Topic settings" @click=${()=>this.openWizard(e)}>${ht("settings")}</button>`:d}
        ${t&&this.verticals.length?a`<button type="button" class="shrink-0 flex items-center gap-1.5 h-8 ${this.wide?"px-2.5":"w-8 justify-center"} rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          title="Write a new post" aria-label="Write a new post" @click=${()=>this.openCompose()}>${ht("square-pen","w-3.5 h-3.5")}${this.wide?" New post":d}</button>`:d}
        ${this.view==="topics"?a`<button type="button" class="shrink-0 flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          @click=${()=>this.openWizard()}>${ht("plus","w-3.5 h-3.5")} New topic</button>`:d}
      </div></header>`}render(){const t=this.wide?!this.navHidden:this.navOpen,e=this.wide||!this.navOpen;return a`
      <div class="relative h-full min-h-0 bg-bg p-3 lg:pl-6 overflow-hidden">
      <div class="publisher-tool-surface flex h-full min-h-0 w-full max-w-[80rem] ${this.chatOpen?"mr-auto":"mx-auto lg:mx-0"} overflow-hidden rounded-lg border border-card-border shadow-[var(--card-shadow)]">
        ${this.wide&&this.navHidden?this.renderNavRail():d}
        <aside class="${t?"flex":"hidden"} relative flex-col h-full min-h-0 overflow-hidden bg-surface ${this.wide?"shrink-0 border-r border-line/60":"flex-1 min-w-0"}"
          style=${this.wide?`width:${this.navWidth}px`:""}>
          ${this.renderNav()}
          ${this.wide?a`<div class="absolute top-0 bottom-0 -right-1 w-2 z-10 cursor-col-resize hover:bg-accent/30 transition-colors" role="separator" aria-orientation="vertical"
            title="Drag to resize, double-click to reset"
            @pointerdown=${i=>this.startResize(i)}
            @dblclick=${()=>{this.navWidth=Zs;try{localStorage.setItem("cockpit.publisher_nav_width",String(Zs))}catch{}}}></div>`:d}
        </aside>
        <section class="${e?"flex":"hidden"} flex-col flex-1 min-w-0 min-h-0">
          ${this.renderMainHeader()}
          ${this.view==="wizard"?this.wizardEditId!=null?this.renderEditForm():this.renderWizard():this.view==="settings"?this.renderSettingsPage():this.view==="results"?this.renderResults():this.view==="post"?this.renderPostPage():this.view==="topics"?this.renderTopicsPage():this.view==="editor"?this.renderEditor():this.renderQueue()}
        </section>
        ${this.libraryFor!==null?a`
          <notes-media-library .tab=${"all"}
            @close=${()=>{this.libraryFor=null}}
            @insert=${i=>{const s=this.libraryFor;this.libraryFor=null;const n=this.drafts.find(o=>o.id===s);n&&this.setDraftImage(n,i.detail.url)}}></notes-media-library>`:d}
        ${this.renderToast()}
        ${this.renderDialog()}
        ${this.renderDescribeDialog()}
      </div>
      </div>
    `}};D([v({type:Boolean})],E.prototype,"chatOpen",2);D([h()],E.prototype,"verticals",2);D([h()],E.prototype,"drafts",2);D([h()],E.prototype,"webhookConfigured",2);D([h()],E.prototype,"linkedinConfigured",2);D([h()],E.prototype,"loading",2);D([h()],E.prototype,"fromCopy",2);D([h()],E.prototype,"activeVerticalId",2);D([h()],E.prototype,"draftSort",2);D([h()],E.prototype,"stage",2);D([h()],E.prototype,"view",2);D([h()],E.prototype,"postId",2);D([h()],E.prototype,"wide",2);D([h()],E.prototype,"navOpen",2);D([h()],E.prototype,"navWidth",2);D([h()],E.prototype,"navHidden",2);D([h()],E.prototype,"wizardEditId",2);D([h()],E.prototype,"wizardStep",2);D([h()],E.prototype,"wizard",2);D([h()],E.prototype,"wizardLang",2);D([h()],E.prototype,"wizardFormality",2);D([h()],E.prototype,"langOther",2);D([h()],E.prototype,"editPostsPerWeek",2);D([h()],E.prototype,"editImageDna",2);D([h()],E.prototype,"editImageRefs",2);D([h()],E.prototype,"imaging",2);D([h()],E.prototype,"improving",2);D([h()],E.prototype,"imageErrors",2);D([h()],E.prototype,"imagePromptFor",2);D([h()],E.prototype,"describingFor",2);D([h()],E.prototype,"libraryFor",2);D([h()],E.prototype,"saving",2);D([h()],E.prototype,"editingId",2);D([h()],E.prototype,"editBody",2);D([h()],E.prototype,"composing",2);D([h()],E.prototype,"editorId",2);D([h()],E.prototype,"twoCol",2);D([h()],E.prototype,"aiTopicId",2);D([h()],E.prototype,"aiStartedAt",2);D([h()],E.prototype,"aiError",2);D([h()],E.prototype,"generating",2);D([h()],E.prototype,"genStartedAt",2);D([h()],E.prototype,"webhookUrl",2);D([h()],E.prototype,"webhookSecret",2);D([h()],E.prototype,"linkedinToken",2);D([h()],E.prototype,"linkedin",2);D([h()],E.prototype,"liClientId",2);D([h()],E.prototype,"liClientSecret",2);D([h()],E.prototype,"liSaving",2);D([h()],E.prototype,"showLegacy",2);D([h()],E.prototype,"postUrlForId",2);D([h()],E.prototype,"postUrlDraft",2);D([h()],E.prototype,"syncingId",2);D([h()],E.prototype,"copiedId",2);D([h()],E.prototype,"researchOpenId",2);D([h()],E.prototype,"toastMsg",2);D([h()],E.prototype,"ask",2);D([h()],E.prototype,"insights",2);D([h()],E.prototype,"resultsRange",2);D([h()],E.prototype,"postPreviewMode",2);D([h()],E.prototype,"metricsForId",2);D([h()],E.prototype,"metricsDraft",2);E=D([$("publisher-section")],E);var qv=Object.defineProperty,Hv=Object.getOwnPropertyDescriptor,ah=(t,e,i,s)=>{for(var n=s>1?void 0:s?Hv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&qv(e,i,n),n};const rh=["M 100 600 q 0 -500, 500 -500 t 500 500 t -500 500 T 100 600 z","M 100 600 q -50 -400, 500 -500 t 450 550 t -500 500 T 100 600 z","M 100 600 q 0 -400, 500 -500 t 400 500 t -500 500 T 100 600 z","M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z","M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z","M 100 600 q 100 -600, 500 -500 t 400 500 t -500 500 T 100 600 z"],xt=t=>kh(`path("${rh[t-1]}")`),ec=200;let Fn=class extends Bt{constructor(){super(...arguments),this.label="teleporting to the office…"}render(){const t=[0,2,1,3],e=[1,2,3,4,1,2,3,4].map((i,s)=>Ue`<g class="blob b${i}${s>3?" alt":""}"><path d=${rh[t[i-1]]}></path></g>`);return a`<div class="orb" aria-hidden="true"><svg viewBox="0 0 1200 1200">${e}</svg></div><span class="label">${this.label}</span>`}};Fn.styles=qt`
    :host { display: grid; place-items: center; align-content: center; gap: .25rem; font-size: .875rem; letter-spacing: .04em;
      --glow: #101030; --blob-1: #984ddf; --blob-2: #4344ad; --blob-3: #74d9e1; --blob-4: #050515; }
    .orb { position: relative; width: ${ec}px; height: ${ec}px; display: grid; place-items: center; }
    .orb::before { content: ""; position: absolute; width: 70%; height: 70%; border-radius: 50%; background: var(--glow); filter: blur(28px); }
    svg { position: relative; width: 100%; height: 100%; overflow: visible; }
    .blob { animation: rotate 25s infinite alternate ease-in-out; transform-origin: 50% 50%; opacity: .7; }
    .blob path { animation: blob-1 5s infinite alternate cubic-bezier(.45, .2, .55, .8); transform-origin: 50% 50%; transform: scale(.8); }
    .blob.alt { animation-direction: alternate-reverse; opacity: .3; }
    .b1 path { fill: var(--blob-1); filter: blur(5px); }
    .b2 { animation-duration: 18s; animation-direction: alternate-reverse; }
    .b2 path { fill: var(--blob-2); animation-name: blob-2; animation-duration: 7s; filter: blur(4px); transform: scale(.78); }
    .b2.alt { animation-direction: alternate; }
    .b3 { animation-duration: 23s; }
    .b3 path { fill: var(--blob-3); animation-name: blob-3; animation-duration: 6s; filter: blur(2.5px); transform: scale(.76); }
    .b4 { animation-duration: 31s; animation-direction: alternate-reverse; opacity: .9; }
    .b4 path { fill: var(--blob-4); animation-name: blob-4; animation-duration: 10s; filter: blur(48px); transform: scale(.5); }
    .b4.alt { animation-direction: alternate; opacity: .8; }
    .label { margin-top: -.5rem; animation: fade 2.4s ease-in-out infinite; }
    @keyframes blob-1 { 0% { d: ${xt(1)}; } 30% { d: ${xt(2)}; } 70% { d: ${xt(3)}; } 100% { d: ${xt(4)}; } }
    @keyframes blob-2 { 0% { d: ${xt(3)}; } 40% { d: ${xt(5)}; } 80% { d: ${xt(2)}; } 100% { d: ${xt(6)}; } }
    @keyframes blob-3 { 0% { d: ${xt(2)}; } 35% { d: ${xt(4)}; } 75% { d: ${xt(6)}; } 100% { d: ${xt(3)}; } }
    @keyframes blob-4 { 0% { d: ${xt(4)}; } 30% { d: ${xt(6)}; } 70% { d: ${xt(2)}; } 100% { d: ${xt(5)}; } }
    @keyframes rotate { to { transform: rotate(360deg); } }
    @keyframes fade { 50% { opacity: .5; } }
    @media (prefers-reduced-motion: reduce) { .blob, .blob path, .label { animation: none; } }
  `;ah([v()],Fn.prototype,"label",2);Fn=ah([$("office-orb")],Fn);var zv=Object.defineProperty,Wv=Object.getOwnPropertyDescriptor,yr=(t,e,i,s)=>{for(var n=s>1?void 0:s?Wv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&zv(e,i,n),n};let Bn=class extends C{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await tt(()=>import("./newsroom-section-CcapU98g.js").then(t=>t.n),__vite__mapDeps([33,7,8,34,10,31])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?a`<newsroom-section class="flex flex-col flex-1 min-h-0"></newsroom-section>`:a`<div class="flex-1 grid place-items-center text-sm text-muted" role="status">${this.failed?a`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>couldn't open the office. retry</button>`:a`<office-orb></office-orb>`}</div>${d}`}};yr([h()],Bn.prototype,"ready",2);yr([h()],Bn.prototype,"failed",2);Bn=yr([$("newsroom-loader")],Bn);const lh="slmai.cockpit.ideasCache";let Ni=null;function Kv(){if(Ni)return Ni;try{const t=localStorage.getItem(lh);t&&(Ni=JSON.parse(t))}catch{}return Ni}function ch(t){if(Ni!==t){Ni=t;try{localStorage.setItem(lh,JSON.stringify(t))}catch{}}}var Gv=Object.defineProperty,Yv=Object.getOwnPropertyDescriptor,yt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Yv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Gv(e,i,n),n};const ic="slmai.cockpit.ideasCollapsed",qo="slmai.cockpit.ideasSection.title",Ho="Backlog",Vv='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';let mt=class extends C{constructor(){super(...arguments),this.tabbed=!1,this.taskQuery="",this.collapsed=!1,this.showHidden=!1,this.editingTitle=!1,this.titleValue=Ho,this.ideas=[],this.highlightIds=Cn("idea"),this.onFresh=()=>{this.highlightIds=Cn("idea")},this.flash=new Sn(this,"idea"),this.adding=!1,this.newText="",this.editingId=null,this.editText="",this.dragOverId=null,this.dragOverPos=null,this.dragOverCommit=!1,this.draggingId=null,this.movingIds=new Set,this.onIdeasChanged=()=>{this.load()},this.onOpsEvent=t=>{const e=t.detail;!e||e.action!=="refresh"||(this.flash.take(e),e.added?.kind==="idea"&&Vn("idea",e.added.id),this.load())},this.lastEmittedCount=-1,this.onPendingDelete=()=>this.requestUpdate(),this.swiped=new WeakSet,this.onCommitDragOver=t=>{t.dataTransfer?.types.includes("text/x-commit-id")&&(t.preventDefault(),t.dataTransfer.dropEffect="move",this.dragOverCommit=!0)},this.onCommitDragLeave=()=>{this.dragOverCommit=!1},this.onCommitDrop=async t=>{const e=t.dataTransfer?.getData("text/x-commit-id");if(!e)return;t.preventDefault(),this.dragOverCommit=!1;const i=(t.dataTransfer?.getData("text/plain")||"").trim();i&&await or(Number(e),i)}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(ic)==="1",this.titleValue=localStorage.getItem(qo)??Ho,fetch("/api/settings").then(t=>t.json()).then(t=>{const e=t["ui.section.ideas.title"];e&&(this.titleValue=e,localStorage.setItem(qo,e))}).catch(()=>{}),this.ideas=Kv()??[],this.load(),document.addEventListener("mana-ideas-changed",this.onIdeasChanged),document.addEventListener("ops-event",this.onOpsEvent),window.addEventListener(vi,this.onPendingDelete),document.addEventListener(ds,this.onFresh),this.onFresh()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(vi,this.onPendingDelete),document.removeEventListener(ds,this.onFresh),document.removeEventListener("mana-ideas-changed",this.onIdeasChanged),document.removeEventListener("ops-event",this.onOpsEvent)}clearHighlight(t){Ed("idea",t)}attachSwipes(){const t=e=>{const i=Number(e.dataset.rowKey?.replace("idea:",""));return this.ideas.find(s=>s.id===i)??null};for(const e of this.querySelectorAll("li.idea-li"))this.swiped.has(e)||(this.swiped.add(e),sr(e,{onRight:()=>{const i=t(e);i&&this.moveToWeek(i)},onLeft:()=>{const i=t(e);i&&ya(i)}}))}updated(){this.attachSwipes(),ch(this.ideas);const t=this.ideas.filter(i=>!i.hidden).length;if(t!==this.lastEmittedCount&&(this.lastEmittedCount=t,document.dispatchEvent(new CustomEvent("mana-ideas-count",{detail:{count:t}}))),this.editingId==null)return;const e=this.querySelector("textarea.idea-edit");e&&this.autoGrow(e)}autoGrow(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}async load(){try{const e=await(await fetch("/api/ideas")).json();this.ideas=e.ideas}catch{}}startEditTitle(t){t.stopPropagation(),this.editingTitle=!0}commitTitleEdit(t){const e=t.trim()||Ho;this.editingTitle=!1,this.titleValue=e,localStorage.setItem(qo,e),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.ideas.title":e})})}onTitleKey(t){t.key==="Enter"?(t.preventDefault(),this.commitTitleEdit(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editingTitle=!1)}toggleCollapsed(){this.collapsed=!this.collapsed,localStorage.setItem(ic,this.collapsed?"1":"0")}async toggleHidden(t,e){this.ideas=this.ideas.map(i=>i.id===t?{...i,hidden:e}:i);try{await We(`/api/ideas/${t}`,{hidden:e})}catch{this.ideas=this.ideas.map(i=>i.id===t?{...i,hidden:!e}:i)}}async finish(t){if(!this.movingIds.has(t.id)){this.movingIds.add(t.id);try{await qm(t.id,t.text)}finally{this.movingIds.delete(t.id)}}}async moveToWeek(t){if(!this.movingIds.has(t.id)){this.movingIds.add(t.id);try{await Qn(t.id,t.text)}finally{this.movingIds.delete(t.id)}}}beginAdd(t){t.stopPropagation(),this.cancelEdit(),this.adding=!0,this.newText=""}async commitAdd(t=!1){if(!this.adding)return;const e=this.newText.trim();if(this.newText="",!e){this.adding=!1;return}t||(this.adding=!1);try{const i=await Yt("/api/ideas",{text:e});this.ideas=[...this.ideas,{id:i.id,text:e,hidden:!1}]}catch{}}onAddKey(t){t.key==="Enter"?(t.preventDefault(),this.commitAdd(!0)):t.key==="Escape"&&(t.preventDefault(),this.adding=!1,this.newText="")}startEdit(t){if(ue()){yi({kind:"idea",id:t.id,text:t.text,hidden:t.hidden});return}this.adding=!1,this.editingId=t.id,this.editText=t.text}cancelEdit(){this.editingId=null,this.editText=""}async commitEdit(){const t=this.editingId;if(t===null)return;const e=this.editText.trim();this.cancelEdit(),e&&await this.saveText(t,e)}async saveText(t,e){const i=this.ideas;this.ideas=this.ideas.map(s=>s.id===t?{...s,text:e}:s);try{await We(`/api/ideas/${t}`,{text:e})}catch{this.ideas=i}}onEditKey(t){t.key==="Enter"?(t.preventDefault(),this.commitEdit()):t.key==="Escape"&&(t.preventDefault(),this.cancelEdit())}onRowTap(t,e){!ue()||t.target.closest("button, a")||(this.clearHighlight(e.id),this.startEdit(e))}onContextMenu(t,e){ue()||qd(t,e.text,i=>void this.saveText(e.id,i))||t.target.closest("a")||(t.preventDefault(),this.clearHighlight(e.id),Md({anchor:t.currentTarget,point:{x:t.clientX,y:t.clientY},label:e.text,onQuote:()=>ar(e.text,"the parked list",`idea:${e.id}`),onFix:()=>Ad(e.id,e.text)}))}onDragStart(t,e){if(this.draggingId=e,t.dataTransfer){t.dataTransfer.setData("text/x-idea-id",String(e));const i=this.ideas.find(s=>s.id===e);i&&t.dataTransfer.setData("text/plain",i.text),t.dataTransfer.effectAllowed="move"}}onDragEnd(){this.draggingId=null,this.dragOverId=null,this.dragOverPos=null}onDragOver(t,e){if(!t.dataTransfer?.types.includes("text/x-idea-id"))return;t.preventDefault(),t.dataTransfer.dropEffect="move";const i=t.currentTarget.getBoundingClientRect();this.dragOverId=e,this.dragOverPos=t.clientY<i.top+i.height/2?"before":"after"}onDragLeave(){this.dragOverId=null,this.dragOverPos=null}async onDrop(t,e){const i=t.dataTransfer?.getData("text/x-idea-id"),s=i?Number(i):NaN,n=this.dragOverPos;if(this.dragOverId=null,this.dragOverPos=null,this.draggingId=null,!Number.isFinite(s)||s===e)return;t.preventDefault();const o=this.ideas.slice(),r=o.findIndex(g=>g.id===s),l=o.findIndex(g=>g.id===e);if(r<0||l<0)return;const[c]=o.splice(r,1);if(!c)return;const u=l-(r<l?1:0)+(n==="after"?1:0);o.splice(u,0,c),this.ideas=o;const p=o.find(g=>g.id===e);p&&c.hidden!==p.hidden&&this.toggleHidden(s,p.hidden);try{await Yt(`/api/ideas/${s}/reorder`,{index:u})}catch{this.load()}}onListDragOver(t){t.dataTransfer?.types.includes("text/x-idea-id")&&(t.preventDefault(),t.dataTransfer.dropEffect="move")}onListDrop(t,e){if(t.defaultPrevented)return;const i=t.dataTransfer?.getData("text/x-idea-id"),s=i?Number(i):NaN;if(this.onDragEnd(),!Number.isFinite(s))return;t.preventDefault();const n=this.ideas.find(o=>o.id===s);n&&n.hidden!==e&&this.toggleHidden(s,e)}renderHiddenToggle(t){return t.length===0?d:cr({open:this.showHidden,label:`${t.length} hidden`,controls:"hidden-ideas",onToggle:()=>{this.showHidden=!this.showHidden}})}renderIdeas(t,e){const i=e==="hidden-ideas";return a`
      <ul id=${e} class="flex flex-col" style="min-height:8px;"
        @dragover=${this.onListDragOver}
        @drop=${s=>this.onListDrop(s,i)}>
        ${t.map(s=>this.editingId===s.id?a`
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
                    @paste=${Pn}
                    @blur=${()=>void this.commitEdit()}
                  ></textarea>
                </li>
              `:a`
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
                    @click=${n=>{n.stopPropagation(),this.clearHighlight(s.id),Ud(n.currentTarget)||this.startEdit(s)}}
                  >${Bd(s.text)}</span>
                  ${""}
                  ${s.hidden?a`<button
                    type="button"
                    class="shrink-0 text-muted opacity-0 group-hover/idea:opacity-100 focus:opacity-100 hover:text-ink transition-opacity"
                    style="width:14px;height:14px;display:inline-flex;"
                    title="Show in the list again"
                    aria-label=${`Show item: ${s.text}`}
                    @click=${n=>{n.stopPropagation(),this.toggleHidden(s.id,!1)}}
                  >${X(ci(di.eye))}</button>`:d}
                  <button
                    type="button"
                    class="shrink-0 text-muted opacity-0 group-hover/idea:opacity-100 hover:text-red-400 transition-opacity"
                    style="width:14px;height:14px;display:inline-flex;"
                    title=${s.hidden?"Delete for good":"Hide (Undo for a few seconds)"}
                    aria-label=${s.hidden?"Delete for good":"Hide"}
                    @click=${n=>{n.stopPropagation(),ya(s)}}
                  >
                    ${X(Vv)}
                  </button>
                  </div>
                </li>
              `)}
      </ul>
    `}render(){const t=hr(this.taskQuery),e=this.ideas.filter(o=>!ir(`idea:${o.id}`)&&(!t||t(o.text))),i=e.filter(o=>o.hidden),s=e.filter(o=>!o.hidden),n=this.tabbed||!this.collapsed;return a`
      <section
        class="group/section-header flex flex-col gap-1"
        style=${this.dragOverCommit?"box-shadow: inset 0 0 0 1.5px var(--accent); border-radius:12px;":""}
        @dragover=${this.onCommitDragOver}
        @dragleave=${this.onCommitDragLeave}
        @drop=${this.onCommitDrop}
      >
        ${this.tabbed?d:a`<header
              class="flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleCollapsed}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${X(this.collapsed?Ps:Ds)}</span
              >
              ${this.editingTitle?a`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${o=>o.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${o=>this.commitTitleEdit(o.target.value)}
                  />`:a`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
              ${this.ideas.length>0?a`<span
                    class="text-[11px] text-muted px-2 py-0.5 rounded-full leading-none"
                    style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
                    >${this.ideas.length}</span
                  >`:d}
              <span class="flex-1"></span>
            </header>`}

        ${n?a`
              ${this.renderIdeas(s,"active-ideas")}
              ${t?d:this.adding?a`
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
                        @paste=${Pn}
                        @blur=${()=>void this.commitAdd()}
                      />
                    </div>
                  `:a`
                    <div
                      class="flex items-center gap-2 py-1 pl-4 pr-2 -mx-2 rounded hover:bg-hover cursor-text"
                      @click=${()=>{this.cancelEdit(),this.adding=!0,this.newText=""}}
                    >
                      <span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                      <span class="shrink-0 inline-flex rounded-full opacity-30" style="width:16px;height:16px;border-width:1.5px;border-style:dashed;border-color:currentColor;"></span>
                      <span class="text-sm text-muted opacity-50">New idea...</span>
                    </div>
                  `}
              ${t?a`
                    <p class=${e.length?"sr-only":"px-4 py-2 text-sm text-muted"} role="status">${e.length?`${e.length} matching item${e.length===1?"":"s"}`:"No matching items"}</p>
                    ${i.length>0?a`<div class="mt-3 px-4 text-xs text-muted">Hidden</div>`:d}
                  `:this.renderHiddenToggle(i)}
              ${(t?i.length>0:this.showHidden)?this.renderIdeas(i,"hidden-ideas"):d}
            `:d}
      </section>
    `}};yt([v({type:Boolean})],mt.prototype,"tabbed",2);yt([v({attribute:!1})],mt.prototype,"taskQuery",2);yt([h()],mt.prototype,"collapsed",2);yt([h()],mt.prototype,"showHidden",2);yt([h()],mt.prototype,"editingTitle",2);yt([h()],mt.prototype,"titleValue",2);yt([h()],mt.prototype,"ideas",2);yt([h()],mt.prototype,"highlightIds",2);yt([h()],mt.prototype,"adding",2);yt([h()],mt.prototype,"newText",2);yt([h()],mt.prototype,"editingId",2);yt([h()],mt.prototype,"editText",2);yt([h()],mt.prototype,"dragOverId",2);yt([h()],mt.prototype,"dragOverPos",2);yt([h()],mt.prototype,"dragOverCommit",2);yt([h()],mt.prototype,"draggingId",2);mt=yt([$("ideas-section")],mt);const Qv=3e3;let sc=null;function nc(){const t=sc;return sc=null,t&&Date.now()-t.at<Qv?t:null}let oc=null,zo=null,Wo=null,Ko=null;function Xv(){oc?.close(),oc=null,zo&&clearTimeout(zo),zo=null,Ko&&clearTimeout(Ko),Ko=null,Wo&&clearTimeout(Wo),Wo=null}let ac=Promise.resolve();function rc(t){if(t.defaultPrevented||t.altKey||!(t.metaKey||t.ctrlKey))return;const e=t.key.toLowerCase(),i=e==="y"||e==="z"&&t.shiftKey?"redo":e==="z"?"undo":null;i&&(t.composedPath().some(s=>s instanceof HTMLElement&&(s.matches("input, textarea")||s.isContentEditable))||document.querySelector('[role="dialog"], [role="menu"]')||(t.preventDefault(),ac=ac.then(async()=>{try{const{changed:s}=await Yt(`/api/planner/${i}`);if(!s){Pt(`Nothing to ${i}`,"user");return}const n=m.getState();await Promise.all([n.loadGoals(),n.loadCommitments()]),document.dispatchEvent(new CustomEvent("mana-ideas-changed")),document.dispatchEvent(new CustomEvent("ops-event",{detail:{action:"refresh",week:n.currentWeek??void 0}})),Pt(i==="undo"?"Undone":"Redone","user")}catch(s){Pt(s instanceof Error?s.message:`Couldn't ${i}`,"error")}})))}var Jv=Object.defineProperty,Zv=Object.getOwnPropertyDescriptor,lt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Zv(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Jv(e,i,n),n};const lc="mana.week.groupByGoal",ze=["week","ideas","goals"];function cc(t){try{const e=JSON.parse(t||"[]");if(!Array.isArray(e))return[...ze];const i=[...new Set(e.filter(s=>ze.includes(s)))];return[...i,...ze.filter(s=>!i.includes(s))]}catch{return[...ze]}}const tn="slmai.cockpit.plannerTab",ty=6e3,Te={week:{ls:"slmai.cockpit.weekSection.title",setting:"ui.section.week.title",def:"Shipping this week"},ideas:{ls:"slmai.cockpit.ideasSection.title",setting:"ui.section.ideas.title",def:"Backlog"},goals:{ls:"slmai.cockpit.goalsSection.title",setting:"ui.section.goals.title",def:"Goals"}};let st=class extends C{constructor(){super(...arguments),this.showMeetings=!1,this.order=[...ze],this.reorderKey=null,this.reorderOver=null,this.reorderAfter=!1,this.orderError="",this.orderSetting="",this.savingOrder=!1,this.orderRevision=0,this.ignoreTabClick=!1,this.tabPress=null,this.active="week",this.grouped=!1,this.taskSearchOpen=!1,this.taskQuery="",this.titles={week:Te.week.def,ideas:Te.ideas.def,goals:Te.goals.def},this.ideasCount=0,this.goalsCount=0,this.weekCount=0,this.editing=null,this.dragKind=null,this.dragOverTab=null,this.note="",this.noteKind="user",this.noteTimer=null,this.onPlannerNote=t=>{const e=t.detail;e?.text&&this.showNote(e.text,e.kind)},this.onAgentFollow=()=>{const t=nc();t&&this.follow(t)},this.refreshOrder=async()=>{if(!(!this.orderSetting||this.savingOrder||this.tabPress||this.editing||document.visibilityState==="hidden"))try{const t=this.orderRevision,e=await Gt.settings.list();if(this.savingOrder||this.tabPress||t!==this.orderRevision)return;this.order=cc(e[this.orderSetting]),localStorage.setItem(this.orderSetting,JSON.stringify(this.order))}catch{}},this.onTabPointerMove=t=>{const e=this.tabPress;if(!(!e||e.pointerId!==t.pointerId)){if(!this.reorderKey){const i=Math.abs(t.clientX-e.x),s=Math.abs(t.clientY-e.y);if(s>6&&s>i){this.cancelTabReorder();return}if(i<=6)return;this.reorderKey=e.key}t.preventDefault(),this.reorderOver=null;for(const i of this.querySelectorAll("[data-planner-tab]")){const s=i.getBoundingClientRect();if(!(t.clientX<s.left||t.clientX>s.right||t.clientY<s.top-16||t.clientY>s.bottom+16)){this.reorderOver=i.dataset.plannerTab,this.reorderAfter=t.clientX>s.left+s.width/2;break}}}},this.onTabPointerUp=t=>{if(this.tabPress?.pointerId!==t.pointerId)return;const e=this.reorderKey,i=this.reorderOver,s=this.reorderAfter;e&&(this.ignoreTabClick=!0,setTimeout(()=>{this.ignoreTabClick=!1},0)),this.cancelTabReorder(),e&&i&&this.moveTab(e,i,s)},this.cancelTabReorder=()=>{this.tabPress=null,this.reorderKey=this.reorderOver=null,window.removeEventListener("pointermove",this.onTabPointerMove),window.removeEventListener("pointerup",this.onTabPointerUp),window.removeEventListener("pointercancel",this.cancelTabReorder)},this.cancelReorderKey=t=>{t.key==="Escape"&&this.cancelTabReorder()},this.onIdeasChanged=()=>{this.loadIdeasCount(),this.loadCounts()},this.onCountsStale=()=>void this.loadCounts(),this.onOpsEvent=t=>{t.detail?.action==="refresh"&&(this.loadIdeasCount(),this.loadCounts())},this.onIdeasCount=t=>{const e=t.detail?.count;typeof e=="number"&&(this.ideasCount=e)},this.onDocDragStart=t=>{const e=t.dataTransfer?.types;e&&(e.includes("text/x-idea-id")?this.dragKind="idea":e.includes("text/x-commit-id")?this.dragKind="commit":this.dragKind=null)},this.onDocDragEnd=()=>{this.dragKind=null,this.dragOverTab=null}}connectedCallback(){super.connectedCallback(),this.grouped=localStorage.getItem(lc)==="1";const t=localStorage.getItem(tn);t&&ze.includes(t)&&(this.active=t);const e={...this.titles};for(const s of ze){const n=localStorage.getItem(Te[s].ls);n&&(e[s]=n)}this.titles=e,fetch("/api/settings").then(s=>s.json()).then(s=>{const n={...this.titles};for(const o of ze){const r=s[Te[o].setting];r&&(n[o]=r,localStorage.setItem(Te[o].ls,r))}this.titles=n}).catch(()=>{}),this.loadOrder(),window.addEventListener("focus",this.refreshOrder),document.addEventListener("visibilitychange",this.refreshOrder),document.addEventListener("keydown",this.cancelReorderKey),this.loadIdeasCount(),this.loadCounts(),this.unsubCounts=m.subscribe((s,n)=>{s.goals!==n.goals&&(this.goalsCount=s.goals.filter(o=>o.status==="active").length),s.commitments!==n.commitments&&(this.weekCount=s.commitments.filter(o=>!o.done&&!o.hidden).length)}),window.addEventListener("focus",this.onCountsStale),document.addEventListener("mana-ideas-changed",this.onIdeasChanged),document.addEventListener("mana-ideas-count",this.onIdeasCount),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener("dragstart",this.onDocDragStart),document.addEventListener("dragend",this.onDocDragEnd),document.addEventListener("mana-agent-follow",this.onAgentFollow);const i=nc();i&&this.follow(i),document.addEventListener("mana-planner-note",this.onPlannerNote),document.addEventListener("keydown",rc)}disconnectedCallback(){super.disconnectedCallback(),this.cancelTabReorder(),window.removeEventListener("focus",this.refreshOrder),document.removeEventListener("visibilitychange",this.refreshOrder),document.removeEventListener("keydown",this.cancelReorderKey),this.unsubCounts?.(),window.removeEventListener("focus",this.onCountsStale),document.removeEventListener("mana-ideas-changed",this.onIdeasChanged),document.removeEventListener("mana-ideas-count",this.onIdeasCount),document.removeEventListener("ops-event",this.onOpsEvent),document.removeEventListener("dragstart",this.onDocDragStart),document.removeEventListener("dragend",this.onDocDragEnd),document.removeEventListener("mana-agent-follow",this.onAgentFollow),document.removeEventListener("mana-planner-note",this.onPlannerNote),document.removeEventListener("keydown",rc),this.noteTimer&&clearTimeout(this.noteTimer)}showNote(t,e){this.note=t,this.noteKind=e,this.noteTimer&&clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>{this.note=""},ty)}async follow(t){const e=document.activeElement,i=!!e&&this.contains(e)&&/^(INPUT|TEXTAREA)$/.test(e.tagName);if(!t.stay&&!i&&!this.editing&&this.active!==t.view){this.active=t.view;try{localStorage.setItem(tn,t.view)}catch{}}this.showNote(t.note,"agent");const s=m.getState();!i&&t.view==="week"&&t.week&&t.week!==s.currentWeek&&await s.setWeek(t.week).catch(()=>{}),await this.updateComplete;const n={action:"refresh",week:m.getState().currentWeek??t.week,changed:t.changed,added:t.added,removed:t.removed};document.dispatchEvent(new CustomEvent("ops-event",{detail:n,bubbles:!0,composed:!0}))}async loadOrder(){try{const t=await fetch("/api/me");if(!t.ok)return;const e=await t.json();this.orderSetting=`user:${e.login}:planner.tab_order`,this.order=cc(localStorage.getItem(this.orderSetting)),await this.refreshOrder()}catch{}}async moveTab(t,e,i){if(!this.orderSetting||this.savingOrder||t===e)return;const s=[...this.order],n=this.order.filter(o=>o!==t);if(n.splice(n.indexOf(e)+(i?1:0),0,t),!n.every((o,r)=>o===s[r])){this.orderRevision+=1,this.order=n,this.orderError="",this.savingOrder=!0;try{await m.getState().setSetting(this.orderSetting,JSON.stringify(n));try{localStorage.setItem(this.orderSetting,JSON.stringify(n))}catch{}}catch{this.order=s,this.orderError="Tab order could not be saved. Try again."}finally{this.savingOrder=!1}}}onTabPointerDown(t,e){this.editing||this.savingOrder||!this.orderSetting||t.pointerType==="mouse"&&t.button!==0||(this.tabPress={key:e,x:t.clientX,y:t.clientY,pointerId:t.pointerId},window.addEventListener("pointermove",this.onTabPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onTabPointerUp),window.addEventListener("pointercancel",this.cancelTabReorder))}onTabOrderKey(t,e){if(!t.altKey||!["ArrowLeft","ArrowRight"].includes(t.key))return;t.preventDefault();const i=this.order.indexOf(e),s=this.order[i+(t.key==="ArrowLeft"?-1:1)];s&&this.moveTab(e,s,t.key==="ArrowRight")}async loadCounts(){try{const[t,e]=await Promise.all([fetch("/api/goals").then(i=>i.json()),fetch("/api/week").then(i=>i.json())]);this.goalsCount=t.goals?.filter(i=>i.status==="active").length??0,this.weekCount=e.commitments?.filter(i=>!i.done&&!i.hidden).length??0}catch{}}async loadIdeasCount(){try{const e=await(await fetch("/api/ideas")).json();this.ideasCount=e.ideas?.filter(i=>!i.hidden).length??0,e.ideas&&ch(e.ideas)}catch{}}select(t){if(!(this.editing||this.ignoreTabClick)){this.active=t;try{localStorage.setItem(tn,t)}catch{}this.loadCounts()}}isDropTarget(t){return this.dragKind==="idea"?t==="week":this.dragKind==="commit"?t==="ideas":!1}onTabDragOver(t,e){this.isDropTarget(e)&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="move"),this.dragOverTab=e)}onTabDragLeave(t){this.dragOverTab===t&&(this.dragOverTab=null)}async onTabDrop(t,e){if(!this.isDropTarget(e))return;t.preventDefault();const i=this.dragKind;this.dragKind=null,this.dragOverTab=null;const s=(t.dataTransfer?.getData("text/plain")||"").trim();if(s){if(i==="commit"){const n=Number(t.dataTransfer?.getData("text/x-commit-id"));n&&await or(n,s)}else if(i==="idea"){const n=Number(t.dataTransfer?.getData("text/x-idea-id"));if(!n||!await Qn(n,s))return;this.active="week";try{localStorage.setItem(tn,"week")}catch{}}}}startRename(t,e){t.stopPropagation(),!(this.ignoreTabClick||this.reorderKey)&&(this.active=e,this.editing=e)}commitRename(t,e){const i=e.trim()||Te[t].def;this.editing=null,this.titles={...this.titles,[t]:i},localStorage.setItem(Te[t].ls,i),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[Te[t].setting]:i})})}onRenameKey(t,e){t.key==="Enter"?(t.preventDefault(),this.commitRename(e,t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.editing=null)}renderTab(t){if(this.editing===t)return a`<input
        class="planner-tab-rename text-[14px] font-normal text-ink leading-none bg-transparent border-b border-ink outline-none px-0.5 py-1.5"
        style="min-width:4ch;width:${this.titles[t].length+1}ch;letter-spacing:-0.01em;"
        .value=${this.titles[t]}
        autofocus
        @click=${n=>n.stopPropagation()}
        @keydown=${n=>this.onRenameKey(n,t)}
        @blur=${n=>this.commitRename(t,n.target.value)}
      />`;const e=this.active===t,i=this.isDropTarget(t),s=this.dragOverTab===t;return a`<button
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
      ${this.reorderOver===t&&this.reorderKey!==t?a`<span aria-hidden="true" style="position:absolute;top:2px;bottom:2px;width:2px;border-radius:2px;background:var(--accent);${this.reorderAfter?"right:0;":"left:0;"}"></span>`:d}
      <span class="tab-label" data-label=${this.titles[t]}>${this.titles[t]}</span>
      ${this.countFor(t)>0?a`<span
            class="tab-count text-[11px] font-normal text-muted px-1.5 py-0.5 rounded-full leading-none"
            style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
            >${this.countFor(t)}</span
          >`:d}
    </button>`}countFor(t){return t==="ideas"?this.ideasCount:t==="goals"?this.goalsCount:this.weekCount}toggleTaskSearch(){this.taskSearchOpen=!this.taskSearchOpen,this.taskSearchOpen||(this.taskQuery="");const t=this.taskSearchOpen?"input.week-search-input":"button.week-search-toggle";this.updateComplete.then(()=>this.querySelector(t)?.focus({preventScroll:!0}))}onTaskSearchKey(t){!this.taskSearchOpen||t.key!=="Escape"||t.isComposing||(t.preventDefault(),t.stopPropagation(),this.toggleTaskSearch())}render(){const t=this.active!=="goals",e=this.active==="ideas"?`Search ${this.titles.ideas}`:"Search tasks",i=this.showMeetings?`${e} and meetings`:e;return a`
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
            ${Fi(this.order,s=>s,s=>this.renderTab(s))}
          </div>
          <div class="flex-1 min-w-0 flex">
            ${this.note?a`<span
                  class="ml-auto pl-3 min-w-0 inline-flex items-center gap-1.5 text-xs text-muted"
                  role=${this.noteKind==="error"?"alert":"status"}
                  title=${this.noteKind==="agent"?"Changed by an agent":d}
                  ><span class="shrink-0 w-1.5 h-1.5 rounded-full" style="background:var(${this.noteKind==="error"?"--nsc-red":"--nsc-green"});"></span
                  ><span class="truncate">${this.note}</span></span
                >`:d}
          </div>
          ${this.active==="week"?a`
            <button type="button" class="week-group-toggle" aria-label="Group by goal"
              title=${this.grouped?"Show flat list":"Group by goal"} aria-pressed=${String(this.grouped)}
              @click=${()=>{this.grouped=!this.grouped;try{localStorage.setItem(lc,this.grouped?"1":"0")}catch{}}}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
                <path d="M3 5h18M8 9h13M3 15h18M8 19h13"/>
              </svg>
            </button>`:d}
          ${t?a`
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
          ${t?a`<div class="week-bar"><week-nav class="shrink-0" jump></week-nav></div>`:d}
          ${this.active==="goals"?a`<button
                type="button"
                class="goals-add shrink-0 inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm text-accent hover:bg-hover"
                @click=${()=>this.querySelector("goals-section")?.openCreate()}
              ><span class="inline-flex w-3.5 h-3.5" aria-hidden="true">${X(ba)}</span>New goal</button>`:d}
        </div>
        ${this.orderError?a`<div role="alert" class="px-4 pt-3 text-sm text-red-500">${this.orderError}</div>`:d}
        <div class="planner-panel-body flex-1 px-4 py-3">
          ${this.active==="week"?a`<week-section tabbed .grouped=${this.grouped} .showMeetings=${this.showMeetings} .taskQuery=${this.taskQuery}></week-section>`:d}
          ${this.active==="ideas"?a`<ideas-section tabbed .taskQuery=${this.taskQuery}></ideas-section>`:d}
          ${this.active==="goals"?a`<goals-section tabbed></goals-section>`:d}
        </div>
        </div>
        ${this.active==="week"||this.active==="goals"?a`<button
              type="button"
              class="goals-fab goals-fab--${this.active}"
              aria-label=${this.active==="week"?"Add a task":"Add key result"}
              @click=${()=>yi({kind:this.active==="week"?"new-commit":"new-kr"})}
            ><span aria-hidden="true">${X(ba)}</span>${this.active==="week"?a`<span class="goals-fab-label" aria-hidden="true">Add a task</span>`:d}</button>`:d}
      </div>
    `}};lt([v({type:Boolean})],st.prototype,"showMeetings",2);lt([h()],st.prototype,"order",2);lt([h()],st.prototype,"reorderKey",2);lt([h()],st.prototype,"reorderOver",2);lt([h()],st.prototype,"reorderAfter",2);lt([h()],st.prototype,"orderError",2);lt([h()],st.prototype,"active",2);lt([h()],st.prototype,"grouped",2);lt([h()],st.prototype,"taskSearchOpen",2);lt([h()],st.prototype,"taskQuery",2);lt([h()],st.prototype,"titles",2);lt([h()],st.prototype,"ideasCount",2);lt([h()],st.prototype,"goalsCount",2);lt([h()],st.prototype,"weekCount",2);lt([h()],st.prototype,"editing",2);lt([h()],st.prototype,"dragKind",2);lt([h()],st.prototype,"dragOverTab",2);lt([h()],st.prototype,"note",2);lt([h()],st.prototype,"noteKind",2);st=lt([$("planner-tabs")],st);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const dh="important",ey=" !"+dh,iy=Un(class extends qn{constructor(t){if(super(t),t.type!==La.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const s=t[i];return s==null?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(t,[e]){const{style:i}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const s of this.ft)e[s]==null&&(this.ft.delete(s),s.includes("-")?i.removeProperty(s):i[s]=null);for(const s in e){const n=e[s];if(n!=null){this.ft.add(s);const o=typeof n=="string"&&n.endsWith(ey);s.includes("-")||o?i.setProperty(s,o?n.slice(0,-11):n,o?dh:""):i[s]=n}}return Ra}}),ie=100,sy=76,ny=600,K=12,Rt=8,xr=(t,e,i)=>({left:t.x,top:t.y,right:t.x+e,bottom:t.y+i});function wr(t,e,i=0){return t.left<e.right+i&&t.right>e.left-i&&t.top<e.bottom+i&&t.bottom>e.top-i}const oy=2*ie,ay=t=>t.bottom-t.top<=oy,se=(t,e,i)=>Math.max(e,Math.min(i,t));function Li(t){return t.width<ny?sy:ie}const Xe=t=>t.height-(t.insetBottom??0);function dc(t,e,i=ie){const s=t.width-K-i;let n=Xe(t)-K-i;for(let o=0;o<8;o++){const r=e.find(l=>wr(xr({x:s,y:n},i,i),l,Rt));if(!r)break;n=r.top-Rt-i}return{x:s,y:se(n,K,Xe(t)-K-i)}}function Ia(t,e,i=ie){return hh(t,e,{width:i,height:i})}function hh(t,e,i){return{x:se(t.x,K,e.width-K-i.width),y:se(t.y,K,Xe(e)-K-i.height)}}const uh=(t,e)=>({w:Math.max(0,t.width-2*K-e),h:Math.max(0,Xe(t)-2*K-e)});function ry(t,e,i=ie){const{w:s,h:n}=uh(e,i);return{xr:s?se((t.x-K)/s,0,1):1,yr:n?se((t.y-K)/n,0,1):1}}function ly(t,e,i=ie){const{w:s,h:n}=uh(e,i);return{x:Math.round(K+se(t.xr,0,1)*s),y:Math.round(K+se(t.yr,0,1)*n)}}const cy=32;function dy(t,e){return Math.hypot(t.x-e.x,t.y-e.y)<=cy}function hc(t,e,i,s=ie){let{x:n,y:o}=Ia(t,e,s);for(let r=0;r<8;r++){const l=i.find(u=>wr(xr({x:n,y:o},s,s),u,Rt));if(!l)break;const c=l.top-Rt-s;o=c>=K?c:l.bottom+Rt}return Ia({x:n,y:o},e,s)}function uc(t,e,i=ie){const s=(t.top+t.bottom)/2-i/2;if(e.width-t.right>=i+2*Rt)return{x:t.right+Rt,y:se(s,K,Xe(e)-K-i),side:"right"};const n=se(t.right-i-Rt,K,e.width-K-i);return t.bottom+Rt+i<=Xe(e)-K?{x:n,y:t.bottom+Rt,side:"below"}:{x:n,y:Math.max(K,t.top-Rt-i),side:"above"}}function Go(t){return Math.min(340,t.width-2*K)}function hy(t,e,i,s,n=ie){const o=t.x+n/2<e.width/2,r=se(o?t.x:t.x+n-i.width,K,e.width-K-i.width),l=t.y-Rt-i.height,c=t.y+n+Rt,u=l>=K,p=c+i.height<=Xe(e)-K,g=[u?l:null,p?c:null].filter(y=>y!==null),b=g.find(y=>!s||!wr(xr({x:r,y},i.width,i.height),s,4))??g[0]??se(l,K,Xe(e)-K-i.height);return{x:r,y:b}}function pc(t){return`${t.kind==="commitment"?"commit":t.kind}:${t.id}`}const uy=`
.mc-avatar {
  position: fixed; z-index: 60; width: var(--mc-size, ${ie}px); height: var(--mc-size, ${ie}px); padding: 0; border: 0; border-radius: 12px;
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
`;function py(t=document){if(t.getElementById("mana-companion-styles"))return;const e=t.createElement("style");e.id="mana-companion-styles",e.textContent=uy,t.head.appendChild(e)}const my=["hop","nod","tilt","squint","ruffle","happy","surprised","sleepy","proud","confused","sad","fly","come"],fy=["happy","calm","surprised","sleepy","proud","confused","sad"],Ee="Can't reach Mana right now.";function gy(t){let e="message";const i=[];for(const n of t.split(`
`))!n||n.startsWith(":")||(n.startsWith("event:")?e=n.slice(6).trim():n.startsWith("data:")&&i.push(n.slice(5).trimStart()));if(!i.length)return null;let s;try{s=JSON.parse(i.join(`
`))}catch{return null}switch(e){case"text":return{type:"text",text:String(s.text??"")};case"action":return{type:"action",action:s};case"draft":return typeof s.id=="string"&&Array.isArray(s.lines)?{type:"draft",draft:s}:null;case"notes":return typeof s.query=="string"&&Array.isArray(s.hits)&&s.hits.length?{type:"notes",found:s}:null;case"confirm":return typeof s.id=="string"&&typeof s.noteFile=="string"&&(s.kind==="publish"||s.kind==="unpublish")?{type:"confirm",confirm:s}:null;case"point":return s.ref?{type:"point",ref:s.ref,title:String(s.title??"")}:null;case"mood":return fy.includes(s.mood)?{type:"mood",mood:s.mood}:null;case"move":return my.includes(s.move)?{type:"move",move:s.move}:null;case"notice":return{type:"notice",text:String(s.text??"")};case"error":return{type:"error",error:String(s.error??Ee)};case"done":return{type:"done",firstTokenMs:typeof s.firstTokenMs=="number"?s.firstTokenMs:null,ms:Number(s.ms)||0};default:return null}}async function*by(t,e){let i;try{i=await fetch("/api/companion/turn",{method:"POST",headers:{"content-type":"application/json",accept:"text/event-stream"},body:JSON.stringify(t),signal:e})}catch{e?.aborted||(yield{type:"error",error:Ee});return}if(!i.ok||!i.body){yield{type:"error",error:Ee};return}const s=i.body.getReader(),n=new TextDecoder;let o="";try{for(;;){const{done:r,value:l}=await s.read();if(r)break;o+=n.decode(l,{stream:!0});for(let c;(c=o.indexOf(`

`))!==-1;){const u=gy(o.slice(0,c));o=o.slice(c+2),u&&(yield u)}}}catch{e?.aborted||(yield{type:"error",error:Ee})}finally{try{s.releaseLock()}catch{}}}async function Ce(t,e){try{const i=await fetch(t,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)});return i.ok?await i.json():null}catch{return null}}function vy(t,e,i){const s=document.createElement("div");s.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",s.style.fontFamily=getComputedStyle(e).fontFamily,s.style.width=`${Math.min(200,window.innerWidth-16)}px`,s.setAttribute("role","menu"),s.setAttribute("aria-label","Owl options"),document.body.appendChild(s);const n=()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",r,!0),window.removeEventListener("resize",n),ut(d,s),s.remove()},o=c=>{c.composedPath().includes(s)||n()},r=c=>{(c.key==="Escape"||c.key==="Tab")&&(c.preventDefault(),c.stopPropagation(),n())};ut(a`${i.map(c=>a`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
    @click=${()=>{n(),c.run()}}>${c.label}</button>`)}`,s);const l=s.getBoundingClientRect();s.style.left=`${Math.max(8,Math.min(t.x,window.innerWidth-l.width-8))}px`,s.style.top=`${Math.max(8,Math.min(t.y,window.innerHeight-l.height-8))}px`,document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",r,!0),window.addEventListener("resize",n),s.querySelector("button")?.focus({preventScroll:!0})}const yy=200,xy=[{names:["goals"],pane:"goals",tab:"goals",label:"Goals"},{names:["weekly","this week","week"],pane:"goals",tab:"week",label:"Weekly"},{names:["parked","parked ideas","ideas"],pane:"goals",tab:"ideas",label:"Parked"},{names:["shopping","shopping list","grocery","grocery list","groceries"],pane:"grocery",label:"Shopping"},{names:["finance","finances","money","budget"],pane:"finance",label:"Finance"},{names:["circles","circle","people"],pane:"circle",label:"Circles"},{names:["learn","learning"],pane:"learn",label:"Learn"},{names:["been to","travel","travels"],pane:"been-to",label:"Been to"},{names:["quran","the quran","qur'an","kuran","koran","mushaf"],pane:"quran",label:"Quran"},{names:["projects","my projects","project list","apps","app catalogue"],pane:"office",label:"Projects",ownerOnly:!0},{names:["publisher"],pane:"publisher",label:"Publisher",ownerOnly:!0},{names:["the office","office","office floor","the writers","newsroom","the newsroom","writers room"],pane:"newsroom",label:"The office",ownerOnly:!0},{names:["notes","note"],pane:"canvas",label:"Notes"},{names:["members","guests"],pane:"members",label:"Members",ownerOnly:!0},{names:["notifications","notification","notifs","bell"],pane:"notify",label:"Notifications"},{names:["tools"],pane:"tools",label:"Tools"}],ph=new Map(xy.flatMap(t=>t.names.map(e=>[e,t]))),wy=[...ph.keys()].sort((t,e)=>e.length-t.length).map(t=>t.replace(/ /g,"\\s+")).join("|"),$y=[{words:["come here","come over","come","move to my cursor"],move:"come",note:"Came over."},{words:["go to sleep","sleep"],move:"sleepy",note:"Got sleepy."},{words:["hop"],move:"hop",note:"Hopped."},{words:["nod"],move:"nod",note:"Nodded."},{words:["fly"],move:"fly",note:"Flew."}],mh=new Map($y.flatMap(t=>t.words.map(e=>[e,t]))),ky=[...mh.keys()].sort((t,e)=>e.length-t.length).map(t=>t.replace(/ /g,"\\s+")).join("|"),fh=String.raw`(?:(?:can|could|would|will) you\s+)?(?:please\s+)?`,gh=String.raw`(?:\s+for me)?(?:\s+please)?$`,Sy=new RegExp(String.raw`^${fh}(?:open(?: up)?|show(?: me)?|go to|switch to|take me to|bring up|navigate to)\s+(?:(?:my|the)\s+)?(${wy})(?:\s+(?:tool|app|pane|tab))?${gh}`,"i"),Ty=new RegExp(String.raw`^${fh}(${ky})${gh}`,"i"),un=String.raw`(?:(?:can|could|would|will) you[,\s]+)?(?:please[,\s]+)?`,Oa=String.raw`(?:\s*[:,]\s*|\s+)`,Cy=[{re:new RegExp(String.raw`^${un}(?:add(?:\s+weekly)?\s+task|new\s+task|add\s+commitment)${Oa}(.+)$`,"i"),target:"task"},{re:new RegExp(String.raw`^${un}task\s*:\s*(.+)$`,"i"),target:"task"},{re:new RegExp(String.raw`^${un}(?:park|add\s+parked|add\s+idea|add\s+to\s+parked)${Oa}(.+)$`,"i"),target:"idea"}],Ey=new RegExp(String.raw`^${un}add${Oa}(.+)$`,"i"),Dy=/^(?:this|that|it|these|those|them)(?:\s+(?:one|ones|task|tasks|item|items|idea|ideas|thing|things|row))?(?:\s+(?:for now|for later|too|as well|please))?$/i,Py=/(?:\s(?:to|into|in|on|onto|for)\s+(?:(?:the|my|our|this|next|last|that)\s+)*(?:week|weekly|parked|ideas?|shopping(?:\s+list)?|grocer(?:y|ies)(?:\s+list)?|to[-\s]?buy(?:\s+list)?|list|goals?|tasks?|planner|pantry|backlog)|\s(?:next|last)\s+week)$|^to\s/i,Ay=/^(?:the|this|that|these|those|my|our|it)\b|\b(?:one|ones|task|tasks|item|items)$/i,My=/^(?:(?:a|an|new|weekly|my|the)\s+)*(?:tasks?|commitments?|ideas?|parked|notes?|goals?|reminders?|key results?)\b/i,mc=t=>t.toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu," ").replace(/\s+/g," ").trim();function fc(t,e,i){const s=t.trim().replace(/[\s.!,;:]+$/,"");if(!s||s.length>yy||Dy.test(s)||Py.test(s)||e==="shopping"&&My.test(s)||e!=="task"&&Ay.test(s))return null;if(e==="idea"){const n=` ${mc(s)} `;if((i.openTasks??[]).some(o=>{const r=mc(o);return!!r&&(` ${r} `.includes(n)||n.includes(` ${r} `))}))return null}return s}function _y(t){return t.replace(/,/g," ").replace(/\s+/g," ").trim().replace(/[.!?]+$/,"").trim()}function Iy(t,e){const i=_y(t),s=Sy.exec(i),n=s?ph.get(s[1].toLowerCase().replace(/\s+/g," ")):void 0;if(n&&(!n.ownerOnly||e.owner))return{kind:"nav",rule:`nav:${n.pane}${n.tab?`:${n.tab}`:""}`,note:`Opened ${n.label}.`,pane:n.pane,tab:n.tab??null,label:n.label};const o=Ty.exec(i),r=o?mh.get(o[1].toLowerCase().replace(/\s+/g," ")):void 0;if(r)return{kind:"move",rule:`move:${r.move}`,note:r.note,move:r.move};const l=t.replace(/\s+/g," ").trim();if(l.includes("?"))return null;for(const p of Cy){const g=p.re.exec(l);if(!g)continue;const f=fc(g[1],p.target,e);return f?{kind:"add",rule:`add:${p.target}`,target:p.target,text:f}:null}const c=e.pane==="grocery"?Ey.exec(l):null,u=c?fc(c[1],"shopping",e):null;return u?{kind:"add",rule:"add:shopping",target:"shopping",text:u}:null}function Oy(t){const e=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()));e.setUTCDate(e.getUTCDate()+4-(e.getUTCDay()||7));const i=Math.ceil(((e.getTime()-Date.UTC(e.getUTCFullYear(),0,1))/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(i).padStart(2,"0")}`}function Ly(t,e,i={}){if(t==="task"){const n=i.week&&i.current&&i.week!==i.current?`week ${Number(i.week.split("-W")[1])}${i.week.slice(0,4)===i.current.slice(0,4)?"":` of ${i.week.slice(0,4)}`}`:null;return n?{shown:`Added to ${n}: ${e}`,did:`Added task to ${n}: ${e}`}:{shown:`Added: ${e}`,did:`Added task: ${e}`}}const s=t==="idea"?"Parked":i.list==="buy"?"To buy":"Shopping";return{shown:`Added to ${s}: ${e}`,did:`Added to ${s}: ${e}`}}const Ry=["idle","listening","curious","thinking","happy","surprised","sleepy","sleeping","waking","flying","proud","confused","sad"],gc={happy:6800,surprised:4800,waking:6200,flying:8600,proud:5800,confused:5e3,sad:7200},Ny=2e4,Fy=3e4,By=1e4,jy=2e4;function jn(t){return typeof t=="string"&&Ry.includes(t)}function Uy(t){return t>=23||t<5}function qy(t,e=!1){return t>=(e?jy:Fy)?"sleeping":t>=(e?By:Ny)?"sleepy":"idle"}function Hy(t){return jn(t.override)?t.override:t.dictation==="listening"?"listening":t.reaction==="surprised"?"surprised":t.sending||t.dictation==="writing"?"thinking":t.reaction?t.reaction:t.curious?"curious":t.open?"listening":t.rest}var zy=Object.defineProperty,Wy=Object.getOwnPropertyDescriptor,Pi=(t,e,i,s)=>{for(var n=s>1?void 0:s?Wy(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&zy(e,i,n),n};let Le=class extends Bt{constructor(){super(...arguments),this.state="idle",this.trigger=0,this.ready=!1,this.generation=0,this.canvases=0,this.restarts=0,this.startedAt=0,this.onLost=()=>{if(this.ready=!1,Date.now()-this.startedAt>6e4&&(this.restarts=0),this.restarts>=3)return;const t=[1e3,5e3,3e4][this.restarts++];clearTimeout(this.restartTimer),this.restartTimer=setTimeout(()=>{this.canvases++,this.updateComplete.then(()=>this.start())},t)}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.start()}firstUpdated(){this.start()}updated(t){(t.has("state")||t.has("trigger"))&&this.renderer?.setState(jn(this.state)?this.state:"idle",{restart:t.has("trigger")})}disconnectedCallback(){super.disconnectedCallback(),this.generation++,clearTimeout(this.preloadTimer),clearTimeout(this.restartTimer),this.abort?.abort(),this.renderer?.destroy(),this.renderer=void 0,this.ready=!1}async start(){const t=++this.generation;this.abort?.abort(),this.abort=new AbortController,this.renderer?.destroy(),this.renderer=void 0;try{const{createOwlRenderer:e}=await tt(async()=>{const{createOwlRenderer:s}=await import("./owl-renderer-DPEf0jy5.js");return{createOwlRenderer:s}},[]);if(t!==this.generation||!this.isConnected)return;const i=await e(this.art,this.effects,{signal:this.abort.signal,onUnavailable:()=>{this.ready=!1},onLost:this.onLost});if(t!==this.generation||!this.isConnected){i.destroy();return}this.renderer=i,await i.setState(jn(this.state)?this.state:"idle"),this.ready=!0,this.startedAt=Date.now(),this.preloadTimer=setTimeout(()=>this.preload(),6e3)}catch(e){e.name!=="AbortError"&&(this.ready=!1)}}hold(t,e=!1){this.renderer?.hold(t,e)}canFly(){return this.renderer?.canFly()??!1}airborne(){return this.renderer?.airborne()??!1}carry(t,e){this.renderer?.carry(t,e)}preload(){this.renderer?.preload()}lookAt(t){this.renderer?.lookAt(t)}gesture(t,e=!1){return this.renderer?.gesture(t,e)??!1}talk(t){this.renderer?.talk(t)}render(){return a`<div class="sprite" data-renderer=${this.ready?"animated":"static"} aria-hidden="true">
      <img src=${new URL("/assets/original-DQyfsRdb.webp",import.meta.url).href} alt="" draggable="false" ?hidden=${this.ready}>
      ${Ba(this.canvases,a`<canvas class="art" width="256" height="256" ?hidden=${!this.ready}></canvas>
      <canvas class="effects" width="256" height="256" ?hidden=${!this.ready}></canvas>`)}
    </div>`}};Le.styles=qt`
    :host{display:block;width:100%;height:100%;pointer-events:none;color:inherit}
    .sprite{position:relative;width:100%;height:100%}
    img,canvas{display:block;position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;user-select:none;-webkit-user-drag:none}
    canvas{inset:auto;left:-75%;top:-100%;width:250%;height:225%}
    img{object-fit:contain} [hidden]{display:none!important}
  `;Pi([v()],Le.prototype,"state",2);Pi([v({type:Number})],Le.prototype,"trigger",2);Pi([h()],Le.prototype,"ready",2);Pi([V("canvas.art")],Le.prototype,"art",2);Pi([V("canvas.effects")],Le.prototype,"effects",2);Pi([h()],Le.prototype,"canvases",2);Le=Pi([$("mana-owl")],Le);var Ky=Object.defineProperty,Gy=Object.getOwnPropertyDescriptor,j=(t,e,i,s)=>{for(var n=s>1?void 0:s?Gy(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Ky(e,i,n),n};const bh=1e4,Yo=3e4,Yy=9e4,Vy=6,Qy=1500,bc=450,vc=320,Xy=900,Jy=.45,Zy=450,tx=4,ex=1200,ix=600,sx=1600,nx=2e3,Vo=2400,ox=90,ax=700,rx=700,yc=[450,1100],lx=1300,cx=8e3,dx=1e4,Qo=24,hx=1100,ux=6e3,xc=45,wc=1200,px=260,mx=110,$c=5*6e4,fx=2*6e4,gx=150,bx=4e3,Xo=[5e3,9e3],vx=1200,yx=25e3,xx=8e3,wx=["hop","nod","tilt","squint","ruffle"],$x=4*6e4,kc=["squint","hop","nod"],Jo=[6e4,12e4],kx=2e4,Sx=4e4,Tx=["preen","look","shift","stretch"],Cx=["yawn","preen","yawn","shift"],Ex="p, li, h1, h2, h3, h4, h5, h6, td, th, dt, dd, blockquote, pre, label, figcaption, [contenteditable='true']",Dx=15e3,Px=250,Sc=148,Ax=a`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 10 4 15 9 20"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>`,Mx=a`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,vh="slmai.cockpit.plannerTab",yh="slmai.companion.spot";let N=class extends C{constructor(){super(...arguments),this.owner=!1,this.avatar="/office-avatars/mana.svg",this.animationState="auto",this.reaction=null,this.reactionTrigger=0,this.rest="idle",this.lastActivity=Date.now(),this.lastTouched=Date.now(),this.nextFidget=0,this.lastFidget=null,this.restTimer=null,this.reactionTimer=null,this.doneTimer=null,this.open=!1,this.sending=!1,this.mine="",this.spoken=!1,this.typing=!1,this.owlHidden=fg(),this.reviewTake="",this.historyOpen=!1,this.exchanges=[],this.reply="",this.lines=[],this.slow=!1,this.status="Thinking",this.pointing=null,this.pos={x:-100,y:-100},this.bubble={x:-1e3,y:-1e3},this.justActed=!1,this.spots=_x(),this.pane=m.getState().rightPaneMode,this.spot=Ic(this.spots,this.pane),this.unsubscribe=null,this.dragging=!1,this.visiting=null,this.sitting=null,this.focusView=null,this.returnSpot=null,this.typingTimer=null,this.lastConversationGesture=0,this.readingReply=!1,this.replyGestures=0,this.shown=0,this.revealFrame=0,this.revealAt=0,this.revealCarry=0,this.pauseUntil=0,this.talking=!1,this.highlight=null,this.touched=null,this.abort=null,this.slowTimer=null,this.idleTimer=null,this.chipTimer=null,this.dictation="off",this.micOpening=!1,this.takeGeneration=0,this.sttAbort=null,this.recorder=new wd,this.takeTimer=null,this.typeArmedUntil=0,this.frame=0,this.drag=null,this.lastTap=null,this.tapTimer=null,this.pointerType="mouse",this.stroke=null,this.lastPetBuzz=0,this.glanceTimer=null,this.dragged=!1,this.visitTimer=null,this.coming=null,this.comeTimer=null,this.cursor=null,this.trip=null,this.flyNext=!1,this.arrivedAt=0,this.watching=null,this.boredUntil=0,this.stareTimer=null,this.lingerTimer=null,this.lastTilt=0,this.lastGreeting=0,this.lastGreetingKind=null,this.lastReaction=null,this.onWatch=t=>{if(t.pointerType==="mouse"&&(this.cursor={x:t.clientX,y:t.clientY,at:Date.now()}),t.pointerType==="touch"||!this.owner||!this.owl||this.rest!=="idle"||this.typingTimer||this.sending)return;const e=Date.now();if(!(!this.dragging&&!this.pointing&&Math.hypot(t.clientX-(this.pos.x+this.size/2),t.clientY-(this.pos.y+this.size/2))<=gx)){this.stopWatching();return}e<this.boredUntil||(this.watching===null&&(this.watching=e,this.stareTimer=setTimeout(this.loseInterest,bx)),this.owl.lookAt({x:t.clientX,y:t.clientY}),this.lingerTimer&&clearTimeout(this.lingerTimer),this.lingerTimer=setTimeout(this.onLinger,vx))},this.loseInterest=()=>{this.stopWatching(),this.boredUntil=Date.now()+Xo[0]+Math.random()*(Xo[1]-Xo[0])},this.onLinger=()=>{this.lingerTimer=null,!(this.watching===null||Date.now()-this.lastTilt<yx||Math.random()>.6)&&this.owl?.gesture("tilt")&&(this.lastTilt=Date.now())},this.onPointerOut=t=>{t.relatedTarget||this.stopWatching()},this.onHover=t=>{this.onActivity(),this.owl?.preload();const e=document.activeElement===this.input&&!!this.input?.value.trim();if(t.pointerType==="touch"||this.dragging||this.reaction||this.sending||this.typingTimer||e||this.rest!=="idle")return;const i=Date.now();if(i-this.lastGreeting<xx)return;const s=wx.filter(o=>o!==this.lastGreetingKind),n=s[Math.floor(Math.random()*s.length)];this.owl?.gesture(n)&&(this.lastGreeting=i,this.lastGreetingKind=n)},this.onActivity=t=>{if(t&&!t.composedPath().includes(this)||(this.lastActivity=this.lastTouched=Date.now(),this.rest==="idle"))return;const e=this.rest==="sleeping";this.rest="idle",e&&this.playAnimation("waking")},this.updateRest=()=>{if(!this.owner)return;const t=Date.now(),e=Uy(new Date(t).getHours());if(this.open||this.sending||this.dictation!=="off"||this.dragging){this.lastActivity=t,this.rest="idle",this.maybeFidget(t,e);return}this.nextFidget=0,this.rest=qy(t-this.lastActivity,e),this.rest!=="idle"&&this.stopWatching()},this.onResize=()=>{this.obstacleCache=null,this.schedulePlace()},this.obstacleCache=null,this.schedulePlace=()=>{this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.place()}))},this.onStore=t=>{if(t.rightPaneMode===this.pane)return;this.pane=t.rightPaneMode;const e=Ic(this.spots,this.pane);if(this.sitting){this.returnSpot=e;return}this.spot=e,this.flyNext=!0,this.schedulePlace()},this.onPageHide=()=>{this.cancelDictation()},this.onVisibility=()=>{document.hidden&&this.onPageHide()},this.toggle=t=>{if(this.dragged){this.dragged=!1;return}const e=performance.now(),i=this.lastTap;if(this.lastTap=null,i&&t.detail&&e-i.at<vc&&Math.hypot(t.clientX-i.x,t.clientY-i.y)<24){this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.onActivity(),!Dt()&&this.owl?.gesture("hop",!0)&&this.pointerType!=="mouse"&&Ri(10);return}if(this.lastTap={at:e,x:t.clientX,y:t.clientY},this.tapTimer&&clearTimeout(this.tapTimer),!t.detail){this.tapOwl();return}this.tapTimer=setTimeout(()=>{this.tapTimer=null,this.lastTap=null,this.tapOwl()},vc)},this.onVisibilityChange=t=>{this.owlHidden=!!t.detail?.hidden,this.owlHidden&&this.collapse()},this.typeToMana=()=>{this.cancelDictation(),this.typing=!0,this.historyOpen=!1,this.show(),this.updateComplete.then(()=>{this.input?.focus(),this.grow()})},this.onOutside=t=>{if(t.composedPath().includes(this))return;const e=t.target?.closest?.("[data-row-key]");e?.dataset.rowKey&&(this.touched={key:e.dataset.rowKey,text:Zo(e,200),at:Date.now(),...Number(e.dataset.manaThread)>0?{thread:Number(e.dataset.manaThread)}:{}}),(this.open||this.tapTimer)&&this.collapse(!1)},this.onSelection=()=>{const t=document.getSelection();if(!t||t.isCollapsed||!t.rangeCount)return;const e=t.anchorNode,i=e instanceof Element?e:e?.parentElement??null;if(!i||this.contains(i)||this.sitting&&!this.sitting.el?.contains(i))return;const s=t.toString().replace(/\s+/g," ").trim().slice(0,1e3);s.length<2||s===this.highlight?.text||(this.highlight={key:i.closest("[data-row-key]")?.dataset.rowKey??null,text:s,at:Date.now()})},this.onKey=t=>{const e=m.getState().settings,i=Ke(e?.[gn])??Ke(fn);if(!t.repeat&&Ua(i,t)){t.preventDefault(),this.owlHidden&&Tl(!1),this.toggleDictation();return}if(t.key==="Escape"&&(this.dictation!=="off"||this.micOpening)){t.preventDefault(),this.cancelDictation();return}if(t.key==="Escape"&&(this.open||this.pointing||this.sitting||this.highlight)){t.preventDefault(),this.collapse();return}!this.open&&Date.now()<this.typeArmedUntil&&t.key.length===1&&!t.metaKey&&!t.ctrlKey&&!t.altKey&&!_c(document.activeElement)&&(t.preventDefault(),this.typeArmedUntil=0,this.typeToMana(),this.updateComplete.then(()=>{this.input&&(this.input.value+=t.key,this.grow())}))},this.onInputKey=t=>{t.key==="Enter"&&!t.shiftKey&&!t.isComposing&&(t.preventDefault(),this.send(this.input?.value??""))},this.onInput=()=>{if(this.touch(),this.grow(),!this.input?.value.trim()||this.sending||this.dictation!=="off"){this.stopConversation();return}this.stopWatching(),this.lookAtInput(),this.typingTimer&&clearTimeout(this.typingTimer),this.typingTimer=setTimeout(()=>{this.typingTimer=null,this.open&&this.input?.value.trim()&&document.activeElement===this.input&&!this.sending&&this.conversationGesture("tilt")},hx)},this.revealStep=t=>{this.revealFrame=0;const e=this.reply,i=this.shown;if(i>=e.length){this.revealAt=0,this.setTalking(!1);return}const s=this.revealAt?Math.min(100,t-this.revealAt):16;this.revealAt=t;const n=e.length-i,o=n>xc*wc/1e3;if(t<this.pauseUntil&&!o){this.setTalking(!1),this.revealFrame=requestAnimationFrame(this.revealStep);return}this.revealCarry+=Math.max(xc,n*1e3/wc)*s/1e3;let r=i;for(;this.revealCarry>=1&&r<e.length;){this.revealCarry--;const l=e[r++],c=!/\S/.test(e[r]??" ");if(!(o||!c||!/[.!?,;:]/.test(l))){this.pauseUntil=t+(/[.!?]/.test(l)?px:mx),this.revealCarry=0;break}}this.shown=r,this.setTalking(r<e.length&&t>=this.pauseUntil),this.sentenceBeat(e.slice(0,i),e.slice(0,r)),this.revealFrame=requestAnimationFrame(this.revealStep)},this.grow=()=>{const t=this.input;t&&(t.style.height="auto",t.style.height=`${Math.min(t.scrollHeight,Sc)}px`,t.style.overflowY=t.scrollHeight>Sc?"auto":"hidden",this.schedulePlace())},this.touch=()=>{this.onActivity(),this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{if(this.sending||this.dictation!=="off"||document.activeElement===this.input&&this.input?.value)return this.touch();this.collapse()},Yy)},this.onSubmit=t=>{t.preventDefault(),this.send(this.input?.value??"")},this.onPointerDown=t=>{if(this.pointerType=t.pointerType,t.button!==0)return;const e=!this.pointing&&!this.sending,i=t.pointerType!=="mouse"&&!Dt()&&this.onHead(t);(e||i)&&this.startDrag(t,!0,e,i)},this.onBubbleDown=t=>{this.touch(),!(t.button!==0||this.pointing||this.sending)&&(t.target?.closest("input, textarea, button, a, select, [contenteditable], .mc-diff, .mc-reply, .mc-history, .mc-take-review")||this.startDrag(t,!1,!0,!1))},this.onPointerMove=t=>{const e=this.drag;if(!e||t.pointerId!==e.id){!e&&t.pointerType==="mouse"&&this.petMove(t,!1);return}if(e.talk||!e.slid&&Math.hypot(t.clientX-e.x0,t.clientY-e.y0)<Vy)return;if(e.slid=!0,e.long&&(clearTimeout(e.long),e.long=null),e.pet){if(this.petMove(t,!0))return;e.pet=!1,this.owl?.lookAt(null),e.dx=t.clientX-this.pos.x,e.dy=t.clientY-this.pos.y}if(!e.canMove)return;e.moved||window.getSelection()?.removeAllRanges(),!e.moved&&e.branch&&!e.flying&&(e.fly=setTimeout(()=>{this.drag===e&&(e.flying=!0,this.owl?.hold(!0))},Qy)),e.moved=!0,this.dragging=!0,this.endVisit(),this.endCome(!1);const i=this.viewport(),s=this.pos;this.pos=Ia({x:t.clientX-e.dx,y:t.clientY-e.dy},i,Li(i)),e.branch&&(this.owl?.carry(this.pos.x-s.x,this.pos.y-s.y),this.shakeStep(e,t)),e.bo&&(this.bubble=hh({x:this.pos.x+e.bo.x,y:this.pos.y+e.bo.y},i,{width:Go(i),height:this.bubbleEl?.offsetHeight??120}))},this.onGlance=t=>{t.pointerType!=="touch"||!this.owner||this.rest!=="idle"||this.drag||this.sending||Dt()||t.composedPath().includes(this)||(this.owl?.lookAt({x:t.clientX,y:t.clientY}),this.glanceTimer&&clearTimeout(this.glanceTimer),this.glanceTimer=setTimeout(()=>{this.glanceTimer=null,!this.typingTimer&&!this.drag&&this.owl?.lookAt(null)},sx))},this.onContextMenu=t=>{if(t.preventDefault(),this.pointerType!=="mouse"||!this.avatarEl)return;const e=t;vy({x:e.clientX,y:e.clientY},this.avatarEl,[{label:"Type to Mana",run:()=>this.typeToMana()},{label:"Talk to Mana",run:()=>void this.toggleDictation()},...this.exchanges.length||this.mine?[{label:this.historyOpen&&this.open?"Hide chat history":"Chat history",run:()=>this.toggleHistory()}]:[],{label:"Hide owl",run:()=>Tl(!0)}])},this.onPointerUp=t=>{const e=this.drag;if(!e||t.pointerId!==e.id)return;if(this.drag=null,this.stroke=null,e.fly&&clearTimeout(e.fly),e.long&&clearTimeout(e.long),e.talk){this.dragged=!0,setTimeout(()=>{this.dragged=!1},0),this.dictation==="listening"?this.finishDictation(!0):this.micOpening&&this.cancelDictation();return}if(e.touch&&e.slid&&this.owl?.lookAt(null),!e.moved){e.picked&&(this.owl?.hold(!1),this.dragging=!1),(e.picked||e.slid)&&(this.dragged=!0,setTimeout(()=>{this.dragged=!1},0));return}e.flying&&this.owl?.hold(!1),e.shaken&&this.owl?.gesture("dizzy",!0),this.dragging=!1,this.dragged=!0,setTimeout(()=>{this.dragged=!1},0);const i=this.viewport(),s=this.spot,n=Li(i);this.spot=dy(this.pos,dc(i,this.obstacles(),n))?null:ry(this.pos,i,n);const o=this.spot?this.underAvatar():null;o&&this.highlight&&!o.text.includes(this.highlight.text)&&(this.highlight=null),o&&!this.sitting&&(this.returnSpot=s),this.setFocus(o),o?(this.reactionTimer&&clearTimeout(this.reactionTimer),this.reaction=null,this.updateComplete.then(()=>{this.owl?.gesture("nod"),this.lookAtInput()})):(this.spots={...this.spots,[this.pane]:this.spot??"home"},Ix(this.spots)),o&&!this.open?this.show():this.open||(this.typeArmedUntil=Date.now()+Dx),this.schedulePlace()},this.endVisitLater=()=>{const t=this.trip?Vo:this.arrivedAt+lx+Vo-performance.now();t>50?this.visitTimer=setTimeout(this.endVisitLater,t):this.endVisit()},this.endComeLater=()=>{if(this.trip){this.comeTimer=setTimeout(this.endComeLater,500);return}this.endCome()},this.tripStep=t=>{const e=this.trip;if(e){if(e.raf=0,t>=e.go){const i=Math.min(1,(t-e.go)/e.ms),s=.5-.5*Math.cos(Math.PI*i),n=e.off;if(e.off={x:e.from.x*(1-s),y:e.from.y*(1-s)-e.lift*Math.sin(Math.PI*s)},this.owl?.carry(e.off.x-n.x,e.off.y-n.y),this.applyTrip(),i>=1){this.endTrip();return}}e.raf=requestAnimationFrame(this.tripStep)}}}connectedCallback(){super.connectedCallback(),py(),window.addEventListener("resize",this.onResize),window.addEventListener("scroll",this.schedulePlace,!0),window.addEventListener(Ta,this.onVisibilityChange),window.visualViewport?.addEventListener("resize",this.onResize),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("pagehide",this.onPageHide),document.addEventListener("selectionchange",this.onSelection),document.addEventListener("pointermove",this.onActivity,{passive:!0}),document.addEventListener("pointermove",this.onWatch,{passive:!0}),document.addEventListener("pointerout",this.onPointerOut,{passive:!0}),document.addEventListener("pointerdown",this.onActivity,!0),document.addEventListener("pointerdown",this.onGlance,{capture:!0,passive:!0}),document.addEventListener("keydown",this.onActivity,!0),this.restTimer=setInterval(this.updateRest,1e3);const t=m.subscribe(this.onStore);this.unsubscribe=typeof t=="function"?()=>{t()}:null,this.schedulePlace()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.onResize),window.removeEventListener("scroll",this.schedulePlace,!0),window.removeEventListener(Ta,this.onVisibilityChange),window.visualViewport?.removeEventListener("resize",this.onResize),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("pagehide",this.onPageHide),document.removeEventListener("selectionchange",this.onSelection),document.removeEventListener("pointermove",this.onActivity),document.removeEventListener("pointermove",this.onWatch),document.removeEventListener("pointerout",this.onPointerOut),document.removeEventListener("pointerdown",this.onActivity,!0),document.removeEventListener("pointerdown",this.onGlance,!0),document.removeEventListener("keydown",this.onActivity,!0),this.restTimer&&clearInterval(this.restTimer),this.unsubscribe?.(),this.unsubscribe=null,this.glanceTimer&&clearTimeout(this.glanceTimer),this.drag?.long&&clearTimeout(this.drag.long),this.drag?.fly&&clearTimeout(this.drag.fly),this.stopConversation();for(const t of[this.reactionTimer,this.doneTimer])t&&clearTimeout(t);this.frame&&cancelAnimationFrame(this.frame),this.trip?.raf&&cancelAnimationFrame(this.trip.raf),this.trip=null,this.stopReveal(),this.sitting?.el?.classList.remove("mana-companion-focus"),this.takeTimer&&clearTimeout(this.takeTimer),this.tapTimer&&clearTimeout(this.tapTimer),this.cancelDictation(),this.abort?.abort();for(const t of[this.slowTimer,this.idleTimer,this.chipTimer,this.visitTimer,this.comeTimer,this.stareTimer,this.lingerTimer])t&&clearTimeout(t);this.clearPointed()}playAnimation(t){if(!jn(t))return;this.reactionTimer&&clearTimeout(this.reactionTimer),this.reaction=t,this.reactionTrigger++;const e=t in gc?gc[t]:8e3;this.reactionTimer=setTimeout(()=>{this.reaction=null,this.reactionTimer=null},e)}react(t,e=$x){const i=Date.now();if(this.lastReaction?.state===t&&i-this.lastReaction.at<e){t==="happy"&&this.owl?.gesture(kc[Math.floor(Math.random()*kc.length)]);return}this.lastReaction={state:t,at:i},this.playAnimation(t)}doMove(t){if(t==="hop"||t==="nod"||t==="tilt"||t==="squint"||t==="ruffle"){this.owl?.gesture(t);return}if(t==="come"){this.comeOver();return}const e=t==="fly"?"flying":t;this.lastReaction={state:e,at:Date.now()},this.playAnimation(e)}stopWatching(){for(const t of[this.stareTimer,this.lingerTimer])t&&clearTimeout(t);this.stareTimer=this.lingerTimer=null,this.watching!==null&&this.owl?.lookAt(null),this.watching=null}maybeFidget(t,e){if(!this.open||this.sending||this.dictation!=="off"||this.dragging||this.reaction||this.trip||this.pointing||this.visiting||this.typingTimer||this.talking||t-this.lastTouched<kx){this.nextFidget=0;return}if(!this.nextFidget){this.nextFidget=t+Math.random()*Sx;return}if(t<this.nextFidget||(this.nextFidget=t+Jo[0]+Math.random()*(Jo[1]-Jo[0]),Dt()))return;const i=(e?Cx:Tx).filter(n=>n!==this.lastFidget),s=i[Math.floor(Math.random()*i.length)];this.owl?.gesture(s)&&(this.lastFidget=s)}viewport(){const t=window.visualViewport;return{width:document.documentElement.clientWidth||window.innerWidth,height:t?t.height+t.offsetTop:window.innerHeight}}obstacles(){const t=performance.now();if(this.obstacleCache&&t-this.obstacleCache.at<Px)return this.obstacleCache.rects;const e=[];for(const i of document.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea, [contenteditable='true']")){if(this.contains(i))continue;const s=i.getBoundingClientRect();s.width>0&&s.height>0&&ay(s)&&s.bottom>0&&s.top<window.innerHeight&&e.push(s)}return this.obstacleCache={at:t,rects:e},e}place(){if(this.dragging)return;const t=this.viewport();if(this.sitting?.key&&(!this.sitting.el?.isConnected||this.sitting.el.dataset.rowKey!==this.sitting.key)){this.sitting.el?.classList.remove("mana-companion-focus");const c=document.querySelector(`[data-row-key="${CSS.escape(this.sitting.key)}"]`);this.sitting.el=c,c?.classList.add("mana-companion-focus")}this.sitting&&this.focusView?.note&&m.getState().viewContext?.note!==this.focusView.note&&(this.sitting.el?.classList.remove("mana-companion-focus"),this.sitting.el=null);const e=this.coming?this.comeTarget(t):null,i=e?null:ss(this.pointing?.el,t)??ss(this.sitting?.el,t),s=i||e?null:ss(this.visiting,t),n=this.restingPlace(t),o=Li(t),r=e??(i?uc(i,t,o):s?uc(s,t,o):n),l=this.flyNext||!!this.trip;if(this.flyNext=!1,(r.x!==this.pos.x||r.y!==this.pos.y)&&!(l&&this.flyTo(r))&&(this.cancelTrip(),this.pos={x:r.x,y:r.y}),this.open){const c=s?n:this.pos,u=this.bubbleEl?.offsetHeight??120,p=hy(c,t,{width:Go(t),height:u},i??void 0,o);(p.x!==this.bubble.x||p.y!==this.bubble.y)&&(this.bubble=p)}}comeTarget(t){const e=Li(t),i=this.coming?.near,s=window.visualViewport,n=i&&i.x+Qo+e<=t.width-K,o=i?{x:n?i.x+Qo:i.x-Qo-e,y:i.y-e/2}:{x:(t.width-e)/2,y:(s?.offsetTop??0)+((s?.height??t.height)-e)/2},r=hc({x:Math.round(o.x),y:Math.round(o.y)},t,this.obstacles(),e);return{x:Math.round(r.x),y:Math.round(r.y)}}restingPlace(t){const e=this.obstacles(),i=Li(t),s=this.sitting&&!ss(this.sitting.el,t)?this.returnSpot:this.spot;return s?hc(ly(s,t,i),t,e,i):dc(t,e,i)}updated(){!this.owner&&(this.micOpening||this.dictation!=="off")&&this.cancelDictation(),this.open&&this.place()}toggleHistory(){this.historyOpen=!(this.historyOpen&&this.open),this.historyOpen&&!this.open&&this.show()}tapOwl(){this.micOpening||this.dictation!=="off"||this.reviewTake?this.toggleDictation():this.open&&this.typing?this.collapse():this.typeToMana()}show(){this.open=!0,this.touch(),this.updateComplete.then(()=>(this.place(),this.updateComplete)).then(()=>this.springBubble())}springBubble(){const t=this.bubbleEl;!this.open||!t?.animate||Dt()||(t.style.transformOrigin=`${this.pos.x+this.size/2-this.bubble.x}px ${this.pos.y+this.size/2-this.bubble.y}px`,t.animate([{transform:"scale(0.4)",opacity:0},{transform:"scale(1.05)",opacity:1,offset:.6},{transform:"scale(0.98)",offset:.82},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(0.25, 0.8, 0.35, 1)"}))}openFromKeyboard(){!this.open||!this.typing||document.activeElement!==this.input?this.typeToMana():this.collapse()}collapse(t=!0){this.lastTap=null,this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.endCome(),this.pointing&&this.dismissPoint(),this.cancelDictation(),this.open=!1,this.typing=!1,this.historyOpen=!1,this.reviewTake="",this.input?.blur(),this.stopConversation(),this.revealAll(),t&&(this.highlight=null,this.touched=null,this.typeArmedUntil=0,document.getSelection()?.removeAllRanges()),t&&this.sitting&&(this.spot=this.returnSpot,this.setFocus(null),this.flyNext=!0,this.schedulePlace())}lookAtInput(){if(Dt())return;const t=this.input?.getBoundingClientRect();t&&this.owl?.lookAt({x:t.left+t.width/2,y:t.top+t.height/2})}conversationGesture(t){return Dt()||this.dragging||this.reaction||Date.now()-this.lastConversationGesture<ux||!this.owl?.gesture(t)?!1:(this.lastConversationGesture=Date.now(),!0)}stopConversation(){this.typingTimer&&clearTimeout(this.typingTimer),this.typingTimer=null,this.readingReply=!1,this.owl?.lookAt(null)}onReplyText(){if(this.readingReply||(this.readingReply=!0,this.requestUpdate()),!Dt()){this.revealFrame||(this.revealFrame=requestAnimationFrame(this.revealStep));return}const t=this.reply.slice(0,this.shown);this.shown=this.reply.length,this.sentenceBeat(t,this.reply)}setTalking(t){t!==this.talking&&(this.talking=t,this.owl?.talk(t))}revealAll(){this.stopReveal(),this.shown=this.reply.length}stopReveal(){this.revealFrame&&cancelAnimationFrame(this.revealFrame),this.revealFrame=0,this.revealAt=0,this.revealCarry=0,this.pauseUntil=0,this.setTalking(!1)}clearReply(){this.stopReveal(),this.reply="",this.shown=0}sentenceBeat(t,e){const i=(e.match(/[.!?](?:\s|$)/g)??[]).length,s=(t.match(/[.!?](?:\s|$)/g)??[]).length;i>s&&this.replyGestures<2&&this.conversationGesture(this.replyGestures===0?"nod":"ruffle")&&this.replyGestures++}view(){const t=m.getState(),e=t.rightPaneMode,i=e==="goals"?Ec():null,s=Date.now(),n={pane:e,...e==="grocery"?{shoppingList:Dc()}:{},tab:i,week:t.currentWeek??null,summary:t.viewContext?.summary??null,note:t.viewContext?.note??null,focus:this.sitting?{key:this.sitting.key,text:this.sitting.text,...this.sitting.thread?{thread:this.sitting.thread}:{}}:null,highlight:this.highlight&&s-this.highlight.at<$c?{key:this.highlight.key,text:this.highlight.text}:null,touched:this.touched&&s-this.touched.at<fx?{key:this.touched.key,text:this.touched.text,...this.touched.thread?{thread:this.touched.thread}:{}}:null};return this.sitting&&this.focusView?{...n,...this.focusView,focus:n.focus,highlight:n.highlight,touched:null}:n}async send(t,e=!1){const i=performance.now(),s=t.replace(/\s+/g," ").trim();if(!s||this.sending)return;this.mine&&this.reply&&(this.exchanges=[...this.exchanges.slice(-19),{mine:this.mine,reply:this.reply}]),this.spoken=e,this.reviewTake="",this.historyOpen=!1,this.stopConversation(),this.replyGestures=0,this.input&&!e&&(this.input.value="",this.grow());const n=this.focusView?.note&&m.getState().viewContext?.note===this.focusView.note;(m.getState().rightPaneMode==="canvas"||n||this.lines.some(w=>w.kind==="draft"&&w.draft.noteFile))&&await en();const o=this.pointing;this.abort?.abort();const r=this.abort=new AbortController;this.mine=s,this.clearReply(),this.lines=[],this.slow=!1,this.status="Thinking",this.sending=!0,this.touch();const l=m.getState(),c=Iy(s,{owner:this.owner,pane:l.rightPaneMode,openTasks:l.commitments.filter(w=>!w.done).map(w=>w.title)});if(c){await this.runFast(c,s,i);return}this.slowTimer=setTimeout(()=>{this.reply||(this.slow=!0)},bh);let u=!1,p=null,g=null,f=!1;const b=this.view();this.highlight=null;let y=!1;const x=()=>{if(y||this.abort!==r)return;y=!0,this.sending=!1,this.stopConversation(),this.abort=null,this.slowTimer&&clearTimeout(this.slowTimer),this.slowTimer=null,this.slow&&!this.reply&&!this.lines.length&&(this.lines=[{kind:"error",text:Ee}]),this.slow=!1,this.lines.some(S=>S.kind==="error"||S.kind==="action"&&!S.action.ok)?this.react("surprised",2e4):!f&&g?this.doMove(g):!f&&p&&p!=="calm"&&!u&&this.react(p),o&&!u&&this.pointing===o&&this.endPointing(),this.touch()};try{for await(const w of by({message:s,view:b},r.signal)){if(r.signal.aborted)return;w.type==="text"?(this.reply+=w.text,this.slow=!1,this.onReplyText()):w.type==="action"?(this.lines=[...this.lines,{kind:"action",action:w.action,until:Date.now()+Yo}],w.action.ok?(this.flashDone(),this.visit(w.action.refs),w.action.noteFile&&sn(w.action.noteFile,w.action.noteChange),w.action.openNote&&Mc(w.action.openNote,this),w.action.shopping&&nn(w.action.shopping,this)):this.playAnimation("surprised"),this.armChips()):w.type==="draft"?this.lines=[...this.lines,{kind:"draft",draft:w.draft}]:w.type==="notes"?this.lines=[...this.lines,{kind:"notes",found:w.found}]:w.type==="confirm"?this.lines=[...this.lines.filter(S=>!(S.kind==="confirm"&&S.confirm.id===w.confirm.id)),{kind:"confirm",confirm:w.confirm}]:w.type==="notice"?this.lines=[...this.lines,{kind:"notice",text:w.text}]:w.type==="error"?(this.lines=[...this.lines,{kind:"error",text:w.error||Ee}],this.slow=!1,this.playAnimation("surprised")):w.type==="point"?(u=!0,this.startPointing(w.ref,w.title)):w.type==="mood"?(p=w.mood,!g&&p!=="calm"&&!this.pointing&&(this.react(p),f=!0,this.slow=!1)):w.type==="move"?(g=w.move,this.doMove(g),f=!0,this.slow=!1):w.type==="done"&&x()}}finally{x()}}async runFast(t,e,i){this.highlight=null;let s;t.kind==="nav"?(xh(this,t.pane,t.tab),this.reply=t.note,this.onReplyText(),s=t.note):t.kind==="move"?(this.doMove(t.move),s=Dt()&&t.move!=="sleepy"?"Stayed still: reduced motion is on.":t.note):s=await this.fastAdd(t),this.sending=!1,this.abort=null,this.touch(),s&&Pc({kind:t.kind,note:s,matched:t.rule,ms:performance.now()-i,message:e})}async fastAdd(t){this.status="Adding";const e=m.getState(),i=Dc(),s=t.target==="task"&&e.rightPaneMode==="goals"&&Ec()==="week"?e.currentWeek:null,[n,o]=t.target==="task"?["/api/commitments",{title:t.text,goalId:null,keyResultId:null,...s?{week:s}:{}}]:t.target==="idea"?["/api/ideas",{text:t.text}]:["/api/grocery",{name:t.text,list:i}],r=await Ac("POST",n,o),l=typeof r?.id=="number"&&r.id>0?r.id:null;if(!l)return this.lines=[{kind:"error",text:"Couldn't add that: can't reach Mana right now."}],this.react("surprised",2e4),null;const c=Ly(t.target,t.text,{week:s,current:Oy(new Date),list:i}),u=t.target==="task"?[{kind:"commitment",id:l}]:t.target==="idea"?[{kind:"idea",id:l}]:[],p=`${n}/${l}`,g=async()=>{const f=performance.now();return await Ac("DELETE",p)?(t.target==="shopping"&&nn({list:i},this),Pc({kind:"undo",note:`Undone: ${c.did}`,matched:t.rule,ms:performance.now()-f}),`Undone: ${c.shown}`):"Couldn't undo: can't reach Mana right now."};return this.lines=[{kind:"action",action:{id:`fast-${t.target}-${l}`,ok:!0,note:c.shown,undoable:!0,refs:u},until:Date.now()+Yo,undoFast:g}],this.flashDone(),this.visit(u),t.target==="shopping"&&nn({list:i},this),this.armChips(),c.did}flashDone(){this.justActed=!0,this.react("happy"),this.doneTimer&&clearTimeout(this.doneTimer),this.doneTimer=setTimeout(()=>{this.justActed=!1,this.doneTimer=null},1200)}armChips(){this.chipTimer&&clearTimeout(this.chipTimer);const t=Math.min(...this.lines.filter(e=>e.kind==="action"&&e.until>Date.now()).map(e=>e.until));Number.isFinite(t)&&(this.chipTimer=setTimeout(()=>{this.lines=[...this.lines],this.armChips()},Math.max(50,t-Date.now()+20)))}async undo(t){if(this.touch(),t.undoFast){const s=t.undoFast,n=t.action.id;this.lines=this.lines.map(r=>r===t?{...t,undone:"Undoing…"}:r);const o=await s();this.lines=this.lines.map(r=>r.kind==="action"&&r.action.id===n?{...r,undone:o}:r);return}const e=t.action.noteFile;e&&await en();const i=await Ce("/api/companion/undo",{id:t.action.id});this.lines=this.lines.map(s=>s===t?{...t,undone:i?.note??"Couldn't undo: can't reach Mana right now."}:s),i?.ok&&e&&sn(e,i.noteChange),i?.ok&&i.shopping&&nn(i.shopping,this)}async applyDraft(t){if(this.touch(),this.lines.some(n=>n.kind==="draft"&&n.draft.id===t&&n.busy))return;const e=this.lines.find(n=>n.kind==="draft"&&n.draft.id===t)?.draft.noteFile;this.lines=this.lines.map(n=>n.kind==="draft"&&n.draft.id===t?{...n,busy:!0}:n),e&&await en();const i=await Ce("/api/companion/draft/apply",{id:t}),s=i?.action??{id:"",ok:!1,note:i?.note??"Couldn't apply: can't reach Mana right now.",undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="draft"&&n.draft.id===t?{kind:"action",action:s,until:Date.now()+Yo}:n),s.ok&&this.flashDone(),s.ok&&s.noteFile&&sn(s.noteFile),this.armChips()}async discardDraft(t){this.touch(),this.lines=this.lines.map(i=>i.kind==="draft"&&i.draft.id===t?{...i,busy:!0}:i);const e=await Ce("/api/companion/draft/discard",{id:t});this.lines=this.lines.map(i=>i.kind==="draft"&&i.draft.id===t?{kind:"notice",text:e?.note??Ee}:i)}async pickNote(t,e){if(this.touch(),this.lines.some(n=>n.kind==="notes"&&n.found===t&&n.busy))return;this.lines=this.lines.map(n=>n.kind==="notes"&&n.found===t?{...n,busy:!0}:n);const i=await Mc(e.file,this),s={id:"",ok:i,note:i?`Opened: ${e.title}`:`Couldn't open ${e.title}: the notes pane didn't answer.`,undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="notes"&&n.found===t?{kind:"action",action:s,until:0}:n)}async confirmNote(t){this.touch();const e=this.lines.find(n=>n.kind==="confirm"&&n.confirm.id===t);if(!e||e.busy)return;this.lines=this.lines.map(n=>n===e?{...e,busy:!0}:n),await en();const i=await Ce("/api/companion/confirm/apply",{id:t}),s=i?.action??{id:"",ok:!1,note:i?.note??"Couldn't do that: can't reach Mana right now.",undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="confirm"&&n.confirm.id===t?{kind:"action",action:s,until:0}:n),s.ok?(this.flashDone(),sn(e.confirm.noteFile)):this.react("surprised",2e4)}async discardConfirm(t){this.touch(),this.lines=this.lines.map(i=>i.kind==="confirm"&&i.confirm.id===t?{...i,busy:!0}:i);const e=await Ce("/api/companion/confirm/discard",{id:t});this.lines=this.lines.map(i=>i.kind==="confirm"&&i.confirm.id===t?{kind:"notice",text:e?.note??Ee}:i)}async startPointing(t,e){this.endVisit(),this.endCome(!1),this.clearPointed();const i=m.getState();i.rightPaneMode!=="goals"&&i.setRightPaneMode("goals");const s=await Cc(pc(t),2500);if(this.pointing={ref:t,title:e,el:s},!s)return;s.classList.add("mana-companion-pointed");const n=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;s.scrollIntoView({block:"center",behavior:n?"auto":"smooth"}),setTimeout(this.schedulePlace,n?0:350),this.flyNext=!0,this.schedulePlace()}clearPointed(){this.pointing?.el?.classList.remove("mana-companion-pointed")}endPointing(){this.clearPointed(),this.pointing=null,this.flyNext=!0,this.schedulePlace()}async dismissPoint(){const t=this.pointing;t&&(this.endPointing(),await Ce("/api/companion/point/dismiss",t.ref))}startDrag(t,e,i,s){i&&this.cancelTrip();const n=this.open?{x:this.bubble.x-this.pos.x,y:this.bubble.y-this.pos.y}:null,o=this.drag={id:t.pointerId,x0:t.clientX,y0:t.clientY,dx:t.clientX-this.pos.x,dy:t.clientY-this.pos.y,bo:n,moved:!1,branch:e,fly:null,flying:!1,canMove:i,touch:t.pointerType!=="mouse",pet:s,slid:!1,long:null,picked:!1,shaken:!1,talk:!1,shake:{x:t.clientX,y:t.clientY,at:performance.now(),sign:0,turns:[]}};e&&this.owl?.preload(),e&&o.touch?o.long=setTimeout(()=>this.holdToTalk(o),bc):e&&i&&!Dt()&&(o.long=setTimeout(()=>this.pickUp(o),bc)),t.currentTarget.setPointerCapture?.(t.pointerId)}holdToTalk(t){t.long=null,!(this.drag!==t||t.moved||t.slid||this.sending||this.micOpening||this.dictation!=="off"||this.reviewTake)&&(t.talk=!0,t.pet=!1,Ri(12),this.toggleDictation())}pickUp(t){t.long=null,!(this.drag!==t||t.moved||t.slid)&&(t.picked=t.flying=!0,t.pet=!1,this.dragging=!0,this.endVisit(),this.stopWatching(),this.owl?.hold(!0),t.touch&&Ri(12))}shakeStep(t,e){const i=t.shake,s=performance.now(),n=e.clientX-i.x,o=e.clientY-i.y,r=Math.max(1,s-i.at);if(i.x=e.clientX,i.y=e.clientY,i.at=s,t.shaken||Math.hypot(n,o)/r*1e3<ix)return;const l=Math.abs(n)>=Math.abs(o)?Math.sign(n):2*Math.sign(o);i.sign&&l===-i.sign&&i.turns.push(s),i.sign=l,i.turns=i.turns.filter(c=>s-c<ex),!(i.turns.length<tx||Dt())&&(t.shaken=!0,t.touch&&Ri([18,40,18]))}petMove(t,e){if(!this.owl||Dt())return!1;const i=(t.clientX-this.pos.x)/this.size,s=(t.clientY-this.pos.y)/this.size;if(!this.onHead(t))return this.stroke=null,e&&i>-.05&&i<1.05&&s>-.05&&s<1.05;const n=performance.now(),o=this.stroke;if(e&&this.owl.lookAt({x:t.clientX,y:t.clientY}),!o||n-o.at>400)return this.stroke={x:t.clientX,y:t.clientY,at:n,path:0,turns:0,sign:0},!0;const r=t.clientX-o.x,l=t.clientY-o.y,c=Math.hypot(r,l);if(c<1)return!0;if(c/Math.max(1,n-o.at)*1e3>Xy)return this.stroke=null,!1;const u=Math.abs(r)>=Math.abs(l)?Math.sign(r):2*Math.sign(l);return o.sign&&u===-o.sign&&o.turns++,Object.assign(o,{x:t.clientX,y:t.clientY,at:n,path:o.path+c,sign:u}),o.path<this.size*Jy||!(e||o.turns>0)||(o.path=0,this.owl.gesture("pet",!0)&&(this.onActivity(),e&&n-this.lastPetBuzz>Zy&&(this.lastPetBuzz=n,Ri(8)))),!0}onHead(t){const e=(t.clientX-this.pos.x)/this.size,i=(t.clientY-this.pos.y)/this.size;return e>.15&&e<.85&&i>.04&&i<.52}get size(){return Li(this.viewport())}underAvatar(){const t=this.pos.x+this.size/2,e=this.pos.y+this.size/2;for(const i of document.elementsFromPoint(t,e)){if(!(i instanceof HTMLElement)||this.contains(i))continue;const s=i.closest("[data-row-key]");if(s)return{key:s.dataset.rowKey??null,text:Zo(s,400),el:s,...Number(s.dataset.manaThread)>0?{thread:Number(s.dataset.manaThread)}:{}};const n=i.closest(Ex),o=n?Zo(n,nx):"";return n&&o.length>=2?{key:null,text:o,el:n}:null}return null}setFocus(t){const e=i=>i?`${i.key??i.text}:${i.thread??""}`:"";if(t&&e(t)!==e(this.sitting)){for(const i of this.lines)i.kind==="draft"&&Ce("/api/companion/draft/discard",{id:i.draft.id}),i.kind==="confirm"&&Ce("/api/companion/confirm/discard",{id:i.confirm.id});this.mine="",this.clearReply(),this.lines=[],this.stopConversation()}if(this.sitting?.el?.classList.remove("mana-companion-focus"),this.focusView=null,t){const{pane:i,tab:s,week:n,summary:o,note:r}=this.view();this.focusView={pane:i,tab:s,week:n,summary:o,note:r},t.key?.startsWith("message:")&&(this.focusView={pane:"inbox",summary:"Inbox message",note:null}),t.key?.startsWith("chat:")&&(this.focusView={pane:"workshop",summary:"Workshop conversation",note:null})}this.sitting=t,t?.el.classList.add("mana-companion-focus")}async visit(t){const e=t?.[0];if(!e||this.pointing||this.dragging||Dt())return;const i=await Cc(pc(e),1500);!i||this.pointing||this.dragging||!ss(i,this.viewport())||(this.endCome(!1),this.visiting=i,this.visitTimer&&clearTimeout(this.visitTimer),this.visitTimer=setTimeout(this.endVisitLater,Vo),this.flyNext=!0,this.schedulePlace())}endVisit(){this.visitTimer&&clearTimeout(this.visitTimer),this.visitTimer=null,this.visiting&&(this.visiting=null,this.flyNext=!0,this.schedulePlace())}comeOver(){if(Dt()||this.dragging||this.pointing)return;const t=this.cursor;this.endVisit(),this.coming={near:t&&Date.now()-t.at<dx?{x:t.x,y:t.y}:null},this.comeTimer&&clearTimeout(this.comeTimer),this.comeTimer=setTimeout(this.endComeLater,cx),this.owl?.preload(),this.flyNext=!0,this.schedulePlace()}endCome(t=!0){this.comeTimer&&clearTimeout(this.comeTimer),this.comeTimer=null,this.coming&&(this.coming=null,t&&(this.flyNext=!0,this.schedulePlace()))}flyTo(t){const e=this.owl,i=this.trip;if(Dt()||!e?.canFly())return!1;if(i&&i.to.x===t.x&&i.to.y===t.y)return!0;const s={x:this.pos.x+(i?.off.x??0),y:this.pos.y+(i?.off.y??0)},n=Math.hypot(t.x-s.x,t.y-s.y),o=performance.now();if(!i&&n<ox)return!1;const r={x:s.x-t.x,y:s.y-t.y},l=i?Math.max(o,i.go):o+(e.airborne()?0:ax);return this.trip={to:t,from:r,off:r,lift:Math.min(140,n*.35),go:l,ms:Math.max(yc[0],Math.min(yc[1],n/rx*1e3)),raf:i?.raf??0},i||(e.hold(!0,!0),this.avatarEl?.setAttribute("data-flying","")),this.pos={x:t.x,y:t.y},this.applyTrip(),this.trip.raf||(this.trip.raf=requestAnimationFrame(this.tripStep)),!0}applyTrip(){const t=this.trip;t&&this.avatarEl&&(this.avatarEl.style.transform=`translate(${t.off.x}px, ${t.off.y}px)`)}endTrip(){const t=this.trip;t&&(t.raf&&cancelAnimationFrame(t.raf),this.trip=null,this.arrivedAt=performance.now(),this.avatarEl?.style.removeProperty("transform"),this.avatarEl?.removeAttribute("data-flying"),this.owl?.hold(!1))}cancelTrip(){const t=this.trip;t&&(this.pos={x:this.pos.x+t.off.x,y:this.pos.y+t.off.y},this.endTrip())}async toggleDictation(){if(this.reviewTake){await this.send(this.reviewTake,!0);return}if(this.dictation==="writing")return;if(this.dictation==="listening")return this.finishDictation(!0);if(this.micOpening)return this.cancelDictation();if(this.sending)return;const t=++this.takeGeneration;this.typing=!1,this.historyOpen=!1,this.input?.blur(),_c(document.activeElement)&&document.activeElement.blur(),this.revealAll(),this.stopConversation(),this.lines=this.lines.filter(e=>e.kind!=="error"),this.micOpening=!0,this.open||this.show();try{await this.recorder.start({level:e=>this.avatarEl?.style.setProperty("--mc-level",String(e)),pause:()=>{t===this.takeGeneration&&this.finishDictation(!0)}})}catch{t===this.takeGeneration&&(this.lines=[...this.lines,{kind:"error",text:"I can't hear you: the mic is blocked or unavailable. You can type instead."}],this.playAnimation("surprised"));return}finally{t===this.takeGeneration&&(this.micOpening=!1)}t!==this.takeGeneration||!this.recorder.active||(this.dictation="listening",this.pointerType!=="mouse"&&Ri(10),this.touch(),this.takeTimer=setTimeout(()=>void this.finishDictation(),Gc))}async finishDictation(t=!1){if(this.dictation!=="listening")return;const e=this.takeGeneration;this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="writing",this.avatarEl?.style.removeProperty("--mc-level");const i=this.sttAbort=new AbortController;let s="";try{const n=await this.recorder.stop();if(e!==this.takeGeneration)return;if(n&&"silent"in n){this.lines=[...this.lines,{kind:"error",text:Vc(n.mic)}],this.playAnimation("surprised");return}if(s=n?await Qc(n.wav,i.signal):"",e!==this.takeGeneration)return;s?t||(this.reviewTake=s):this.lines=[...this.lines,{kind:"notice",text:"I didn't catch that. Tap to try again."}]}catch{e===this.takeGeneration&&(this.lines=[...this.lines,{kind:"error",text:"Couldn't hear that clearly. Try again."}],this.playAnimation("surprised"))}finally{e===this.takeGeneration&&(this.sttAbort=null,this.dictation="off",this.touch())}e===this.takeGeneration&&t&&s&&this.send(s,!0)}async cancelDictation(){this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.lastTap=null,this.takeGeneration++,this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.sttAbort?.abort(),this.sttAbort=null,this.micOpening=!1,this.dictation="off",this.avatarEl?.style.removeProperty("--mc-level"),await this.recorder.cancel()}renderDraft(t){const e={del:"Removed: ",add:"Added: ",same:"",gap:""};return a`<div class="mc-draft">
      <p class="mc-draft-label">${t.draft.label}</p>
      <div class="mc-diff">${t.draft.lines.map(i=>i.kind==="gap"?a`<p class="mc-diff-gap" aria-hidden="true">…</p>`:a`<p class="mc-diff-line" data-kind=${i.kind}><span class="mc-sr">${e[i.kind]}</span>${i.text||" "}</p>`)}</div>
      <p class="mc-draft-actions">
        <button type="button" class="mc-apply" ?disabled=${!!t.busy} @click=${()=>void this.applyDraft(t.draft.id)}>Apply</button>
        <button type="button" class="mc-undo" ?disabled=${!!t.busy} @click=${()=>void this.discardDraft(t.draft.id)}>Not now</button>
      </p>
    </div>`}renderNotes(t){const e=t.found.query;return a`<div class="mc-draft" data-kind="notes">
      <p class="mc-draft-label">${t.found.partial?`Nothing has all of “${e}”. These come close:`:`Notes for “${e}”:`}</p>
      <div class="mc-picks">${t.found.hits.map(i=>a`<button type="button" class="mc-pick" ?disabled=${!!t.busy} @click=${()=>void this.pickNote(t.found,i)}>${i.title}</button>`)}</div>
    </div>`}renderConfirm(t){const e=t.confirm;return a`<div class="mc-draft" data-kind="confirm">
      <p class="mc-draft-label">${e.label}</p>
      <p class="mc-confirm-text">${e.text}</p>
      <p class="mc-draft-actions">
        <button type="button" class="mc-apply" ?disabled=${!!t.busy} @click=${()=>void this.confirmNote(e.id)}>${t.busy?e.kind==="publish"?"Publishing…":"Unpublishing…":e.button}</button>
        <button type="button" class="mc-undo" ?disabled=${!!t.busy} @click=${()=>void this.discardConfirm(e.id)}>Not now</button>
      </p>
    </div>`}renderLine(t){if(t.kind==="draft")return this.renderDraft(t);if(t.kind==="notes")return this.renderNotes(t);if(t.kind==="confirm")return this.renderConfirm(t);if(t.kind!=="action")return a`<p class="mc-line" data-kind=${t.kind}><span>${Tc(t.text)}</span></p>`;const e=t.action.ok&&t.action.undoable&&!t.undone&&t.until>Date.now(),i=t.action.ok&&!t.undone&&t.action.url&&/^https:\/\//.test(t.action.url)?t.action.url:null;return a`<p class="mc-line" data-kind=${t.action.ok?"action":"error"}>
      <span>${t.undone??t.action.note}${i?a` <a class="mc-link" href=${i} target="_blank" rel="noopener noreferrer">View post</a>`:d}</span>
      ${e?a`<button type="button" class="mc-undo" @click=${()=>void this.undo(t)}>Undo</button>`:d}
    </p>`}render(){if(!this.owner||this.owlHidden)return d;const t=this.sending?"thinking":this.justActed?"done":this.pointing?"pointing":"idle",e=this.highlight&&Date.now()-this.highlight.at<$c?this.highlight:null,i=Hy({override:this.animationState,dictation:this.dictation,sending:this.sending&&!this.readingReply,reaction:this.reaction,curious:this.rest==="idle"&&!!(this.pointing||this.visiting||this.sitting||e||this.dragging),open:this.open,rest:this.rest}),s=this.pointing&&!this.pointing.el?a`<p class="mc-source">${this.pointing.title}</p>`:d;return a`
      ${this.open||this.pointing?a`
        <div class="mc-bubble" role="dialog" aria-label="Mana" ?data-dragging=${this.dragging} style="left:${this.bubble.x}px;top:${this.bubble.y}px;width:${Go(this.viewport())}px;max-height:${Math.max(80,this.viewport().height-2*K)}px;${this.open?"":"display:none"}"
          @pointerdown=${this.onBubbleDown} @pointermove=${this.onPointerMove} @pointerup=${this.onPointerUp} @pointercancel=${this.onPointerUp} @keydown=${this.touch}>
          ${this.mine&&!this.spoken&&!this.historyOpen?a`<p class="mc-mine">${this.mine}</p>`:d}
          ${s}
          ${this.shown&&!this.historyOpen?a`<p class="mc-reply" aria-live="polite">${Tc(this.reply.slice(0,this.shown).trim(),this.shown<this.reply.length)}</p>`:d}
          ${this.sending&&!this.reply&&!this.slow?a`<p class="mc-status" role="status">${this.status}<span class="mc-dots"></span></p>`:d}
          ${this.slow?a`<p class="mc-line" data-kind="error"><span>${Ee}</span></p>`:d}
          ${this.lines.map(n=>this.renderLine(n))}
          ${this.micOpening||this.dictation!=="off"||this.reviewTake?a`<div class="mc-voice">
            <span role="status">${this.micOpening?"Opening mic…":this.dictation==="listening"?"Listening…":this.reviewTake?"Ready to send":"Thinking…"}</span>
          </div>`:d}
          ${this.historyOpen?a`<section class="mc-history" aria-label="Chat history">
            ${[...this.exchanges,...this.mine?[{mine:this.mine,reply:this.reply}]:[]].map(n=>a`<div class="mc-exchange"><p class="mc-mine">${n.mine}</p><p>${n.reply}</p></div>`)}
          </section>`:d}
          <form class="mc-form" @submit=${this.onSubmit}>
            <textarea class="mc-input" rows="1" enterkeyhint="send" autocomplete="off" maxlength="2000" aria-label="Say something to Mana"
              placeholder="Say something to Mana"
              @input=${this.onInput} @keydown=${this.onInputKey}></textarea>
            <div class="mc-field-actions">
              <button type="submit" class="mc-send" aria-label="Send message" ?disabled=${this.sending}>${Ax}</button>
              <button type="button" class="mc-tool mc-mic" data-state=${this.dictation} aria-label=${this.dictation==="listening"?"Stop and send":this.reviewTake?"Send recording":"Talk to Mana"}
              ?disabled=${this.dictation==="writing"||this.micOpening||this.sending} @click=${()=>void this.toggleDictation()}>${Mx}</button>
            </div>
          </form>
        </div>`:d}
      <button type="button" class="mc-avatar" data-state=${t} data-animation=${i} data-voice=${this.micOpening?"opening":this.dictation} ?data-dragging=${this.dragging} aria-label=${this.dictation==="listening"?"Stop and send":this.micOpening?"Cancel recording":"Type to Mana"} aria-expanded=${this.open?"true":"false"}
        style=${iy({left:`${this.pos.x}px`,top:`${this.pos.y}px`,"--mc-size":`${this.size}px`})} @click=${this.toggle} @contextmenu=${this.onContextMenu}
        @pointerdown=${this.onPointerDown} @pointermove=${this.onPointerMove} @pointerup=${this.onPointerUp} @pointercancel=${this.onPointerUp}
        @pointerenter=${this.onHover}>
        <mana-owl .state=${i} .trigger=${this.reactionTrigger}></mana-owl>
      </button>
    `}};j([v({type:Boolean})],N.prototype,"owner",2);j([v()],N.prototype,"avatar",2);j([v({attribute:"animation-state"})],N.prototype,"animationState",2);j([h()],N.prototype,"reaction",2);j([h()],N.prototype,"reactionTrigger",2);j([h()],N.prototype,"rest",2);j([h()],N.prototype,"open",2);j([h()],N.prototype,"sending",2);j([h()],N.prototype,"mine",2);j([h()],N.prototype,"spoken",2);j([h()],N.prototype,"typing",2);j([h()],N.prototype,"owlHidden",2);j([h()],N.prototype,"reviewTake",2);j([h()],N.prototype,"historyOpen",2);j([h()],N.prototype,"exchanges",2);j([h()],N.prototype,"reply",2);j([h()],N.prototype,"lines",2);j([h()],N.prototype,"slow",2);j([h()],N.prototype,"status",2);j([h()],N.prototype,"pointing",2);j([h()],N.prototype,"pos",2);j([h()],N.prototype,"bubble",2);j([h()],N.prototype,"justActed",2);j([h()],N.prototype,"spot",2);j([h()],N.prototype,"dragging",2);j([h()],N.prototype,"visiting",2);j([h()],N.prototype,"sitting",2);j([h()],N.prototype,"shown",2);j([h()],N.prototype,"highlight",2);j([V(".mc-input")],N.prototype,"input",2);j([V(".mc-bubble")],N.prototype,"bubbleEl",2);j([V("mana-owl")],N.prototype,"owl",2);j([h()],N.prototype,"dictation",2);j([h()],N.prototype,"micOpening",2);j([V(".mc-avatar")],N.prototype,"avatarEl",2);N=j([$("mana-companion")],N);function Tc(t,e=!1){return(e&&(t.match(/\*/g)?.length??0)%2?`${t}*`:t).split(/\*([^*\n]+)\*/g).map((s,n)=>n%2?a`<em>${s}</em>`:s)}function Cc(t,e){const i=()=>{const s=document.querySelector(`[data-row-key="${CSS.escape(t)}"]`);return s&&s.getClientRects().length?s:null};return new Promise(s=>{const n=performance.now(),o=()=>{const r=i();r||performance.now()-n>e?s(r):requestAnimationFrame(o)};o()})}function Ec(){try{const t=localStorage.getItem(vh);return t==="ideas"||t==="goals"?t:"week"}catch{return"week"}}function Dc(){try{return localStorage.getItem("cockpit.shopping_tab")==="buy"?"buy":"grocery"}catch{return"grocery"}}function Pc(t){Ce("/api/companion/fast",{...t,ms:Math.round(t.ms)})}async function Ac(t,e,i){try{const s=await fetch(e,{method:t,...i===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(i)},signal:AbortSignal.timeout?.(bh)});return s.ok?await s.json().catch(()=>({})):null}catch{return null}}async function en(){const t=[];window.dispatchEvent(new CustomEvent("mana:notes-settle",{detail:{wait:e=>{t.push(e)}}})),t.length&&await Promise.race([Promise.allSettled(t),new Promise(e=>setTimeout(e,3e3))])}function xh(t,e,i=null){if(i){try{localStorage.setItem(vh,i)}catch{}document.querySelector(`planner-tabs [data-planner-tab="${i}"]`)?.click()}t.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:e},bubbles:!0,composed:!0}));const s=m.getState();s.rightPaneMode!==e&&s.setRightPaneMode(e)}async function Mc(t,e){const i=()=>{let n=!1;return window.dispatchEvent(new CustomEvent("mana:open-note",{detail:{file:t,ack:()=>{n=!0}}})),n};if(xh(e,"canvas"),i())return!0;const s=performance.now();return new Promise(n=>{const o=()=>{i()?n(!0):performance.now()-s>4e3?n(!1):setTimeout(o,100)};setTimeout(o,50)})}function sn(t,e){window.dispatchEvent(new CustomEvent("mana:note-changed",{detail:{file:t,change:e}}))}function Zo(t,e){return(t.innerText||t.textContent||"").replace(/\s+/g," ").trim().slice(0,e)}function _c(t){return t?t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement?!0:t instanceof HTMLElement&&t.isContentEditable:!1}function ss(t,e){if(!t?.isConnected||!t.getClientRects().length)return null;const i=t.getBoundingClientRect();return i.bottom>0&&i.top<e.height?i:null}function Dt(){return!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}function Ri(t){try{navigator.vibrate?.(t)}catch{}}function _x(){try{const t=JSON.parse(localStorage.getItem(yh)||"null");if(!t||typeof t!="object")return{};const e=s=>!!s&&Number.isFinite(s.xr)&&Number.isFinite(s.yr);if(e(t))return{"*":{xr:t.xr,yr:t.yr}};const i={};for(const[s,n]of Object.entries(t))(n==="home"||e(n))&&(i[s]=n==="home"?n:{xr:n.xr,yr:n.yr});return i}catch{return{}}}function Ic(t,e){const i=t[e]??t["*"];return i&&i!=="home"?i:null}function Ix(t){try{localStorage.setItem(yh,JSON.stringify(t))}catch{}}async function nn(t,e){e.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:"grocery"},bubbles:!0,composed:!0}));const i=()=>{let o=!1;return window.dispatchEvent(new CustomEvent("mana:shopping-changed",{detail:{...t,ack:()=>{o=!0}}})),o};if(i())return;const s=m.getState();s.rightPaneMode!=="grocery"&&s.setRightPaneMode("grocery");const n=performance.now();await new Promise(o=>{const r=()=>{i()||performance.now()-n>4e3?o():setTimeout(r,100)};setTimeout(r,50)})}function Ox(t){const{anchor:e}=t,i=document.createElement("div");i.className="fixed z-[1000] rounded-2xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",i.style.fontFamily=getComputedStyle(e).fontFamily,i.style.width=`${Math.min(320,window.innerWidth-16)}px`,i.setAttribute("role","menu"),i.setAttribute("aria-label","Switch app"),document.body.appendChild(i);let s=!1;const n=(b=!1)=>{s||(s=!0,document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",u,!0),window.removeEventListener("scroll",r,!0),window.removeEventListener("resize",l),ut(d,i),i.remove(),t.onClose(),b&&e.isConnected&&e.focus({preventScroll:!0}))},o=b=>{!b.composedPath().includes(i)&&!b.composedPath().includes(e)&&n()},r=b=>{(!(b.target instanceof Node)||!i.contains(b.target))&&n()},l=()=>n(),c=()=>[...i.querySelectorAll("a")],u=b=>{if(b.key==="Escape")b.preventDefault(),b.stopPropagation(),n(!0);else if(b.key==="Tab")n(!0);else if(["ArrowDown","ArrowUp","Home","End"].includes(b.key)&&i.contains(document.activeElement)){b.preventDefault();const y=c(),x=y.indexOf(document.activeElement);y[b.key==="Home"?0:b.key==="End"?y.length-1:(x+(b.key==="ArrowUp"?-1:1)+y.length)%y.length]?.focus()}};ut(a`${t.entries.map(b=>a`
    <a role="menuitem" href=${b.href} target=${b.external?"_blank":d} rel=${b.external?"noopener":d}
      aria-current=${b.current?"page":d}
      class="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-hover focus-visible:bg-hover outline-none ${b.current?"text-ink font-semibold bg-active":""}"
      @click=${()=>{t.onSelect(b),n()}}>
      <sc-icon name="lucide-${b.icon}" class="w-5 h-5 shrink-0"></sc-icon>
      <span class="flex-1">${b.label}</span>
      ${b.current?a`<sc-icon name="lucide-check" class="w-4 h-4"></sc-icon>`:d}
    </a>`)} `,i);const p=e.getBoundingClientRect(),g=i.getBoundingClientRect();i.style.maxHeight=`${Math.max(48,window.innerHeight-p.bottom-16)}px`,i.style.left=`${Math.max(8,Math.min(p.left,window.innerWidth-g.width-8))}px`,i.style.top=`${Math.min(p.bottom+6,window.innerHeight-56)}px`,document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",u,!0),window.addEventListener("scroll",r,!0),window.addEventListener("resize",l);const f=i.querySelector('[aria-current="page"]')||c()[0];return f&&(i.scrollTop=Math.max(0,f.offsetTop-(i.clientHeight-f.offsetHeight)/2),f.focus({preventScroll:!0})),()=>n()}var Lx=Object.defineProperty,Rx=Object.getOwnPropertyDescriptor,nt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Rx(e,i):e,o=t.length-1,r;o>=0;o--)(r=t[o])&&(n=(s?r(e,i,n):r(n))||n);return s&&n&&Lx(e,i,n),n};const on=[{key:"about",label:"About Serdar",icon:"info"},{key:"goals",label:"Goals",icon:"target"},{key:"grocery",label:"Shopping",icon:"shopping-cart"},{key:"finance",label:"Finance",icon:"wallet"},{key:"circle",label:"Circles",icon:"circle"},{key:"learn",label:"Learn",icon:"graduation-cap"},{key:"been-to",label:"Been to",icon:"globe"},{key:"quran",label:"Quran",icon:"book"},{key:"books",label:"Books",icon:"library"},{key:"lapbook",label:"Lap Book",icon:"baby"},{key:"office",label:"Projects",icon:"briefcase",ownerOnly:!0},{key:"publisher",label:"Publisher",icon:"megaphone",ownerOnly:!0},{key:"whatsapp",label:"ManaMeet",icon:"messages-square",ownerOnly:!0},{key:"newsroom",label:"The office",icon:"newspaper",ownerOnly:!0},{key:"canvas",label:"Blog",icon:"file-text"},{key:"members",label:"Members",icon:"users",ownerOnly:!0},{key:"notify",label:"Notifications",icon:"bell"},{key:"tools",label:"Tools",icon:"layout-grid"}],_t={about:"personal","been-to":"personal",quran:"personal",books:"personal",lapbook:"personal",goals:"personal",grocery:"personal",finance:"personal",circle:"personal",learn:"personal",office:"studio",publisher:"studio",newsroom:"studio",canvas:"personal",whatsapp:"personal",members:"workspace",notify:"workspace",tools:"workspace",inbox:"personal",settings:"workspace","visitor-chat":"personal"},ns=[["auto","sunrise","Auto"],["light","sun","Light"],["dark","moon","Dark"]],Oc=new Set(["members","notify","office"]),Lc={about:"var(--nsc-orange)","been-to":"var(--nsc-teal)",quran:"var(--nsc-green)",books:"var(--nsc-green)",lapbook:"var(--nsc-orange)",goals:"#3b82f6",grocery:"#3b82f6",finance:"#3b82f6",circle:"#3b82f6",learn:"#3b82f6",office:"#f43f5e",publisher:"#f43f5e",newsroom:"#f43f5e",canvas:"#f43f5e",whatsapp:"#f43f5e",members:"#10b981",notify:"#10b981",inbox:"#3b82f6",tools:"var(--ink)",settings:"var(--ink)","visitor-chat":"var(--nsc-orange)"};let O=class extends C{constructor(){super(...arguments),this.theme="light",this.themeMode="auto",this.themeTimer=null,this.menuOpen=!1,this.toolSwitcherOpen=!1,this.accountPortal=null,this.accountAnchor=null,this.accountUp=!1,this.navTooltip=null,this.navTooltipAnchor=null,this.showNavTooltip=t=>{if(t instanceof PointerEvent&&t.pointerType!=="mouse")return;const e=t.target.closest("button");if(!e?.closest(".mana-sidebar.is-collapsed")||this.menuOpen)return;const i=e.getAttribute("aria-label");if(!i||this.navTooltipAnchor===e)return;this.hideNavTooltip();const s=document.createElement("div");s.id="mana-nav-tooltip",s.className="mana-nav-tooltip",s.setAttribute("role","tooltip"),s.textContent=i,document.body.appendChild(s),this.navTooltip=s,this.navTooltipAnchor=e,e.setAttribute("aria-describedby",`${e.getAttribute("aria-describedby")||""} ${s.id}`.trim());const n=e.getBoundingClientRect(),o=s.getBoundingClientRect();s.style.left=`${Math.max(8,Math.min(n.right+8,window.innerWidth-o.width-8))}px`,s.style.top=`${Math.max(8,Math.min(n.top+(n.height-o.height)/2,window.innerHeight-o.height-8))}px`},this.leaveNavTooltip=t=>{t.relatedTarget instanceof Node&&this.navTooltipAnchor?.contains(t.relatedTarget)||this.hideNavTooltip()},this.hideNavTooltip=()=>{if(this.navTooltipAnchor){const t=(this.navTooltipAnchor.getAttribute("aria-describedby")||"").split(/\s+/).filter(e=>e&&e!=="mana-nav-tooltip");t.length?this.navTooltipAnchor.setAttribute("aria-describedby",t.join(" ")):this.navTooltipAnchor.removeAttribute("aria-describedby")}this.navTooltip?.remove(),this.navTooltip=null,this.navTooltipAnchor=null},this.closeAccount=()=>{this.menuOpen=!1,this.accountPortal&&(ut(d,this.accountPortal),this.accountPortal.remove(),this.accountPortal=null)},this.onShellKey=t=>{if((t.metaKey||t.ctrlKey)&&(t.key==="k"||t.key==="K")){t.preventDefault(),this.searchOpen=!this.searchOpen;return}const e=Ke(m.getState().settings?.[oa])??Ke(na);if(!t.repeat&&Ua(e,t)){t.preventDefault(),this.toggleChat();return}if(t.key==="Escape"){if(this.hideNavTooltip(),this.drawerOpen){this.drawerOpen=!1;return}this.menuOpen&&(this.closeAccount(),this.accountAnchor?.focus())}},this.onAccountOutside=t=>{this.menuOpen&&!t.composedPath().includes(this.accountAnchor)&&!t.composedPath().includes(this.accountPortal)&&this.closeAccount()},this.railCollapsed=localStorage.getItem("cockpit.rail_collapsed")==="1",this.searchOpen=!1,this.drawerOpen=!1,this.sidebarWidth=O.loadSidebarWidth(),this.mobileTab="ops",this.navOrder=O.loadNavOrder(),this.navDragKey=null,this.navDragOverKey=null,this.navDragPos=null,this.navDragAxis="y",this.navPress=null,this.navLive=null,this.justNavDragged=!1,this.pinHover=null,this.orderedNavKeys=[],this.me=null,this.toolRoute=Qi(location.hash),this.owlPosition=O.loadOwlPosition(),this.owlDrag=null,this.owlDragged=!1,this.chatBox=qa(window.innerHeight),this.chatQuery="",this.boxDrag=null,this.unreadReply=!1,this.openedPane=null,this.cacheOpenId=0,this.paneEpoch=0,this.onCacheStale=t=>{t.detail?.openId!==this.cacheOpenId||!this.openedPane||(this.cacheOpenId=Sr(this.openedPane),this.paneEpoch++)},this.onAgentFollow=t=>{t.detail?.stay||this.standaloneTool&&this.standaloneTool!=="goals"||m.getState().rightPaneMode!=="goals"&&this.setRightPaneMode("goals")},this.onShowApp=()=>{this.mobileTab="ops"},this.onHashChange=()=>{if(this.dismissSwitcher?.(),this.toolRoute=Qi(location.hash),this.toolRoute){const t=m.getState();t.rightPaneMode!==this.toolRoute.mode&&t.setRightPaneMode(this.toolRoute.mode),this.mobileTab="ops"}},this.rowNav=new Uh(this,{selector:"[data-row-key]",getKey:()=>m.getState().focusedRowKey,setKey:t=>m.getState().setFocusedRowKey(t),onToggle:t=>{const[e,i]=t.split(":"),s=Number(i);if(!Number.isFinite(s))return;const n=m.getState();if(e==="kr"){const o=n.goals.flatMap(r=>r.keyResults??[]).find(r=>r.id===s);o&&n.updateKeyResult(s,{done:!o.done})}else if(e==="commit"){const o=n.commitments.find(r=>r.id===s);o&&n.updateCommitment(s,{done:!o.done})}}}),this.onVisible=()=>{if(document.visibilityState==="hidden")return;const t=m.getState();t.loadThreads(),t.currentThreadId!=null&&t.loadMessages(t.currentThreadId),t.loadGoals(),t.loadCommitments(),t.loadNotifications()},this.onWindowResize=()=>{this.requestUpdate()},this.toggleChatList=()=>{this.chatBox=fu(Pe(this.chatBox,window.innerWidth,window.innerHeight),window.innerWidth,window.innerHeight),this.chatBox.list||(this.chatQuery=""),this.saveBox()},this.opsScroll={},this.opsEl=null,this.onOpsScroll=()=>{this.opsEl&&this.renderedOpsMode&&(this.opsScroll[this.renderedOpsMode]=this.opsEl.scrollTop)},this.onSettingsClose=()=>{if(m.getState().rightPaneMode==="settings"){if(history.state?.settingsFrom){history.back();return}this.setRightPaneMode(this.toolRoute?.fromTools?"tools":"goals")}},this.onOpenSettings=t=>{this.openSettings(t.detail?.fromTools??!1)},this.onBoxPointerDown=(t,e)=>{if(!(t.button!==0||this.chatBox.mode!=="open")&&!(!e&&t.composedPath().some(i=>i instanceof Element&&i.matches("button, a, input, textarea, select, [role=button], [contenteditable], [role=menu]")))){t.preventDefault();try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}this.boxDrag={x:t.clientX,y:t.clientY,start:Pe(this.chatBox,window.innerWidth,window.innerHeight),edge:e},window.addEventListener("pointermove",this.onBoxPointerMove),window.addEventListener("pointerup",this.onBoxPointerUp),window.addEventListener("pointercancel",this.onBoxPointerUp),document.body.classList.add("mana-dragging-chat"),document.body.style.userSelect="none"}},this.onBoxPointerMove=t=>{const e=this.boxDrag;if(!e)return;const i=t.clientX-e.x,s=t.clientY-e.y;this.chatBox=e.edge?pu(e.start,e.edge,i,s,window.innerWidth,window.innerHeight):uu(e.start,i,s,window.innerWidth,window.innerHeight)},this.onBoxPointerUp=()=>{this.boxDrag=null,window.removeEventListener("pointermove",this.onBoxPointerMove),window.removeEventListener("pointerup",this.onBoxPointerUp),window.removeEventListener("pointercancel",this.onBoxPointerUp),document.body.classList.remove("mana-dragging-chat"),document.body.style.userSelect="",this.saveBox()},this.onOwlPointerDown=t=>{if(t.button!==0||!t.isPrimary)return;const e=t.currentTarget,i=e.getBoundingClientRect();this.owlDragged=!1,this.owlDrag={id:t.pointerId,x:t.clientX,y:t.clientY,dx:t.clientX-i.left,dy:t.clientY-i.top},e.setPointerCapture(t.pointerId)},this.onOwlPointerMove=t=>{const e=this.owlDrag;if(!e||e.id!==t.pointerId||!e.position&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<5)return;const i=t.currentTarget,s=i.parentElement.getBoundingClientRect(),n=(l,c)=>Math.max(0,Math.min(1,(l-8)/Math.max(1,c-16))),o=n(t.clientX-s.left-e.dx,s.width-i.offsetWidth),r=n(t.clientY-s.top-e.dy,s.height-i.offsetHeight);e.position={x:o,y:r},i.style.setProperty("--owl-x",String(o)),i.style.setProperty("--owl-y",String(r)),i.classList.add("is-positioned","is-dragging")},this.onOwlPointerEnd=t=>{const e=this.owlDrag;if(!e||e.id!==t.pointerId)return;this.owlDrag=null;const i=t.currentTarget;if(i.classList.remove("is-dragging"),!!e.position)if(this.owlDragged=!0,t.type==="pointerup"){this.owlPosition=e.position;try{localStorage.setItem(O.OWL_KEY,JSON.stringify(e.position))}catch{}}else i.classList.toggle("is-positioned",!!this.owlPosition),i.style.cssText=this.owlPosition?`--owl-x:${this.owlPosition.x};--owl-y:${this.owlPosition.y}`:""},this.onThreadOpen=async t=>{this.drawerOpen=!1;const{id:e}=t.detail;await this.revealChat(),await m.getState().selectThread(e)},this.onRevealChat=()=>{this.revealChat()},this.onSidebarResizeDown=t=>{t.preventDefault();const e=t.clientX,i=this.sidebarWidth,s=o=>{this.sidebarWidth=Math.max(O.SIDEBAR_MIN,Math.min(O.SIDEBAR_MAX,i+o.clientX-e))},n=()=>{window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",n),window.removeEventListener("pointercancel",n),document.body.style.userSelect="",document.body.style.cursor="";try{localStorage.setItem("cockpit.sidebar_width",String(this.sidebarWidth))}catch{}};document.body.style.userSelect="none",document.body.style.cursor="col-resize",window.addEventListener("pointermove",s),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n)},this.toggleRail=()=>{this.railCollapsed=!this.railCollapsed;try{localStorage.setItem("cockpit.rail_collapsed",this.railCollapsed?"1":"0")}catch{}},this.showToolSwitcher=t=>{if(this.toolSwitcherOpen){this.dismissSwitcher?.();return}this.closeAccount();const e=m.getState().rightPaneMode;this.toolSwitcherOpen=!0,this.dismissSwitcher=Ox({anchor:t.currentTarget,entries:m.getState().tools.filter(i=>i.type!=="view"||i.panel).map(i=>{const s=qc(i);return{label:i.label||i.name,icon:i.icon||"layout-grid",href:s||i.target,external:!s,current:this.mobileTab!=="chat"&&i.name===e}}),onSelect:i=>{i.external||(this.mobileTab="ops")},onClose:()=>{this.toolSwitcherOpen=!1,this.dismissSwitcher=void 0}})},this.onNavPointerDown=(t,e,i)=>{t.pointerType==="mouse"&&t.button!==0||(this.navPress={key:e,axis:i,x:t.clientX,y:t.clientY,start:t},window.addEventListener("pointermove",this.onNavPointerMove),window.addEventListener("pointerup",this.onNavPointerUp))},this.onNavPointerMove=t=>{if(this.navPress){if(!this.navDragKey){const e=this.navPress.axis==="y"?Math.abs(t.clientY-this.navPress.y):Math.abs(t.clientX-this.navPress.x),i=this.navPress.axis==="y"?Math.abs(t.clientX-this.navPress.x):Math.abs(t.clientY-this.navPress.y);(e>6&&e>=i||t.pointerType==="mouse"&&Math.hypot(e,i)>6)&&this.startNavDrag(t);return}this.onNavDragMove(t)}},this.onNavPointerUp=()=>{window.removeEventListener("pointermove",this.onNavPointerMove),window.removeEventListener("pointerup",this.onNavPointerUp),this.navPress=null,this.navDragKey&&(this.justNavDragged=!0,this.endNavDrag(),setTimeout(()=>{this.justNavDragged=!1},50))},this.onPinHover=t=>{const e=t.detail;if(!e||!(e.name in _t)){this.pinHover&&(this.pinHover=null);return}const i=this.pinSlot(e.name,e.y);this.pinHover?.key===e.name&&this.pinHover.over===i.over&&this.pinHover.pos===i.pos||(this.pinHover={key:e.name,...i})},this.onPinDrop=t=>{const e=t.detail;if(this.pinHover=null,!e||!(e.name in _t))return;const{over:i,pos:s}=this.pinSlot(e.name,e.y),n=this.orderedNavKeys.filter(r=>r!==e.name),o=i?n.indexOf(i)+(s==="after"?1:0):n.length;n.splice(o<0?n.length:o,0,e.name),this.saveNavOrder(n),this.placeTool(e.name,"cockpit")}}static loadSidebarWidth(){const t=Number(localStorage.getItem("cockpit.sidebar_width"));return Number.isFinite(t)&&t>0?Math.max(O.SIDEBAR_MIN,Math.min(O.SIDEBAR_MAX,t)):240}static loadNavOrder(){try{const t=JSON.parse(localStorage.getItem("cockpit.nav_order")||"[]");return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}catch{return[]}}get standaloneTool(){return this.toolRoute?.standalone?this.toolRoute.mode:null}static loadOwlPosition(){try{const t=JSON.parse(localStorage.getItem(O.OWL_KEY)??"null");if(t&&[t.x,t.y].every(e=>Number.isFinite(e)&&e>=0&&e<=1))return t}catch{}return null}connectedCallback(){super.connectedCallback();const t=m.getState();this.toolRoute&&t.setRightPaneMode(this.toolRoute.mode),t.loadSettings().then(()=>this.applyTheme()),t.loadThreads(),t.loadTools(),t.loadNotifications(),this.notifTimer=setInterval(()=>void m.getState().loadNotifications(),6e4),this.fetchNavOrder(),fetch("/api/me").then(e=>e.ok?e.json():null).then(e=>{e&&(this.me=e),e?.env==="dev"&&tt(()=>import("./dev-marker-JvOCqt4R.js"),[]).then(i=>i.showDevMarker())}).catch(()=>{}),this.unsubSettings=H(this,m,e=>e.settings),this.unsubRightPaneMode=m.subscribe((e,i)=>{if(e.rightPaneMode!==i.rightPaneMode){if(this.toolRoute?.mode!==e.rightPaneMode){const s=Ls(e.rightPaneMode);location.hash!==s&&history.pushState(null,"",s),this.toolRoute=Qi(s)}this.requestUpdate()}}),this.unsubTools=H(this,m,e=>e.tools),this.unsubNotif=H(this,m,e=>e.notificationsUnread),this.unsubMessages=m.subscribe((e,i)=>{if(e.messages===i.messages)return;const s=e.currentThreadId===i.currentThreadId&&i.messages.length>0&&e.messages.length>i.messages.length,n=window.matchMedia("(min-width: 1024px)").matches?this.chatMinimized:this.mobileTab!=="chat";s&&n&&e.messages.at(-1)?.role==="mentor"&&(this.unreadReply=!0),this.requestUpdate()}),window.addEventListener("settings-close",this.onSettingsClose),window.addEventListener(mn,this.onPinHover),window.addEventListener(sa,this.onOpenSettings),window.addEventListener(ia,this.onPinDrop),document.addEventListener("keydown",this.onShellKey),document.addEventListener("mana-reveal-chat",this.onRevealChat),document.addEventListener("pointerdown",this.onAccountOutside),document.addEventListener("scroll",this.closeAccount,!0),window.addEventListener("resize",this.closeAccount),document.addEventListener("scroll",this.hideNavTooltip,!0),window.addEventListener("resize",this.hideNavTooltip),this.chatBox=this.loadBox(),window.addEventListener("resize",this.onWindowResize),document.addEventListener("visibilitychange",this.onVisible),window.addEventListener("focus",this.onVisible),window.addEventListener("hashchange",this.onHashChange),document.addEventListener("mana-show-app",this.onShowApp),document.addEventListener("mana-agent-follow",this.onAgentFollow),window.addEventListener("mana-cache-stale",this.onCacheStale)}canOpenPane(t){const e=this.me?.role==="owner";return Oc.has(t)?!1:Hh(t,e)&&(!m.getState().tools.find(i=>i.name===t)?.ownerOnly||e)}disconnectedCallback(){super.disconnectedCallback(),this.themeTimer&&clearTimeout(this.themeTimer),this.unsubSettings?.(),this.unsubRightPaneMode?.(),this.unsubTools?.(),this.unsubNotif?.(),this.unsubMessages?.(),this.notifTimer&&clearInterval(this.notifTimer),Xv(),document.removeEventListener("mana-show-app",this.onShowApp),document.removeEventListener("mana-agent-follow",this.onAgentFollow),window.removeEventListener("mana-cache-stale",this.onCacheStale),window.removeEventListener("settings-close",this.onSettingsClose),window.removeEventListener(mn,this.onPinHover),window.removeEventListener(sa,this.onOpenSettings),window.removeEventListener(ia,this.onPinDrop),document.removeEventListener("keydown",this.onShellKey),document.removeEventListener("mana-reveal-chat",this.onRevealChat),document.removeEventListener("pointerdown",this.onAccountOutside),document.removeEventListener("scroll",this.closeAccount,!0),window.removeEventListener("resize",this.closeAccount),document.removeEventListener("scroll",this.hideNavTooltip,!0),window.removeEventListener("resize",this.hideNavTooltip),window.removeEventListener("resize",this.onWindowResize),this.hideNavTooltip(),this.closeAccount(),this.dismissSwitcher?.(),document.removeEventListener("visibilitychange",this.onVisible),window.removeEventListener("focus",this.onVisible),window.removeEventListener("hashchange",this.onHashChange),this.boxDrag&&this.onBoxPointerUp(),this.opsEl?.removeEventListener("scroll",this.onOpsScroll)}updated(){this.applyTheme(),this.restoreOpsScroll(),this.menuOpen&&this.paintAccountMenu(),(!this.railCollapsed||!this.navTooltipAnchor?.isConnected)&&this.hideNavTooltip()}get chatMinimized(){return this.chatBox.mode==="min"}loadBox(){let t=null,e="min";try{t=localStorage.getItem(O.BOX_KEY),Number(localStorage.getItem(O.OLD_SPLIT_KEY)??"50")<=0&&(e="min")}catch{}return gu(t,window.innerHeight,e)}saveBox(){try{localStorage.setItem(O.BOX_KEY,JSON.stringify(this.chatBox))}catch{}}willUpdate(){const t=window.matchMedia("(min-width: 1024px)").matches;this.unreadReply&&(t?!this.chatMinimized:this.mobileTab==="chat")&&(this.unreadReply=!1)}setChatMode(t){t!=="min"&&(this.unreadReply=!1),this.chatBox={...this.chatBox,mode:t},this.saveBox(),t!=="min"&&this.focusComposer()}async focusComposer(){await this.updateComplete,this.querySelector(".mana-chat-card chat-composer textarea, .wa-assistant:not([hidden]) chat-composer textarea")?.focus()}toggleChat(){if(m.getState().settings["cockpit.chat_hidden"]!=="1"){if(this.querySelector("whatsapp-loader")?.assistant){this.revealChat().then(()=>this.focusComposer());return}if(window.innerWidth<1024){this.mobileTab=this.mobileTab==="chat"?"ops":"chat",this.mobileTab==="chat"&&this.focusComposer();return}this.setChatMode(this.chatMinimized?"open":"min")}}ensureOpsListener(){const t=this.querySelector("#ops-scroll");return t===this.opsEl?!1:(this.opsEl?.removeEventListener("scroll",this.onOpsScroll),this.opsEl=t,this.opsEl?.addEventListener("scroll",this.onOpsScroll,{passive:!0}),!0)}restoreOpsScroll(){const t=this.ensureOpsListener(),e=m.getState().rightPaneMode;if(e===this.renderedOpsMode&&!t)return;this.renderedOpsMode=e;const i=this.opsEl;if(!i)return;const s=this.opsScroll[e]??0;i.scrollTop=s,requestAnimationFrame(()=>{this.opsEl===i&&(i.scrollTop=s)})}applyTheme(){const t=(()=>{try{return localStorage.getItem("cockpit.theme")}catch{return null}})(),e=m.getState().settings[De]??t??yu(),i=e==="dark"?"dark":e==="light"?"light":"auto",s=Pu(i),n=s?"dark":"light";i!==this.themeMode&&(this.themeMode=i),n!==this.theme&&(this.theme=n),document.documentElement.dataset.theme=n;try{localStorage.setItem(De,i),localStorage.setItem(bu,s?"1":"0")}catch{}if(this.themeTimer&&(clearTimeout(this.themeTimer),this.themeTimer=null),i==="auto"){const o=Au(),r=o?Math.min(Math.max(o.getTime()-Date.now()+1e3,1e3),360*60*1e3):3600*1e3;this.themeTimer=setTimeout(()=>this.applyTheme(),r)}}openSettings(t=!1){this.closeAccount(),this.dismissSwitcher?.(),this.mobileTab="ops";const e=m.getState().rightPaneMode;if(e==="settings")return;const i=t?"#/tools/settings":Ls("settings");history.pushState({settingsFrom:e},"",i),this.toolRoute=Qi(i),m.getState().setRightPaneMode("settings")}onVoiceClick(){document.dispatchEvent(new CustomEvent("voice-toggle",{bubbles:!0,composed:!0}))}onChatDragOver(t){!t.dataTransfer||!Array.from(t.dataTransfer.items).some(i=>i.kind==="file")||(t.preventDefault(),t.dataTransfer.dropEffect="copy")}onChatDrop(t){const e=Array.from(t.dataTransfer?.files??[]).filter(i=>i.type.startsWith("image/")||i.type==="application/pdf"||/\.(xlsx|xls|csv|pdf|png|jpe?g|gif|webp|heic)$/i.test(i.name));e.length&&(t.preventDefault(),document.dispatchEvent(new CustomEvent("chat-attach",{detail:{files:e},bubbles:!0,composed:!0})))}setThemeMode(t){try{localStorage.setItem(De,t)}catch{}m.getState().setSetting(De,t),this.themeMode=t,this.applyTheme()}renderRightPaneContent(t,e=!1){switch(t){case"goals":return a`
          <div class="w-full flex flex-col flex-1">
            <div class="goals-workspace mana-card overflow-clip flex-1 flex flex-col">
              <goals-metrics></goals-metrics>
              <planner-tabs .showMeetings=${this.me?.role==="owner"}></planner-tabs>
            </div>
          </div>
        `;case"canvas":return a`<companion-workspace class="flex flex-col flex-1 min-h-0"></companion-workspace>`;case"grocery":return a`<grocery-section class="flex flex-col flex-1 min-h-0"></grocery-section>`;case"office":return a`<office-section class="flex flex-col flex-1 min-h-0"></office-section>`;case"inbox":return a`<office-section class="flex flex-col flex-1 min-h-0"></office-section>`;case"finance":case"circle":return tt(()=>import("./demo-example-gate-C3f9Icne.js"),__vite__mapDeps([35,7,8,36,0,1,5,6,37,9,10])),a`<demo-example-gate class="flex flex-col flex-1 min-h-0" tool=${t}></demo-example-gate>`;case"about":return a`<about-loader class="flex flex-col flex-1 min-h-0"></about-loader>`;case"been-to":return a`<been-to-loader class="flex flex-col flex-1 min-h-0"></been-to-loader>`;case"books":return a`<books-loader class="flex flex-col flex-1 min-h-0"></books-loader>`;case"lapbook":return a`<lapbook-loader class="flex flex-col flex-1 min-h-0"></lapbook-loader>`;case"visitor-chat":return a`<visitor-chat-loader class="flex flex-col flex-1 min-h-0"></visitor-chat-loader>`;case"quran":return a`<quran-loader class="flex flex-col flex-1 min-h-0"></quran-loader>`;case"learn":return a`<learn-section class="flex flex-col flex-1 min-h-0"></learn-section>`;case"members":return a`<members-section class="flex flex-col flex-1 min-h-0"></members-section>`;case"publisher":return a`<publisher-section class="flex flex-col flex-1 min-h-0"
></publisher-section>`;case"newsroom":return a`<newsroom-loader class="flex flex-col flex-1 min-h-0"></newsroom-loader>`;case"whatsapp":return a`<whatsapp-loader class="flex flex-col flex-1 min-h-0" .assistant=${e}></whatsapp-loader>`;case"tools":return a`<tools-launcher class="flex flex-col flex-1 min-h-0"></tools-launcher>`;case"notify":return a`<notifications-section class="flex flex-col flex-1 min-h-0"></notifications-section>`;case"settings":return a`<settings-page class="flex flex-col flex-1 min-h-0"></settings-page>`}}async revealChat(){const t=this.querySelector("whatsapp-loader");if(t?.assistant){this.mobileTab="ops",this.unreadReply=!1,await t.openAssistant();return}this.mobileTab="chat",await this.updateComplete,this.chatMinimized&&this.setChatMode("open"),await this.updateComplete}onNavContextMenu(t,e){const i=m.getState().tools.find(s=>s.name===e);!i||e==="tools"||(t.preventDefault(),Wc({label:i.label||i.name,pinned:!0,anchor:t.currentTarget,position:{x:t.clientX,y:t.clientY},onToggle:()=>m.getState().setToolPlacement(i.name,"standalone"),onClose:()=>{}}))}toggleAccount(t,e){if(this.menuOpen){this.closeAccount();return}this.accountAnchor=t.currentTarget,this.accountUp=e,this.menuOpen=!0,this.paintAccountMenu(),this.accountPortal?.querySelector("button")?.focus()}paintAccountMenu(){if(!this.accountAnchor)return;this.accountPortal||(this.accountPortal=document.createElement("div"),this.accountPortal.className="mana-account-menu",document.body.appendChild(this.accountPortal));const t=this.accountAnchor.getBoundingClientRect(),e=Math.min(224,window.innerWidth-16);ut(a`
      <button type="button" role="menuitem" class="mana-account-settings" @click=${()=>this.openSettings()}>
        <sc-icon name="lucide-settings"></sc-icon>Settings
      </button>
      <div class="mana-appearance-label">Appearance</div>
      ${this.renderAppearance()}`,this.accountPortal),this.accountPortal.setAttribute("role","menu"),this.accountPortal.setAttribute("aria-label","Account");const i=this.accountPortal.getBoundingClientRect().height;this.accountPortal.style.width=`${e}px`,this.accountPortal.style.left=`${Math.max(8,Math.min(t.left,window.innerWidth-e-8))}px`,this.accountPortal.style.top=`${Math.max(8,Math.min(this.accountUp?t.top-i-8:t.bottom+8,window.innerHeight-i-8))}px`}renderAppearance(t=""){return a`<div class="mana-appearance ${t}" role="radiogroup" aria-label="Appearance">
      ${ns.map(([e,i,s])=>a`
        <button type="button" role="radio" aria-checked=${this.themeMode===e} aria-label=${s}
          @click=${()=>this.setThemeMode(e)}>
          <sc-icon name="lucide-${i}"></sc-icon><span>${s}</span>
        </button>`)}
    </div>`}renderAccount(t=!1,e=!1){{if(e)return this.renderAppearance("is-sidebar");const i=ns.findIndex(([r])=>r===this.themeMode),[,s,n]=ns[i],o=ns[(i+1)%ns.length];return a`<button type="button" class="mana-appearance-cycle" aria-label=${`Appearance: ${n}. Switch to ${o[2]}`} title=${`Appearance: ${n}`}
        @click=${()=>this.setThemeMode(o[0])}><sc-icon name="lucide-${s}"></sc-icon></button>`}}renderRail(t,e){const i=this.railCollapsed&&!this.drawerOpen,s=m.getState().notificationsUnread,n=this.navLive,o=n?[...t].sort((c,u)=>n.order.indexOf(c.key)-n.order.indexOf(u.key)):t,r=m.getState().tools.filter(c=>c.type==="link"&&c.placement==="cockpit"),l=n?t.find(c=>c.key===n.key):void 0;return a`
      ${this.drawerOpen?a`<div class="mana-drawer-backdrop" aria-hidden="true" @click=${()=>{this.drawerOpen=!1}}></div>`:d}
      <aside class="mana-sidebar ${i?"is-collapsed":""} ${this.drawerOpen?"is-drawer-open":""}" aria-label="Mana sidebar"
        style=${i?d:`width:${this.sidebarWidth}px`}
        @pointerover=${this.showNavTooltip} @pointerout=${this.leaveNavTooltip}
        @focusin=${this.showNavTooltip} @focusout=${this.leaveNavTooltip}
        @pointerdown=${this.hideNavTooltip} @click=${this.hideNavTooltip}>
        <div class="mana-sidebar-header">
          ${i?d:a`<button type="button" class="mana-sidebar-toggle mana-sidebar-search" aria-label="Search chats" title="Search chats (⌘K)" @click=${()=>{this.drawerOpen=!1,this.searchOpen=!0}}>
              <sc-icon name="lucide-search"></sc-icon>
            </button>
            <span class="flex-1"></span>`}
          ${this.drawerOpen?a`<button type="button" class="mana-sidebar-toggle" aria-label="Close menu" @click=${()=>{this.drawerOpen=!1}}>
                <sc-icon name="lucide-x"></sc-icon>
              </button>`:a`<button type="button" class="mana-sidebar-toggle mana-sidebar-collapse" aria-label=${i?"Expand sidebar":"Collapse sidebar"} aria-expanded=${!i} @click=${this.toggleRail}>
                <sc-icon name=${i?"lucide-chevron-right":"lucide-chevron-left"}></sc-icon>
              </button>`}
        </div>
        <div class="mana-sidebar-scroll">
        <nav class="mana-sidebar-nav ${this.pinHover?"is-pin-target":""}" aria-label="Tools">
          ${o.map((c,u)=>{const p=e===c.key,g=_t[c.key];return a`
              ${c.key==="tools"&&r.length?a`<div class="mana-sidebar-rule" aria-hidden="true"></div>
                ${r.map(f=>a`<a class="mana-sidebar-item" href=${f.target} target="_blank" rel="noopener" aria-label=${f.label}>
                  ${de(f.name)?a`<img class="mana-sidebar-art" src=${de(f.name)} alt="" draggable="false" />`:a`<sc-icon name="lucide-${f.icon}"></sc-icon>`}
                  ${i?d:a`<span class="mana-sidebar-label">${f.label}</span>`}
                </a>`)}`:d}
              ${u>0&&g!==_t[o[u-1].key]?a`<div class="mana-sidebar-rule" aria-hidden="true"></div>`:d}
              <button type="button" data-nav-item=${c.key} class="mana-sidebar-item ${p?"is-active":""} ${this.navLive?.key===c.key?"is-gap":""} ${this.navDragKey===c.key?"opacity-40":""} ${this.navDropClass(c.key)}"
                style="--nav-hue:${Lc[c.key]};touch-action:pan-y;" aria-label=${c.label} aria-current=${p?"page":d}
                @pointerdown=${f=>this.onNavPointerDown(f,c.key,"y")}
                @click=${()=>this.onNavClick(c.key)}
                @contextmenu=${f=>this.onNavContextMenu(f,c.key)}>
                ${de(c.key)?a`<img class="mana-sidebar-art" src=${de(c.key)} alt="" draggable="false" />`:a`<sc-icon name="lucide-${c.icon}"></sc-icon>`}
                ${i?d:a`<span class="mana-sidebar-label">${c.label}</span>`}
                ${c.key==="notify"&&s>0?a`<span class="mana-sidebar-dot" role="status" aria-label=${`${s} unread notifications`}></span>`:d}
              </button>`})}
        </nav>
        ${l?a`<div class="mana-sidebar-lifted ${i?"is-collapsed":""}" aria-hidden="true"
          style=${`left:${this.navLive.x}px;top:${this.navLive.y}px;width:${this.navLive.w}px;height:${this.navLive.h}px;--nav-hue:${Lc[l.key]}`}>
          <span class="mana-sidebar-item is-active">${de(l.key)?a`<img class="mana-sidebar-art" src=${de(l.key)} alt="" />`:a`<sc-icon name="lucide-${l.icon}"></sc-icon>`}
          ${i?d:a`<span class="mana-sidebar-label">${l.label}</span>`}</span></div>`:d}
        ${i?d:a`<sidebar-threads class=${m.getState().settings["cockpit.chat_hidden"]==="1"?"":"mana-rail-chats"}></sidebar-threads>`}
        </div>
        <quran-now-playing ?compact=${i}></quran-now-playing>
        <div class="mana-sidebar-account">${this.renderAccount(!0,!i)}</div>
        ${i?d:a`<div class="mana-sidebar-resize" role="separator" aria-orientation="vertical"
          aria-label="Resize sidebar" title="Drag to resize" @pointerdown=${this.onSidebarResizeDown}></div>`}
      </aside>`}setRightPaneMode(t){const e=Ls(t);location.hash!==e&&history.pushState(null,"",e),this.toolRoute=Qi(e),m.getState().setRightPaneMode(t)}renderBreadcrumb(t,e){const i=t==="settings"?"Settings":on.find(s=>s.key===t)?.label||"Projects";return a`<nav aria-label="Breadcrumb" class="min-w-0">
      <ol class="flex items-center gap-2 min-w-0 text-sm sm:text-base">
        ${e?a`<li class="shrink-0"><a href="#/tools" class="text-muted hover:text-ink rounded focus-visible:outline-accent">Tools</a></li>
          <li aria-hidden="true" class="shrink-0 text-muted"><sc-icon name="lucide-chevron-right" class="w-3.5 h-3.5"></sc-icon></li>`:d}
        <li class="min-w-0 truncate font-medium text-ink" aria-current="page">${i}</li>
      </ol>
    </nav>`}renderTabBar(t,e,i){const s=this.unreadReply,n=!t&&i==="about",o=!t&&!n;return a`<nav class="mana-tabbar" aria-label="Main">
      ${a`<a href=${Ls("about")} class="mana-tab ${n?"is-active":""}" aria-current=${n?"page":d}
        @click=${()=>{this.mobileTab="ops"}}>
        <img src=${de("about")} alt="" /><span>About Serdar</span>
      </a>`}
      <a href="#/tools" class="mana-tab ${o?"is-active":""}" aria-current=${o?"page":d}
        @click=${()=>{this.mobileTab="ops"}}>
        <sc-icon name="lucide-layout-grid"></sc-icon><span>Tools</span>
      </a>
      ${e?d:a`<button type="button" class="mana-tab ${t?"is-active":""}" aria-pressed=${t?"true":"false"}
        @click=${()=>{t?this.mobileTab="ops":this.querySelector("whatsapp-loader")?.assistant?this.revealChat().then(()=>this.focusComposer()):(this.mobileTab="chat",this.unreadReply=!1,this.focusComposer())}}>
        <img src=${"/office-avatars/mana-owl.webp"} alt="" />${s&&!t?a`<i class="mana-tab-dot" aria-label="New reply"></i>`:d}<span>Chat</span>
      </button>`}
    </nav>`}renderMobileNavigation(t,e){const i=t==="tools"&&!e,s=e?"Chat":t==="settings"?"Settings":on.find(n=>n.key===t)?.label||"Tools";return a`<nav aria-label="App navigation" class="flex items-center min-w-0 text-sm">
      ${i?a`<span class="font-medium px-2">Tools</span>`:a`
        <button type="button" aria-label=${`Switch app, current: ${s}`} aria-haspopup="menu" aria-expanded=${this.toolSwitcherOpen}
          class="min-h-11 flex items-center gap-1 min-w-0 px-2 rounded-lg font-medium hover:bg-hover focus-visible:outline-accent" @click=${this.showToolSwitcher}>
          <span class="truncate">${s}</span><sc-icon name="lucide-chevron-down" class="w-3 h-3 shrink-0 text-muted"></sc-icon>
        </button>`}
    </nav>`}orderModes(t){const e=new Map(this.navOrder.map((s,n)=>[s,n])),i=["personal","studio","workspace"];return[...t].sort((s,n)=>{const o=i.indexOf(_t[s.key])-i.indexOf(_t[n.key]);if(o)return o;const r=e.get(s.key),l=e.get(n.key);return r!==void 0&&l!==void 0?r-l:r!==void 0?-1:l!==void 0?1:0})}startNavDrag(t){const e=this.navPress;window.removeEventListener("pointermove",this.onNavPointerMove),window.removeEventListener("pointerup",this.onNavPointerUp),this.navPress=null;const i=this.renderRoot.querySelector(`[data-nav-item="${e.key}"]`);if(!i)return;const s=()=>[...this.renderRoot.querySelectorAll("[data-nav-item]")];this.navStopDrag=Hc({start:e.start,key:e.key,order:[...this.orderedNavKeys],itemEl:i,items:s,keyOf:n=>n.dataset.navItem,canSwap:(n,o)=>_t[n]===_t[o],elsewhere:this.canUnpin(e.key)?(n,o)=>{const r=Jh(n,o);return Ir(r),r}:void 0,onDropElsewhere:()=>void this.placeTool(e.key,"standalone"),onChange:n=>{const o=n?.order.join()!==this.navLive?.order.join()?zc(s(),r=>r.dataset.navItem):null;this.navLive=n,n||(Ir(!1),this.navStopDrag=void 0,this.justNavDragged=!0,setTimeout(()=>{this.justNavDragged=!1},50)),o&&this.updateComplete.then(()=>o(s()))},onDrop:n=>this.saveNavOrder(n)}),window.dispatchEvent(new PointerEvent("pointermove",t))}onNavDragMove(t){const e=this.renderRoot.querySelectorAll("[data-nav-item]");for(const i of e){const s=i.getBoundingClientRect();if(s.width===0&&s.height===0||!(this.navDragAxis==="y"?t.clientY>=s.top&&t.clientY<=s.bottom:t.clientX>=s.left&&t.clientX<=s.right))continue;const o=i.dataset.navItem;if(_t[o]!==_t[this.navDragKey])continue;const r=this.navDragAxis==="y"?t.clientY<s.top+s.height/2?"before":"after":t.clientX<s.left+s.width/2?"before":"after";(this.navDragOverKey!==o||this.navDragPos!==r)&&(this.navDragOverKey=o,this.navDragPos=r,this.requestUpdate());return}}endNavDrag(){const t=this.navDragKey,e=this.navDragOverKey,i=this.navDragPos;if(this.navDragKey=null,this.navDragOverKey=null,this.navDragPos=null,this.requestUpdate(),!t||!e||t===e||_t[t]!==_t[e])return;const s=[...this.orderedNavKeys],n=s.indexOf(t);if(n<0)return;s.splice(n,1);let o=s.indexOf(e);o<0||(i==="after"&&(o+=1),s.splice(o,0,t),this.saveNavOrder(s))}saveNavOrder(t){this.navOrder=t,localStorage.setItem("cockpit.nav_order",JSON.stringify(t)),fetch("/api/nav-order",{method:"PUT",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:t})}).catch(()=>{})}async fetchNavOrder(){try{const t=await fetch("/api/nav-order",{credentials:"include"});if(!t.ok)return;const e=await t.json();Array.isArray(e.order)&&e.order.length&&(this.navOrder=e.order,localStorage.setItem("cockpit.nav_order",JSON.stringify(e.order)))}catch{}}onNavClick(t){this.justNavDragged||(this.setRightPaneMode(t),this.drawerOpen=!1,this.mobileTab="ops")}canUnpin(t){return t!=="tools"&&m.getState().tools.some(e=>e.name===t)}async placeTool(t,e){if(m.getState().tools.find(i=>i.name===t)?.placement!==e)try{await m.getState().setToolPlacement(t,e)}catch{}}pinSlot(t,e){const i=[...this.renderRoot.querySelectorAll("[data-nav-item]")].filter(o=>o.dataset.navItem!==t&&_t[o.dataset.navItem]===_t[t]),s=i.find(o=>{const r=o.getBoundingClientRect();return e<r.top+r.height/2});return s?{over:s.dataset.navItem,pos:"before"}:{over:i.at(-1)?.dataset.navItem??null,pos:"after"}}navDropClass(t){return this.pinHover?.over===t?this.pinHover.pos==="before"?"border-t-2 border-t-accent":"border-b-2 border-b-accent":this.navDragOverKey!==t?"":this.navDragAxis==="y"?this.navDragPos==="before"?"border-t-2 border-t-accent":"border-b-2 border-b-accent":this.navDragPos==="before"?"border-l-2 border-l-accent":"border-r-2 border-r-accent"}onNotifNavigate(t){const e=t.detail,i={"goals-advisor":"goals","grocery-keeper":"grocery","office-keeper":"office","finance-keeper":"finance","circle-keeper":"circle","learn-coach":"learn",publisher:"publisher",mana:"canvas"},s=e?.mode,n=s??(e?.persona?i[e.persona]:void 0);n&&(!(n==="office"||n==="inbox"||n==="members"||n==="publisher"||n==="whatsapp")||this.me?.role==="owner")&&n!==m.getState().rightPaneMode&&this.setRightPaneMode(n),this.mobileTab=s?"ops":"chat"}render(){const t=m.getState().settings["cockpit.chat_hidden"]==="1",e=Pe(this.chatBox,window.innerWidth,window.innerHeight),i=ls(m.getState().settings?.[oa]??na),s=this.me?.role==="owner",n=m.getState().tools,o=M=>n.find(ot=>ot.name===M)?.placement==="standalone",r=this.orderModes(on.filter(M=>(!M.ownerOnly||s)&&!o(M.key)&&!Oc.has(M.key)));this.orderedNavKeys=r.map(M=>M.key);const l=m.getState().rightPaneMode,c=this.toolRoute?.mode??l,u=this.canOpenPane(c),p=u?c:"tools",g=p==="whatsapp"&&s&&!t&&!1,f=!t&&!g&&this.mobileTab==="chat";p!==this.openedPane&&(this.openedPane=p,this.cacheOpenId=Sr());const b=u&&this.toolRoute?.standalone?p:null,y=p!=="tools"&&!!(this.toolRoute?.fromTools||o(p)),x=["about","been-to","quran","books","lapbook","visitor-chat","grocery","finance","office","circle","learn","members","publisher","newsroom","whatsapp","canvas","notify","tools","settings"].includes(p),S=["canvas","notify","newsroom","tools","grocery","circle","about","been-to","quran","books","lapbook","office","settings","learn","visitor-chat"].includes(p),U=S||p==="publisher"||p==="goals"||p==="whatsapp",z=S||p==="publisher"||p==="whatsapp",P=!t&&!g&&this.chatMinimized,Q=P&&p==="whatsapp"&&!this.owlPosition,k=p==="canvas"||p==="goals"||p==="office"||p==="grocery"||p==="notify"||p==="about"||p==="been-to"||p==="quran"||p==="books"||p==="visitor-chat"||p==="tools"||p==="settings"||p==="learn";return a`
      <div class="mana-shell h-[100dvh] overflow-hidden flex flex-col bg-bg text-ink font-sans" @notif-navigate=${this.onNotifNavigate}
        @thread-open=${this.onThreadOpen} @search-close=${()=>{this.searchOpen=!1}}
        @wa-assistant-history=${()=>{this.searchOpen=!0}}>
        ${this.searchOpen?a`<thread-search .tools=${on}></thread-search>`:d}
        <div class="flex-1 flex flex-row min-h-0">
        ${b?d:this.renderRail(r,y?"tools":p)}
        <div class="flex-1 flex flex-col min-w-0 min-h-0">
        <header
          class="flex items-center gap-2 lg:gap-0 min-h-12 shrink-0 px-3 sm:px-4 lg:px-0 py-2 lg:py-0 ${U?"lg:hidden":""} ${b?"":"max-lg:hidden"}"
        >
          <!-- Desktop: the tool's breadcrumb spans the row; the chat floats in its own box. -->
          <div class="hidden lg:flex flex-1 min-w-0 self-stretch">
            <div class="min-w-0 flex items-center ${p==="publisher"?"px-0":"px-4"} flex-1" style=${x&&p!=="publisher"?"background:var(--main-card);":""}>
              ${p==="publisher"?a`<div class="w-full max-w-[80rem] mx-auto px-3">${this.renderBreadcrumb(p,y)}</div>`:this.renderBreadcrumb(p,y)}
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
          class="mana-main-plane relative flex-1 min-h-0 min-w-0 flex flex-col lg:flex-row gap-3 lg:gap-0 overflow-hidden ${Q?"has-sidebar-owl":""}"
        >
          ${t||g?d:a`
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
                @dblclick=${M=>{M.composedPath().some(ot=>ot instanceof Element&&ot.matches("button, a, input, textarea, [role=button], [contenteditable]"))||this.setChatMode(this.chatBox.mode==="max"?"open":"max")}}>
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
                ${e.list?a`<aside class="mana-chat-list hidden lg:flex" aria-label="Chats">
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
                    ${this.chatBox.mode==="open"&&mu(this.chatBox,window.innerWidth,window.innerHeight)?a`<button type="button" class="mana-chat-footbtn" aria-label="Reset the chat's position" title="Reset position"
                          @click=${()=>{this.chatBox=Xc(this.chatBox,window.innerWidth,window.innerHeight),this.saveBox()}}>
                          <sc-icon name="lucide-undo-2"></sc-icon>
                        </button>`:d}
                  </div>
                  <chat-pane class="flex-1 min-h-0 my-3 lg:my-0 lg:px-3"></chat-pane>
                  <chat-composer class="shrink-0 lg:px-3 lg:pb-2.5 lg:pt-2"></chat-composer>
                </div>
              </div>
            </div>
            ${this.chatBox.mode==="open"?["n","s","e","w","ne","nw","se","sw"].map(M=>a`<div class="mana-chat-rz is-${M}" aria-hidden="true"
                  @pointerdown=${ot=>this.onBoxPointerDown(ot,M)}></div>`):d}
          </section>`}

          <section
            id="ops-scroll"
            class="flex flex-col min-h-0 ${x?"overflow-hidden":"overflow-y-auto px-3 py-4 sm:p-5 lg:pl-6 is-page"} ${S?"mana-contained-host":""} ${p==="goals"?"is-goals":""} mana-main-card flex-1"
            style=${`scrollbar-gutter: ${x?"auto":"stable"};`}
          >
            <div
              class="w-full ${k?"max-w-[80rem] mx-auto lg:mx-0":z?"":"max-w-5xl mx-auto lg:mx-0"} ${S?"mana-contained-surface":""} ${x?"flex flex-col flex-1 min-h-0":p==="goals"?"flex flex-col flex-1":"space-y-6"}"
            >
              ${Ba(this.paneEpoch,this.renderRightPaneContent(p,g))}
            </div>
          </section>
          ${P?a`<button type="button" class="mana-chat-head hidden lg:grid ${this.owlPosition?"is-positioned":""}"
            style=${this.owlPosition?`--owl-x:${this.owlPosition.x};--owl-y:${this.owlPosition.y}`:""}
            aria-label=${`Chat with Mana (${i})`} title="Drag to move"
            @pointerdown=${this.onOwlPointerDown} @pointermove=${this.onOwlPointerMove}
            @pointerup=${this.onOwlPointerEnd} @pointercancel=${this.onOwlPointerEnd} @lostpointercapture=${this.onOwlPointerEnd}
            @click=${M=>{(!this.owlDragged||M.detail===0)&&this.setChatMode("open")}}>
            <img draggable="false" src=${"/office-avatars/mana-owl.webp"} alt="" />
            ${this.unreadReply?a`<i class="mana-chat-head-dot" aria-label="New reply"></i>`:d}
          </button>`:d}
        </main>
        ${f?a`<div class="mana-chat-backdrop lg:hidden" aria-hidden="true" @click=${()=>{this.mobileTab="ops"}}></div>`:d}

        <voice-controller></voice-controller>
        ${s?a`<mana-companion .owner=${!0} avatar=${"/office-avatars/mana.svg"}
          style=${p==="newsroom"?"display: none":""}></mana-companion>`:d}
        ${b?d:a`<quran-now-playing class="is-phone"></quran-now-playing>${this.renderTabBar(f,t,p)}`}
        </div>
        </div>
      </div>
    `}};O.SIDEBAR_MIN=184;O.SIDEBAR_MAX=420;O.BOX_KEY="mana.demo.chat_window";O.OWL_KEY=`${O.BOX_KEY}.owl`;O.OLD_SPLIT_KEY="mana.demo.split_pct_global";nt([h()],O.prototype,"theme",2);nt([h()],O.prototype,"themeMode",2);nt([h()],O.prototype,"menuOpen",2);nt([h()],O.prototype,"toolSwitcherOpen",2);nt([h()],O.prototype,"railCollapsed",2);nt([h()],O.prototype,"searchOpen",2);nt([h()],O.prototype,"drawerOpen",2);nt([h()],O.prototype,"sidebarWidth",2);nt([h()],O.prototype,"mobileTab",2);nt([h()],O.prototype,"navOrder",2);nt([h()],O.prototype,"navDragKey",2);nt([h()],O.prototype,"navDragOverKey",2);nt([h()],O.prototype,"navLive",2);nt([h()],O.prototype,"pinHover",2);nt([h()],O.prototype,"me",2);nt([h()],O.prototype,"toolRoute",2);nt([h()],O.prototype,"owlPosition",2);nt([h()],O.prototype,"chatBox",2);nt([h()],O.prototype,"chatQuery",2);nt([h()],O.prototype,"paneEpoch",2);O=nt([$("mana-app")],O);const Yx=Object.freeze(Object.defineProperty({__proto__:null,get ManaApp(){return O}},Symbol.toStringTag,{value:"Module"}));export{Ku as D,zh as P,wd as R,Hu as S,C as T,Wu as a,zu as b,Fi as c,Gx as d,V as e,Wx as f,Ux as g,Hx as h,Ba as i,zx as j,qx as l,Yx as m,Xs as n,iy as o,jc as p,h as r,Vc as s,Kx as u};
