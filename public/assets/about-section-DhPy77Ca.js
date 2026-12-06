import{b as s,A as n,w as $,f as g}from"./index-BR69npwc.js";import{T as m,r as u}from"./mana-app-BvbAmkOI.js";import"./visitor-chat-box-DgvF-yxO.js";import{B as c,H as h,P as f,a as x,E as O,C as r,F as v}from"./about-content--JaBO-HJ.js";import"./mana-store-CRtAT7h2.js";import"./models-wT6desCg.js";import"./profile-1_pPdZcE.js";import"./visitor-chat-api-HVrq0tHk.js";import"./public-api-xvzyyj1z.js";var y=Object.defineProperty,j=Object.getOwnPropertyDescriptor,d=(a,e,o,t)=>{for(var i=t>1?void 0:t?j(e,o):e,l=a.length-1,p;l>=0;l--)(p=a[l])&&(i=(t?p(e,o,i):p(i))||i);return t&&i&&y(e,o,i),i};function w(a){return a==="github"?$`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`:a==="linkedin"?$`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`:s`<sc-icon name=${`lucide-${a}`}></sc-icon>`}let b=class extends m{constructor(){super(...arguments),this.slide={},this.bioOpen=!1}step(a,e,o){o?.stopPropagation();const t=a.slides.length,i=this.slide[a.key]??(a.cover?-1:0),l=i<0?e>0?0:t-1:(i+e+t)%t;this.slide={...this.slide,[a.key]:l}}out(a,e){return s`<a class="ab-out" href=${a} target="_blank" rel="noopener">${e}<sc-icon name="lucide-external-link"></sc-icon></a>`}bio(){return s`<section class="ab-bio" aria-labelledby="ab-bio-h">
      <h2 id="ab-bio-h">About me</h2>
      <div class="ab-bio-text">
        <img class="ab-photo" src=${c.photo} alt=${h.name} width="112" height="112" />
        <p class="ab-name">${h.name}</p>
        <p class="ab-tagline">${h.tagline}</p>
        <p>${c.paragraphs[0]}</p>
        <div id="ab-bio-more" class="ab-bio-more" ?hidden=${!this.bioOpen}>
          ${c.paragraphs.slice(1).map(a=>s`<p>${a}</p>`)}
          <p>${c.caresHeading}</p>
          <ul class="ab-cares">
            ${c.cares.map(a=>s`<li><strong>${a.label}</strong>: ${a.text}</li>`)}
          </ul>
          <p>${c.closing}</p>
          <div class="ab-cards">${f.map(a=>this.photoCard(a))}</div>
        </div>
        <button type="button" class="ab-more" aria-expanded=${this.bioOpen?"true":"false"} aria-controls="ab-bio-more"
          @click=${()=>{this.bioOpen=!this.bioOpen}}>
          ${this.bioOpen?"Show less":"Read more"}<sc-icon name=${this.bioOpen?"lucide-chevron-up":"lucide-chevron-down"}></sc-icon>
        </button>
      </div>
    </section>`}projects(){return s`<section aria-labelledby="ab-projects-h">
      <h2 id="ab-projects-h">Projects</h2>
      <div class="ab-projects">
        ${x.map(a=>s`<article class="ab-project">
          <div class="ab-project-head">
            <img class="ab-project-logo ${a.logoTile?"is-tile":""}" src=${a.logo} alt="" width="28" height="28" />
            <h3 class="ab-project-name">${a.name}</h3>
          </div>
          <p class="ab-project-sub">${a.subtitle}</p>
          <p class="ab-project-desc">${a.description} ${a.here?s`<span class="ab-here"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon>You're in it now.</span>`:this.out(a.url,a.linkLabel)}</p>
          ${a.here?s`<div class="ab-shot"><img src=${a.shotLight} alt=${`${a.name} screenshot`} loading="lazy" /></div>`:s`<a class="ab-shot" href=${a.url} target="_blank" rel="noopener" aria-label=${`Open ${a.name}`}>
                <img class="is-light-only" src=${a.shotLight} alt=${`${a.name} screenshot`} loading="lazy" />
                <img class="is-dark-only" src=${a.shotDark} alt=${`${a.name} screenshot`} loading="lazy" />
              </a>`}
        </article>`)}
      </div>
    </section>`}photoCard(a){const e=this.slide[a.key]??(a.cover?-1:0),o=e>=0?a.slides[e]:{image:a.cover},t=a.slides.length,i=e>=0&&a.slides.some(l=>l.text);return s`<div class="ab-card ${o.image?"":"is-night"}">
      <button type="button" class="ab-card-hit" aria-label=${`${a.label}. ${e>=0?`Photo ${e+1} of ${t}. `:""}Show the next one.`}
        @click=${()=>this.step(a,1)}>
        ${o.image?s`<img src=${o.image} alt="" loading="lazy" />`:n}
        ${o.text?s`<span class="ab-card-text">${o.text}</span>`:n}
        ${i?s`<span class="ab-card-count">${e+1}/${t}</span>`:n}
        <span class="ab-card-label">${a.label}</span>
      </button>
      ${e>=0&&t>1?s`
        <button type="button" class="ab-card-step is-prev" aria-label="Previous photo" @click=${l=>this.step(a,-1,l)}><sc-icon name="lucide-chevron-left"></sc-icon></button>
        <button type="button" class="ab-card-step is-next" aria-label="Next photo" @click=${l=>this.step(a,1,l)}><sc-icon name="lucide-chevron-right"></sc-icon></button>`:n}
    </div>`}experience(){return s`<section aria-labelledby="ab-exp-h">
      <h2 id="ab-exp-h">Experience</h2>
      <div class="ab-jobs">${O.map(a=>s`<div class="ab-job">
        <img class="ab-job-logo" src=${a.logo} alt="" width="40" height="40" loading="lazy" />
        <div class="min-w-0">
          <div class="ab-job-top"><span class="ab-job-role">${a.role}</span><span class="ab-job-dates">${a.dates}</span></div>
          <div class="ab-job-org">${a.org}</div>
          <ul>${a.bullets.map(e=>s`<li>${e}</li>`)}</ul>
        </div>
      </div>`)}</div>
    </section>`}contact(){return s`<section aria-labelledby="ab-contact-h">
      <h2 id="ab-contact-h">${r.heading}</h2>
      <div class="ab-contact">
        <div class="ab-contact-text">
          <p><strong>${r.lead}</strong></p>
          <p>${r.body}</p>
          <div class="ab-links">${r.links.map(a=>s`<a href=${a.url} target="_blank" rel="noopener">${w(a.icon)}${a.label}</a>`)}</div>
        </div>
        ${s`<visitor-chat-box variant="card"></visitor-chat-box>`}
      </div>
    </section>`}render(){return s`<div class="ab-root"><div class="ab-page">
      ${this.bio()}
      ${this.projects()}
      ${this.experience()}
      ${this.contact()}
      <footer class="ab-footer">
        <p class="ab-footer-ar" lang="ar">${v.arabic}</p>
        <p class="ab-footer-en">${v.english}</p>
      </footer>
    </div></div>`}};d([u()],b.prototype,"slide",2);d([u()],b.prototype,"bioOpen",2);b=d([g("about-section")],b);export{b as AboutSection};
