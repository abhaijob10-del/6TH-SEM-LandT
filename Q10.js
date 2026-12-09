const base = "https://jsonplaceholder.typicode.com";

fetch(base + "/users/1")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }
        return response.json();
    })
    .then(user => console.log("Q10:", user))
    .catch(error => console.log("Error occurred: " + error.message));
