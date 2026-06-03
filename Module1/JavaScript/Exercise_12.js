function registerUser() {

    setTimeout(() => {

        fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: "Imran"
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log("Success");
            console.log(data);
        })
        .catch(() => {
            console.log("Failed");
        });

    }, 2000);
}

registerUser();