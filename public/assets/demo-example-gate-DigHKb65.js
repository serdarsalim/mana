import{b as o,A as p,n as m,d}from"./index-DP6-srRu.js";import{T as h,r as f}from"./tailwind-element-DBDVXwX7.js";import{hasExampleData as x,setExampleData as u}from"./seed-CjdTNbyY.js";import"./mana-app-CJmKQRy3.js";import"./tables-D2emgc0r.js";import"./db-DHWx8Fue.js";import"./been-to-DmWg_Sq7.js";import"./weekly-progress-9yFSwAQi.js";import"./office-projects-Be-wPEtD.js";import"./mana-store-Cz5ELYiy.js";import"./public-api-CbJEwFdk.js";import"./models-DKxeIPSy.js";import"./query-C-S87uso.js";var b=Object.defineProperty,y=Object.getOwnPropertyDescriptor,c=(e,s,i,r)=>{for(var t=r>1?void 0:r?y(s,i):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(r?l(s,i,t):l(t))||t);return r&&t&&b(s,i,t),t};const v={finance:{name:"Finance",why:"Serdar keeps his real money private, so Finance starts empty here.",what:"Budgets, recurring payments and net worth over time, with made-up numbers."},circle:{name:"Circles",why:"Serdar's real contacts stay private, so Circles starts empty here.",what:"A few made-up people with notes, follow-ups and the circles they're in."}};let a=class extends h{constructor(){super(...arguments),this.tool="finance",this.loaded=!1}connectedCallback(){super.connectedCallback(),this.loaded=x(this.tool)}set(e){u(this.tool,e),this.loaded=e}render(){const e=v[this.tool];if(!this.loaded)return o`<div class="flex flex-1 min-h-0 items-center justify-center p-6">
        <div class="max-w-sm text-center">
          <h2 class="text-lg font-semibold text-ink mb-2">${e.name}</h2>
          <p class="text-ink mb-1">${e.why}</p>
          <p class="text-muted text-sm mb-5">${e.what}</p>
          <button type="button" class="btn-primary" @click=${()=>this.set(!0)}>Show example data</button>
          <p class="text-muted text-xs mt-3">Saved only in your browser.</p>
        </div>
      </div>`;const s=this.tool==="finance"?o`<finance-section class="flex flex-col flex-1 min-h-0"></finance-section>`:o`<circle-section class="flex flex-col flex-1 min-h-0"></circle-section>`;return o`
      <div class="flex items-center justify-center gap-3 px-4 py-1.5 text-xs text-muted border-b border-line shrink-0">
        <span>Example data, not Serdar's</span>
        <button type="button" class="underline underline-offset-2 hover:text-ink" @click=${()=>this.set(!1)}>Clear</button>
      </div>
      ${this.loaded?s:p}
    `}};c([m()],a.prototype,"tool",2);c([f()],a.prototype,"loaded",2);a=c([d("demo-example-gate")],a);export{a as DemoExampleGate};
