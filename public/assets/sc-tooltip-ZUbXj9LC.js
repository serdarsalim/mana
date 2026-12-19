import{j as y,a as m,n as a,c as b,b as g,d as $}from"./index-Dpdjdjv3.js";/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:A}=y,v=t=>t,B=t=>t.strings===void 0,f=()=>document.createComment(""),O=(t,e,s)=>{const i=t._$AA.parentNode,o=e===void 0?t._$AB:e._$AA;if(s===void 0){const p=i.insertBefore(f(),o),n=i.insertBefore(f(),o);s=new A(p,n,t,t.options)}else{const p=s._$AB.nextSibling,n=s._$AM,u=n!==t;if(u){let l;s._$AQ?.(t),s._$AM=t,s._$AP!==void 0&&(l=t._$AU)!==n._$AU&&s._$AP(l)}if(p!==o||u){let l=s._$AA;for(;l!==p;){const _=v(l).nextSibling;v(i).insertBefore(l,o),l=_}}}return s},j=(t,e,s=t)=>(t._$AI(e,s),t),E={},S=(t,e=E)=>t._$AH=e,D=t=>t._$AH,W=t=>{t._$AR(),t._$AA.remove()};var w=Object.defineProperty,L=Object.getOwnPropertyDescriptor,d=(t,e,s,i)=>{for(var o=i>1?void 0:i?L(e,s):e,p=t.length-1,n;p>=0;p--)(n=t[p])&&(o=(i?n(e,s,o):n(o))||o);return i&&o&&w(e,s,o),o};let h=class extends b{constructor(){super(...arguments),this.active=!1,this.placement="bottom-start",this.distance=4}render(){return g`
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
    `}};h.styles=m`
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
  `;d([a({type:Boolean,reflect:!0})],h.prototype,"active",2);d([a()],h.prototype,"placement",2);d([a({type:Number})],h.prototype,"distance",2);h=d([$("sc-popup")],h);var x=Object.defineProperty,C=Object.getOwnPropertyDescriptor,c=(t,e,s,i)=>{for(var o=i>1?void 0:i?C(e,s):e,p=t.length-1,n;p>=0;p--)(n=t[p])&&(o=(i?n(e,s,o):n(o))||o);return i&&o&&x(e,s,o),o};let r=class extends b{constructor(){super(...arguments),this.content="",this.placement="top",this.disabled=!1,this.trigger="hover focus",this.distance=6,this.open=!1,this.onEnter=t=>{const e=this.triggers();t.type.startsWith("mouse")&&e.has("hover")?this.show():t.type.startsWith("focus")&&e.has("focus")&&this.show()},this.onLeave=t=>{const e=this.triggers();t.type.startsWith("mouse")&&e.has("hover")?this.hide():t.type.startsWith("focus")&&e.has("focus")&&this.hide()},this.onClick=()=>{this.triggers().has("click")&&(this.open?this.hide():this.show())}}triggers(){return new Set(this.trigger.split(" ").filter(Boolean))}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this.onEnter),this.addEventListener("mouseleave",this.onLeave),this.addEventListener("focusin",this.onEnter),this.addEventListener("focusout",this.onLeave),this.addEventListener("click",this.onClick)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.onEnter),this.removeEventListener("mouseleave",this.onLeave),this.removeEventListener("focusin",this.onEnter),this.removeEventListener("focusout",this.onLeave),this.removeEventListener("click",this.onClick)}show(){this.disabled||this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0})))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})))}render(){return g`
      <sc-popup
        ?active=${this.open&&!this.disabled}
        placement=${this.placement}
        distance=${this.distance}
      >
        <span slot="anchor"><slot></slot></span>
        <div class="tooltip" role="tooltip">${this.content}</div>
      </sc-popup>
    `}};r.styles=m`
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
  `;c([a()],r.prototype,"content",2);c([a()],r.prototype,"placement",2);c([a({type:Boolean,reflect:!0})],r.prototype,"disabled",2);c([a()],r.prototype,"trigger",2);c([a({type:Number})],r.prototype,"distance",2);c([a({type:Boolean,reflect:!0})],r.prototype,"open",2);r=c([$("sc-tooltip")],r);export{D as M,W as h,S as p,B as r,j as u,O as v};
