const container = document.querySelector("#events");

const card = document.createElement("div");
card.textContent = "Music Fest";

container.appendChild(card);

function register() {
    card.textContent = "Registered Successfully";
}

function cancel() {
    card.textContent = "Registration Cancelled";
}