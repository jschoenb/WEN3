/**
 * Created by p23460 on 18.11.2016.
 */
//=================================================
//Tests
//=================================================

import Person from './person.js';
import Newsletter from "./newsletter.js";

window.onload = function(){
    let newsletter = new Newsletter();

    newsletter.addEventListener("newsletter-send", function(event){
        console.log(event);
        let div = document.querySelector("#eventDiv");
        div.innerHTML += `<p>${event.detail.message}</p>`;
    });

    let person1 = new Person("Max", "Mustermann");
    person1.register(newsletter);

    newsletter.send("Erste Nachricht vom KWM Newsletter");

    person1.deregister(newsletter);
    newsletter.send("Frohe Weihnachten und ein gutes neues Jahr");
}




