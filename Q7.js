const base = "https://jsonplaceholder.typicode.com";

fetch(base + "/users/3")
    .then(response => response.json())
    .then(user => console.log("Q7:", user.phone));
