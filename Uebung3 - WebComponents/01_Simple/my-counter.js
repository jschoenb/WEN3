export class MyCounter extends HTMLElement {
    static observedAttributes = ['val'];

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.count = 0;
    }

    connectedCallback() {
        this.button = document.createElement('button');
        this.shadowRoot.appendChild(this.button);
        //this.count = Number(this.getAttribute('val')) || 0;
        this.count = this.getAttribute("val") ? Number(this.getAttribute("val")) : 0;
        this.button.textContent = `Count: ${this.count}`;
        this.button.addEventListener('click', () => this.increment());
    }

    attributeChangedCallback(name,oldValue,newValue){
        console.log(`Attribute ${name} has changed form ${oldValue} to ${newValue}`);
    }

    increment() {
        this.count++;
        this.button.textContent = `Count: ${this.count}`;

        this.button.dispatchEvent(new CustomEvent("counter-changed",{
            detail: { count: this.count },
            bubbles: true,
            composed: true
        }))
    }
}

customElements.define('my-counter', MyCounter);
