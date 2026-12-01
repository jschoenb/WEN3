class MyCounterSlot extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.count = 0;
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = this.template();
        this.shadowRoot.querySelector("button").addEventListener("click", () => {
            this.count++;
            this.shadowRoot.querySelector("#counter").textContent = `Anzahl: ${this.count}`;
            this.dispatchEvent(new CustomEvent("counter-changed", {
                detail: { count: this.count },
                bubbles: true,
                composed: true
            }));
        });
    }

    template() {
        return `
          <style>
            button {
              font-size: 1rem;
              padding: 0.5em 1em;
            }
            /*Style für von außen eingeschobene Slots*/
            ::slotted(span) { 
              margin-left: 1em;
              color: grey;
            }
          </style>
          <button>
            <slot></slot>
          </button>
          <slot name="extra"></slot>
          <span id="counter">Anzahl: ${this.count}</span>
        `;
    }
}

customElements.define('my-counter-slot', MyCounterSlot);
