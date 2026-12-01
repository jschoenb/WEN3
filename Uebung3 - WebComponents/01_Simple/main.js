import {MyCounter} from './my-counter.js';

const myCounter = new MyCounter();
myCounter.setAttribute("val", "1");
document.body.appendChild(myCounter);

myCounter.addEventListener("counter-changed", (event) => {
    alert(`Counter changed to ${event.detail.count}`);
})