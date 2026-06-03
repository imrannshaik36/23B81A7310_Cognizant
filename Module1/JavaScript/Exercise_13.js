function submitForm(data) {

    debugger;

    console.log("Form Started");

    console.log("Payload:", data);

    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        console.log("Success");
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });
}

submitForm({
    name: "Imran"
});