import {MyCounter} from './my-counter.js';

const myCounter = new MyCounter();
myCounter.setAttribute("val", "1");
document.querySelector("#counter-container").appendChild(myCounter);

myCounter.addEventListener("counter-changed", (event) => {
    alert(`Counter changed to ${event.detail.count}`);
})

document.querySelector("#counter-container").addEventListener("counter-changed", (event) => {
    alert(`Counter changed to ${event.detail.count} in container`);
});