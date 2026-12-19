import{A as l,b as e}from"./index-Dpdjdjv3.js";function c(a){return e`<div class="vc-compose">
    <textarea class="vc-input" rows="1" maxlength=${a.max} placeholder=${a.placeholder} aria-label=${a.label}
      @input=${a.onInput} @keydown=${a.onKey}></textarea>
    ${a.chars>=a.max*.8?e`<span class="vc-count ${a.chars>=a.max?"is-full":""}" aria-live="polite">${a.chars} / ${a.max}</span>`:l}
    <button type="button" class="vc-send" aria-label="Send" ?disabled=${a.busy||!a.canSend} @click=${a.onSend}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/></svg>
    </button>
  </div>`}export{c};
