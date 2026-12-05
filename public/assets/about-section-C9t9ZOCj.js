import{b as a,A as h,w as $,f as v}from"./index-BKTfsOO3.js";import{T as f,r as d}from"./mana-app-Onoqpejd.js";import{C as p,B as l,H as m,P as y,a as x,E as w,F as u}from"./about-content-bXT0Q0f1.js";import"./mana-store-DheCGPeW.js";import"./models-wT6desCg.js";var O=Object.defineProperty,E=Object.getOwnPropertyDescriptor,c=(e,s,t,i)=>{for(var o=i>1?void 0:i?E(s,t):s,n=e.length-1,b;n>=0;n--)(b=e[n])&&(o=(i?b(s,t,o):b(o))||o);return i&&o&&O(s,t,o),o};function j(e){return e==="github"?$`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`:e==="linkedin"?$`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`:a`<sc-icon name=${`lucide-${e}`}></sc-icon>`}let r=class extends f{constructor(){super(...arguments),this.slide={},this.sending=!1,this.sent=!1,this.sendError="",this.bioOpen=!1}step(e,s,t){t?.stopPropagation();const i=e.slides.length,o=this.slide[e.key]??(e.cover?-1:0),n=o<0?s>0?0:i-1:(o+s+i)%i;this.slide={...this.slide,[e.key]:n}}async send(e){e.preventDefault();const s=e.currentTarget,t=new FormData(s),i=String(t.get("message")??"").trim(),o=String(t.get("email")??"").trim();if(!i||!o){this.sendError="Add your email and a message.";return}this.sending=!0,this.sendError="";try{const n=String(t.get("name")??"").trim(),b=[...n?[{name:"firstname",value:n}]:[],{name:"email",value:o},{name:"message",value:i}],g=await fetch(p.endpoint,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({fields:b,context:{pageUri:location.origin+location.pathname,pageName:"About Serdar"}})});if(!g.ok)throw new Error(String(g.status));this.sent=!0,s.reset()}catch{this.sendError="Something went wrong. Try again."}finally{this.sending=!1}}out(e,s){return a`<a class="ab-out" href=${e} target="_blank" rel="noopener">${s}<sc-icon name="lucide-external-link"></sc-icon></a>`}bio(){return a`<section class="ab-bio" aria-labelledby="ab-bio-h">
      <h2 id="ab-bio-h">About me</h2>
      <div class="ab-bio-text">
        <img class="ab-photo" src=${l.photo} alt=${m.name} width="112" height="112" />
        <p class="ab-name">${m.name}</p>
        <p class="ab-tagline">${m.tagline}</p>
        <p>${l.paragraphs[0]}</p>
        <div id="ab-bio-more" class="ab-bio-more" ?hidden=${!this.bioOpen}>
          ${l.paragraphs.slice(1).map(e=>a`<p>${e}</p>`)}
          <p>${l.caresHeading}</p>
          <ul class="ab-cares">
            ${l.cares.map(e=>a`<li><strong>${e.label}</strong>: ${e.text}</li>`)}
          </ul>
          <p>${l.closing}</p>
          <div class="ab-cards">${y.map(e=>this.photoCard(e))}</div>
        </div>
        <button type="button" class="ab-more" aria-expanded=${this.bioOpen?"true":"false"} aria-controls="ab-bio-more"
          @click=${()=>{this.bioOpen=!this.bioOpen}}>
          ${this.bioOpen?"Show less":"Read more"}<sc-icon name=${this.bioOpen?"lucide-chevron-up":"lucide-chevron-down"}></sc-icon>
        </button>
      </div>
    </section>`}projects(){return a`<section aria-labelledby="ab-projects-h">
      <h2 id="ab-projects-h">Projects</h2>
      <div class="ab-projects">
        ${x.map(e=>a`<article class="ab-project">
          <div class="ab-project-head">
            <img class="ab-project-logo ${e.logoTile?"is-tile":""}" src=${e.logo} alt="" width="28" height="28" />
            <h3 class="ab-project-name">${e.name}</h3>
          </div>
          <p class="ab-project-sub">${e.subtitle}</p>
          <p class="ab-project-desc">${e.description} ${e.here?a`<span class="ab-here"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon>You're in it now.</span>`:this.out(e.url,e.linkLabel)}</p>
          ${e.here?a`<div class="ab-shot"><img src=${e.shotLight} alt=${`${e.name} screenshot`} loading="lazy" /></div>`:a`<a class="ab-shot" href=${e.url} target="_blank" rel="noopener" aria-label=${`Open ${e.name}`}>
                <img class="is-light-only" src=${e.shotLight} alt=${`${e.name} screenshot`} loading="lazy" />
                <img class="is-dark-only" src=${e.shotDark} alt=${`${e.name} screenshot`} loading="lazy" />
              </a>`}
        </article>`)}
      </div>
    </section>`}photoCard(e){const s=this.slide[e.key]??(e.cover?-1:0),t=s>=0?e.slides[s]:{image:e.cover},i=e.slides.length,o=s>=0&&e.slides.some(n=>n.text);return a`<div class="ab-card ${t.image?"":"is-night"}">
      <button type="button" class="ab-card-hit" aria-label=${`${e.label}. ${s>=0?`Photo ${s+1} of ${i}. `:""}Show the next one.`}
        @click=${()=>this.step(e,1)}>
        ${t.image?a`<img src=${t.image} alt="" loading="lazy" />`:h}
        ${t.text?a`<span class="ab-card-text">${t.text}</span>`:h}
        ${o?a`<span class="ab-card-count">${s+1}/${i}</span>`:h}
        <span class="ab-card-label">${e.label}</span>
      </button>
      ${s>=0&&i>1?a`
        <button type="button" class="ab-card-step is-prev" aria-label="Previous photo" @click=${n=>this.step(e,-1,n)}><sc-icon name="lucide-chevron-left"></sc-icon></button>
        <button type="button" class="ab-card-step is-next" aria-label="Next photo" @click=${n=>this.step(e,1,n)}><sc-icon name="lucide-chevron-right"></sc-icon></button>`:h}
    </div>`}experience(){return a`<section aria-labelledby="ab-exp-h">
      <h2 id="ab-exp-h">Experience</h2>
      <div class="ab-jobs">${w.map(e=>a`<div class="ab-job">
        <img class="ab-job-logo" src=${e.logo} alt="" width="40" height="40" loading="lazy" />
        <div class="min-w-0">
          <div class="ab-job-top"><span class="ab-job-role">${e.role}</span><span class="ab-job-dates">${e.dates}</span></div>
          <div class="ab-job-org">${e.org}</div>
          <ul>${e.bullets.map(s=>a`<li>${s}</li>`)}</ul>
        </div>
      </div>`)}</div>
    </section>`}contact(){return a`<section aria-labelledby="ab-contact-h">
      <h2 id="ab-contact-h">${p.heading}</h2>
      <div class="ab-contact">
        <div class="ab-contact-text">
          <p><strong>${p.lead}</strong></p>
          <p>${p.body}</p>
          <div class="ab-links">${p.links.map(e=>a`<a href=${e.url} target="_blank" rel="noopener">${j(e.icon)}${e.label}</a>`)}</div>
        </div>
        ${this.sent?a`<p class="ab-form-note" role="status">Thanks, got it. I will reply within a day.</p>`:a`<form class="ab-form" @submit=${this.send}>
              <div class="ab-form-row">
                <input name="name" maxlength="120" placeholder="Name (optional)" autocomplete="name" aria-label="Name (optional)" />
                <input name="email" type="email" maxlength="160" placeholder="Email" autocomplete="email" aria-label="Email" required />
              </div>
              <textarea name="message" placeholder="Write a message..." maxlength="1000" aria-label="Message" required></textarea>
              ${this.sendError?a`<p class="ab-form-note is-error" role="alert">${this.sendError}</p>`:h}
              <button class="ab-send" type="submit" ?disabled=${this.sending}>${this.sending?"Sending…":"Send message"}</button>
            </form>`}
      </div>
    </section>`}render(){return a`<div class="ab-root"><div class="ab-page">
      ${this.bio()}
      ${this.projects()}
      ${this.experience()}
      ${this.contact()}
      <footer class="ab-footer">
        <p class="ab-footer-ar" lang="ar">${u.arabic}</p>
        <p class="ab-footer-en">${u.english}</p>
      </footer>
    </div></div>`}};c([d()],r.prototype,"slide",2);c([d()],r.prototype,"sending",2);c([d()],r.prototype,"sent",2);c([d()],r.prototype,"sendError",2);c([d()],r.prototype,"bioOpen",2);r=c([v("about-section")],r);export{r as AboutSection};
