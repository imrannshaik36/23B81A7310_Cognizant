document.querySelector("#registerForm")
.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = this.elements["name"].value;
    const email = this.elements["email"].value;
    const selectedEvent = this.elements["event"].value;

    if (name === "" || email === "") {
        document.querySelector("#error").textContent =
            "All fields are required";
        return;
    }

    console.log(name, email, selectedEvent);
});