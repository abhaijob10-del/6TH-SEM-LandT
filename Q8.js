const base = "https://jsonplaceholder.typicode.com";

fetch(base + "/users")
    .then(response => response.json())
    .then(users => {
        users.forEach(user => console.log("Q8:", user.name));
    });
