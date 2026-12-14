import{b as e,A as c,o as v,w as g,d as f}from"./index-Bh-49hdI.js";import{T as x,r as u}from"./mana-app-CoiV3rrk.js";import"./visitor-chat-box-BCKvMRla.js";import{B as r,H as d,P as y,a as O,E as C,C as h,F as m}from"./about-content-D2VVeb6z.js";import{P as j}from"./public-api-xvzyyj1z.js";import"./mana-store-B9D8LyVF.js";import"./models-BdmqjoDK.js";import"./weekly-progress-9yFSwAQi.js";import"./profile-DMe2zCuK.js";import"./visitor-chat-api-D9DO59mt.js";var w=Object.defineProperty,k=Object.getOwnPropertyDescriptor,p=(t,a,s,o)=>{for(var i=o>1?void 0:o?k(a,s):a,l=t.length-1,n;l>=0;l--)(n=t[l])&&(i=(o?n(a,s,i):n(i))||i);return o&&i&&w(a,s,i),i};const $="mana.about.v1";function P(t){const s=[...new DOMParser().parseFromString(`<div>${t}</div>`,"text/html").body.firstElementChild.children].filter(n=>n.textContent?.trim()||n.querySelector("img"));let o=null;const i=s[0];i?.tagName==="P"&&i.children.length===1&&/^(EM|I)$/.test(i.children[0].tagName)&&i.textContent.trim()===i.children[0].textContent.trim()&&(o=i.textContent.trim(),s.shift());const l=s.shift();return l?{tagline:o,lead:l.outerHTML,rest:s.map(n=>n.outerHTML)}:null}function E(t){return t==="github"?g`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`:t==="linkedin"?g`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`:e`<sc-icon name=${`lucide-${t}`}></sc-icon>`}let b=class extends x{constructor(){super(...arguments),this.slide={},this.bioOpen=!1,this.live=(()=>{try{return JSON.parse(localStorage.getItem($)||"null")}catch{return null}})()}connectedCallback(){super.connectedCallback(),this.loadLive()}async loadLive(){try{const t=await fetch(`${j}/api/about`,{signal:AbortSignal.timeout(1e4)});if(!t.ok)return;const{about:a}=await t.json(),s=a?P(a.html):null;this.live=s;try{s?localStorage.setItem($,JSON.stringify(s)):localStorage.removeItem($)}catch{}}catch{}}step(t,a,s){s?.stopPropagation();const o=t.slides.length,i=this.slide[t.key]??(t.cover?-1:0),l=i<0?a>0?0:o-1:(i+a+o)%o;this.slide={...this.slide,[t.key]:l}}out(t,a){return e`<a class="ab-out" href=${t} target="_blank" rel="noopener">${a}<sc-icon name="lucide-external-link"></sc-icon></a>`}bio(){return e`<section class="ab-bio" aria-labelledby="ab-bio-h">
      <h2 id="ab-bio-h">About me</h2>
      <div class="ab-bio-text">
        <img class="ab-photo" src=${r.photo} alt=${d.name} width="112" height="112" />
        <p class="ab-name">${d.name}</p>
        ${this.live?e`
          ${this.live.tagline?e`<p class="ab-tagline">${this.live.tagline}</p>`:c}
          ${v(this.live.lead)}`:e`
          <p class="ab-tagline">${d.tagline}</p>
          <p>${r.paragraphs[0]}</p>`}
        <div id="ab-bio-more" class="ab-bio-more" ?hidden=${!this.bioOpen}>
          ${this.live?v(this.live.rest.join("")):this.builtInRest()}
          <div class="ab-cards">${y.map(t=>this.photoCard(t))}</div>
        </div>
        <button type="button" class="ab-more" aria-expanded=${this.bioOpen?"true":"false"} aria-controls="ab-bio-more"
          @click=${()=>{this.bioOpen=!this.bioOpen}}>
          ${this.bioOpen?"Show less":"Read more"}<sc-icon name=${this.bioOpen?"lucide-chevron-up":"lucide-chevron-down"}></sc-icon>
        </button>
      </div>
    </section>`}builtInRest(){return e`${r.paragraphs.slice(1).map(t=>e`<p>${t}</p>`)}
      <p>${r.caresHeading}</p>
      <ul class="ab-cares">
        ${r.cares.map(t=>e`<li><strong>${t.label}</strong>: ${t.text}</li>`)}
      </ul>
      <p>${r.closing}</p>`}projects(){return e`<section aria-labelledby="ab-projects-h">
      <h2 id="ab-projects-h">Projects</h2>
      <div class="ab-projects">
        ${O.map(t=>e`<article class="ab-project">
          <div class="ab-project-head">
            <img class="ab-project-logo ${t.logoTile?"is-tile":""}" src=${t.logo} alt="" width="28" height="28" />
            <h3 class="ab-project-name">${t.name}</h3>
          </div>
          <p class="ab-project-sub">${t.subtitle}</p>
          <p class="ab-project-desc">${t.description} ${t.here?e`<span class="ab-here"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon>You're in it now.</span>`:this.out(t.url,t.linkLabel)}</p>
          ${t.here?e`<div class="ab-shot"><img src=${t.shotLight} alt=${`${t.name} screenshot`} loading="lazy" /></div>`:e`<a class="ab-shot" href=${t.url} target="_blank" rel="noopener" aria-label=${`Open ${t.name}`}>
                <img class="is-light-only" src=${t.shotLight} alt=${`${t.name} screenshot`} loading="lazy" />
                <img class="is-dark-only" src=${t.shotDark} alt=${`${t.name} screenshot`} loading="lazy" />
              </a>`}
        </article>`)}
      </div>
    </section>`}photoCard(t){const a=this.slide[t.key]??(t.cover?-1:0),s=a>=0?t.slides[a]:{image:t.cover},o=t.slides.length,i=a>=0&&t.slides.some(l=>l.text);return e`<div class="ab-card ${s.image?"":"is-night"}">
      <button type="button" class="ab-card-hit" aria-label=${`${t.label}. ${a>=0?`Photo ${a+1} of ${o}. `:""}Show the next one.`}
        @click=${()=>this.step(t,1)}>
        ${s.image?e`<img src=${s.image} alt="" loading="lazy" />`:c}
        ${s.text?e`<span class="ab-card-text">${s.text}</span>`:c}
        ${i?e`<span class="ab-card-count">${a+1}/${o}</span>`:c}
        <span class="ab-card-label">${t.label}</span>
      </button>
      ${a>=0&&o>1?e`
        <button type="button" class="ab-card-step is-prev" aria-label="Previous photo" @click=${l=>this.step(t,-1,l)}><sc-icon name="lucide-chevron-left"></sc-icon></button>
        <button type="button" class="ab-card-step is-next" aria-label="Next photo" @click=${l=>this.step(t,1,l)}><sc-icon name="lucide-chevron-right"></sc-icon></button>`:c}
    </div>`}experience(){return e`<section aria-labelledby="ab-exp-h">
      <h2 id="ab-exp-h">Experience</h2>
      <div class="ab-jobs">${C.map(t=>e`<div class="ab-job">
        <img class="ab-job-logo" src=${t.logo} alt="" width="40" height="40" loading="lazy" />
        <div class="min-w-0">
          <div class="ab-job-top"><span class="ab-job-role">${t.role}</span><span class="ab-job-dates">${t.dates}</span></div>
          <div class="ab-job-org">${t.org}</div>
          <ul>${t.bullets.map(a=>e`<li>${a}</li>`)}</ul>
        </div>
      </div>`)}</div>
    </section>`}contact(){return e`<section aria-labelledby="ab-contact-h">
      <h2 id="ab-contact-h">${h.heading}</h2>
      <div class="ab-contact">
        <div class="ab-contact-text">
          <p><strong>${h.lead}</strong></p>
          <p>${h.body}</p>
          <div class="ab-links">${h.links.map(t=>e`<a href=${t.url} target="_blank" rel="noopener">${E(t.icon)}${t.label}</a>`)}</div>
        </div>
        ${e`<visitor-chat-box variant="card"></visitor-chat-box>`}
      </div>
    </section>`}render(){return e`<div class="ab-root"><div class="ab-page">
      ${this.bio()}
      ${this.projects()}
      ${this.experience()}
      ${this.contact()}
      <footer class="ab-footer">
        <p class="ab-footer-ar" lang="ar">${m.arabic}</p>
        <p class="ab-footer-en">${m.english}</p>
      </footer>
    </div></div>`}};p([u()],b.prototype,"slide",2);p([u()],b.prototype,"bioOpen",2);p([u()],b.prototype,"live",2);b=p([f("about-section")],b);export{b as AboutSection};
