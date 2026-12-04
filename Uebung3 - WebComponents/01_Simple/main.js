import {MyCounter} from "./my-counter.js";

const myCounter = new MyCounter();

let container = document.querySelector('#counter-container');
container.appendChild(myCounter);
myCounter.setAttribute('val', '10');
container.addEventListener('count-changed', (event) => {
    if(event.detail.count === 5) {
        alert("Ist dir fad? Du hast 5 mal geklickt!");
    }
});