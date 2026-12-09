const base = "https://jsonplaceholder.typicode.com";

fetch(base + "/users/4")
    .then(response => response.json())
    .then(user => {
        console.log("Q9 Company: " + user.company.name);
        console.log("Q9 Website: " + user.website);
    });
