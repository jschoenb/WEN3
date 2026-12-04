// Hilfsfunktion: Template per id holen und klonen
const cloneTemplate = (id) => document.getElementById(id).content.cloneNode(true);

/** <todo-item>: zeigt ein Todo an und meldet Benutzeraktionen per Event. */
export class TodoItem extends HTMLElement {
  #task = null;
  #refs;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).append(cloneTemplate('todo-item-template'));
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
    const {title, description, complete} = this.#task;
    console.log(title);
    this.shadowRoot.querySelector('.title').textContent = title;
    this.shadowRoot.querySelector('.description').textContent = description;
    const check = this.shadowRoot.querySelector('.check');
    check.checked = complete;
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
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.append(cloneTemplate('todo-list-template'));
    this.#refs = {
      list: this.shadowRoot.querySelector('.list'),
      empty: this.shadowRoot.querySelector('.empty')
    };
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
      'task-added': (e) => this.#add(e.detail.task),
    }
    for (const [type, listener] of Object.entries(this.#listeners)) {
      this.#model.addEventListener(type, listener);
    }
    this.#renderAll();
  }

  #unbind() {
    if(!this.#model || this.#listeners) return;
    for (const [type, listener] of Object.entries(this.#listeners)) {
      this.#model.removeEventListener(type, listener);
    }
  }

  #renderAll() {
    this.#refs.list.replaceChildren(...this.#model.getAll().map(task=>this.#createItem(task)));
    this.#updateEmptyState();
    //Erklärung für die obige Zeile:
    //1. this.#model.getAll() holt alle Todos als Array
    //2. .map(task => this.#createItem(task)) erstellt für jedes Todo ein <todo-item> Element
    //3. ... (Spread-Operator) entpackt das Array in einzelne Elemente
    //4. this.#refs.list.replaceChildren(...) ersetzt den Inhalt der Liste mit den neuen <todo-item> Elementen
    /*let newTasks = this.#model.getAll();
    let newItems = [];
    for(let task of newTasks){
      newItems.push(this.#createItem(task));
    }
    this.#refs.list.replaceChildren();
    for(let item of newItems){
        this.#refs.list.append(item);
    }*/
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
