// Hilfsfunktion: Template per id holen und klonen
const cloneTemplate = (id) => document.getElementById(id).content.cloneNode(true);

/** <todo-item>: zeigt ein Todo an und meldet Benutzeraktionen per Event. */
export class TodoItem extends HTMLElement {
  #task = null;
  #refs;

  constructor() {
    super();
    this.attachShadow({mode:'open'}).append(cloneTemplate('todo-item-template'));
    this.#refs = {
      title: this.shadowRoot.querySelector('.title'),
      description: this.shadowRoot.querySelector('.description'),
      check: this.shadowRoot.querySelector('.check'),
    }
  }

  connectedCallback() {
    // Das <ul>/<li> steckt in verschiedenen Shadow DOMs, daher ARIA-Rolle am Host
    this.setAttribute('role', 'listitem');
  }

  set task(task) {
    this.#task = task;
    this.dataset.id = task.id;
    this.#render();
  }

  get task() {
    return this.#task;
  }

  // bubbles + composed: das Event verlässt das Shadow DOM und erreicht den Controller
  #emit(type, detail) {
    //TODO
  }

  // textContent statt innerHTML: kein HTML aus Benutzereingaben wird ausgeführt
  #render() {
    const { title, description, complete } = this.#task;
    this.#refs.title.textContent = title;
    this.#refs.description.textContent = description;
    this.#refs.check.checked = complete;
  }
}

if (!customElements.get('todo-item')) customElements.define('todo-item', TodoItem);


/** <todo-list>: hört auf das Model und hält die <todo-item>-Elemente aktuell. */
export class TodoList extends HTMLElement {
  #model = null;
  #listeners = null;
  #refs;

  constructor() {
    super();
    this.attachShadow({mode:'open'}).append(cloneTemplate('todo-list-template'));
    this.#refs = {
        list: this.shadowRoot.querySelector('.list'),
        empty: this.shadowRoot.querySelector('.empty')
    }
  }

  // Das Model wird von außen (Controller) hineingegeben: die View kennt kein Singleton
  set model(model) {
    this.#unbind();
    this.#model = model;
    if (this.isConnected) this.#bind();
  }

  get model() {
    return this.#model;
  }

  connectedCallback() {
    if (this.#model && !this.#listeners) this.#bind();
  }

  disconnectedCallback() {
    this.#unbind();
  }

  #bind() {
    this.#listeners = {
      'task-added' : (e)=> this.#add(e.detail.task),
    }
    for(const [type, listener] of Object.entries(this.#listeners)){
        this.#model.addEventListener(type, listener);
    }
    //this.addCb= (e)=> this.#add(e.detail.task.id)
    //this.#model.addEventListener('task-adde',this.addCb );
    this.#renderAll();
  }

  #unbind() {
    //this.#model.removeEventListener('task-added', this.addCb);
    if(!this.#model || !this.#listeners) return;
    for(const [type, listener] of Object.entries(this.#listeners)){
      this.#model.removeEventListener(type, listener);
    }
    this.#listeners = null;
  }

  #renderAll() {

    this.#refs.list.replaceChildren(...this.#model.getAll().map(task => this.#createItem(task)));
    //Was macht die Zeile genau? Erkläre mir alles Schritt für Schritt.
    //1. this.#model.getAll() ruft die Methode getAll() des Modells auf, die eine Kopie aller Todos als Array zurückgibt.
    //2. .map(task => this.#createItem(task)) erstellt für jedes Todo im Array ein neues <todo-item>-Element, indem es die Methode #createItem aufruft.
    //3. ... (Spread-Operator) entpackt das resultierende Array von <todo-item>-Elementen in einzelne Argumente.
    //4. this.#refs.list.replaceChildren(...) ersetzt alle aktuellen Kinder des Listenelements durch die neuen <todo-item>-Elemente, die für jedes Todo im Model erstellt werden.
    // Sie ersetzt alle Kinder des Listenelements durch neue <todo-item>-Elemente, die für jedes Todo im Model erstellt werden.
    this.#updateEmptyState();
  }

  #createItem(task) {
    const item = document.createElement('todo-item');
    item.task = task;
    return item;
  }

  #find(id) {
    return [...this.#refs.list.children].find((el) => el.dataset.id === id);
  }

  #add(task) {
    this.#refs.list.append(this.#createItem(task));
    this.#updateEmptyState();
  }

  #remove(id) {
    this.#find(id)?.remove();
    this.#updateEmptyState();
  }

  #update(task) {
    const item = this.#find(task.id);
    if (item) item.task = task;
  }

  #updateEmptyState() {
    this.#refs.empty.hidden = this.#refs.list.children.length > 0;
  }
}

if (!customElements.get('todo-list')) customElements.define('todo-list', TodoList);
