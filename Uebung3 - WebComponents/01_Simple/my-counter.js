export class MyCounter extends HTMLElement {
    static observedAttributes = ['val'];

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.count = 0;
        this.shadowRoot.innerHTML = this.#template();
        this.shadowRoot.querySelector("button")
            .addEventListener('click', () => this.#increment());
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'val') {
            const parsed = parseInt(newValue);
            this.count = Number.isNaN(parsed) ? 0 : parsed;
            this.#render();
        }
    }

    #template() {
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

    #render() {
        this.shadowRoot.querySelector("button").textContent = `Count: ${this.count}`;
    }

    #increment() {
        this.count++;
        this.#render();
        this.dispatchEvent(new CustomEvent('count-changed', {
            detail: { count: this.count },
            bubbles: true,
            composed: true
        }));
    }
}

customElements.define('my-counter', MyCounter);
