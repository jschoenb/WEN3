export default class Person{
    #firstName;
    #lastName;
    #cb;
    constructor(firstName, lastName) {
        this.#firstName = firstName;
        this.#lastName = lastName;
        this.#cb = null;
    }

    register(newsletter) {
        //newsletter.addEventListener("newsletter-send", this.#receivedMessage.bind(this));
        /*newsletter.addEventListener("newsletter-send", function(e){
            console.log(this);
            this.#receivedMessage(e);
        });*/
        this.#cb = (e) => this.#receivedMessage(e);
        newsletter.addEventListener("newsletter-send", this.#cb);
    }

    deregister(newsletter) {
        newsletter.removeEventListener("newsletter-send", this.#cb);
    }

    #receivedMessage(customEvent) {
        console.log(this);
        console.log(customEvent);
        console.log(`${this.#firstName} ${this.#lastName} received the following message: ${customEvent.detail.message}`);
    }
}





