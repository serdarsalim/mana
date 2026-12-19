import{a as f,n as p,c,w as u,b as $,r as h,d as v}from"./index-Dpdjdjv3.js";var g=Object.defineProperty,y=Object.getOwnPropertyDescriptor,d=(e,i,r,o)=>{for(var a=o>1?void 0:o?y(i,r):i,l=e.length-1,b;l>=0;l--)(b=e[l])&&(a=(o?b(i,r,a):b(a))||a);return o&&a&&g(i,r,a),a};const m=["M 100 600 q 0 -500, 500 -500 t 500 500 t -500 500 T 100 600 z","M 100 600 q -50 -400, 500 -500 t 450 550 t -500 500 T 100 600 z","M 100 600 q 0 -400, 500 -500 t 400 500 t -500 500 T 100 600 z","M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z","M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z","M 100 600 q 100 -600, 500 -500 t 400 500 t -500 500 T 100 600 z"],t=e=>h(`path("${m[e-1]}")`),s=200;let n=class extends c{constructor(){super(...arguments),this.label="teleporting to the office…"}render(){const e=[0,2,1,3],i=[1,2,3,4,1,2,3,4].map((r,o)=>u`<g class="blob b${r}${o>3?" alt":""}"><path d=${m[e[r-1]]}></path></g>`);return $`<div class="orb" aria-hidden="true"><svg viewBox="0 0 1200 1200">${i}</svg></div><span class="label">${this.label}</span>`}};n.styles=f`
    :host { display: grid; place-items: center; align-content: center; gap: .25rem; font-size: .875rem; letter-spacing: .04em;
      --glow: #101030; --blob-1: #984ddf; --blob-2: #4344ad; --blob-3: #74d9e1; --blob-4: #050515; }
    .orb { position: relative; width: ${s}px; height: ${s}px; display: grid; place-items: center; }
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
    @keyframes blob-1 { 0% { d: ${t(1)}; } 30% { d: ${t(2)}; } 70% { d: ${t(3)}; } 100% { d: ${t(4)}; } }
    @keyframes blob-2 { 0% { d: ${t(3)}; } 40% { d: ${t(5)}; } 80% { d: ${t(2)}; } 100% { d: ${t(6)}; } }
    @keyframes blob-3 { 0% { d: ${t(2)}; } 35% { d: ${t(4)}; } 75% { d: ${t(6)}; } 100% { d: ${t(3)}; } }
    @keyframes blob-4 { 0% { d: ${t(4)}; } 30% { d: ${t(6)}; } 70% { d: ${t(2)}; } 100% { d: ${t(5)}; } }
    @keyframes rotate { to { transform: rotate(360deg); } }
    @keyframes fade { 50% { opacity: .5; } }
    @media (prefers-reduced-motion: reduce) { .blob, .blob path, .label { animation: none; } }
  `;d([p()],n.prototype,"label",2);n=d([v("office-orb")],n);
