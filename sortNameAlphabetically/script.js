
// Create an array to store names
let names = [];

// Function to add name
function addName() {

    let input = document.getElementById("nameInput");

    let name = input.value.trim();

    if (name === "") {
        alert("Please enter a name");
        return;
    }

    // Add name to array
    names.push(name);

    input.value = "";

    displayNames();
}

// Function to display names
function displayNames() {

    let list = document.getElementById("nameList");

    list.innerHTML = "";

    names.forEach(function(name) {

        let li = document.createElement("li");

        li.textContent = name;

        list.appendChild(li);

    });
}

// Function to sort names
function sortNames() {

    // Sort alphabetically
    names.sort(function(a, b) {
        return a.toLowerCase().localeCompare(b.toLowerCase());
    });

    displayNames();
}

// Function to reset names
function resetNames() {

    names = [];

    document.getElementById("nameInput").value = "";

    displayNames();
}
