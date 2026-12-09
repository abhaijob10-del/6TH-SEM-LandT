const base = "https://jsonplaceholder.typicode.com";

fetch(base + "/users/1")
    .then(response => response.json())
    .then(user => console.log("Q6:", user.name));
