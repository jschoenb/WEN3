// Die Web Component <profile-card>
class ProfileCard extends HTMLElement {

  static  observedAttributes = ['name', 'role'];
  constructor() {
    super();
    // Shadow DOM: kapselt Struktur und Styles der Komponente
    this.attachShadow({ mode: 'open' });
    //TODO: Template holen und KLONEN (true = inkl. aller Kinder).
    const template = document.querySelector('#profile-card-template');
    this.shadowRoot.append(template.content.cloneNode(true));
  }

  // Wird aufgerufen, wenn sich ein beobachtetes Attribut ändert
  attributeChangedCallback() {
    this.#render();
  }

  // Wird aufgerufen, sobald das Element ins DOM eingefügt wird
  connectedCallback() {
    this.#render();
  }

  // Nur die veränderlichen Teile aktualisieren, das Template bleibt unangetastet.
  // textContent statt innerHTML: kein Risiko für HTML-Injection.
  #render() {
    //TODO: Name und Rolle aus Attributen holen und in die Karte schreiben.
    this.shadowRoot.querySelector(".name").textContent =
        this.getAttribute("name") ?? "Unbekannt";
    this.shadowRoot.querySelector(".role").textContent =
        this.getAttribute("role") ?? "";
  }
}

// Tag-Namen registrieren (muss einen Bindestrich enthalten!)
customElements.define('profile-card', ProfileCard);
