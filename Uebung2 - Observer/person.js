export default class Person{
    #firstName;
    #lastName;
    #cb;
    constructor(firstName, lastName) {
        this.#firstName = firstName;
        this.#lastName = lastName;
        this.#cb = null
    }

    register(newsletter) {
        /*newsletter.addEventListener("newsletter-send", (e)=>{
            console.log(this);
            console.log(e);
            this.#receivedMessage(e);
        });*/
        this.#cb = this.#receivedMessage.bind(this);
        newsletter.addEventListener("newsletter-send",this.#cb);
    }

    deregister(newsletter) {
        newsletter.removeEventListener("newsletter-send",this.#cb);
    }

    #receivedMessage(customEvent) {
        console.log(customEvent);
        console.log(`${this.#firstName} ${this.#lastName} received the following message: ${customEvent.detail.message}`);
    }
}





