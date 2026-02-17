let input = document.getElementById("email"),
    meeage = document.querySelector(".error"),
    form = document.forms[0],
    card = document.querySelector(".card"),
    btn = document.querySelector("button"),
    pattern = /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim;



input.addEventListener("blur", () => {

    if (input.value.match(pattern) && input.value.length > 0) {
        if (input.classList.contains("error")) {
            input.classList.remove("error");
        }
        meeage.textContent = "";
        card.style.transition = "opacity 1s ease";
        card.style.opacity = "0";

        setTimeout(() => card.remove(), 1000);

        createMessage();

    } else {
        input.classList.add("error");
        meeage.textContent = "valid email required";
    }
})

form.onsubmit = (e) => {
    input.blur();
    e.preventDefault();
}

function createMessage() {
    let message = document.createElement("div");
    message.classList.add("message");
    setTimeout(() => card.style.opacity = "1 !important", 1000);
    message.innerHTML = `
        <img src="./assets/images/icon-success.svg" alt="illustration-thank-you">
        <h1>Thanks for subscribing!</h1>
        <p>A confirmation email has been sent to <span>${input.value}</span>. 
        Please open it and click the button inside to confirm your subscription.</p>
        <button>Dismiss message</button>
    `;
    console.log(message);
    document.body.appendChild(message);
    // card.after(message);
}