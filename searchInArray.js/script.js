
// Predefined array
let cars = ["audi", "bmw", "tata", "honda", "toyota", "swift"];

// Display array
function displayArray(foundIndex = -1) {

    let list = document.getElementById("arrayList");

    list.innerHTML = "";

    cars.forEach(function(car, index) {

        let span = document.createElement("span");

        span.textContent = car;
        span.className = "car";

        // Highlight matching value
        if (index === foundIndex) {
            span.classList.add("highlight");
        }

        list.appendChild(span);

    });
}

// Search function
function searchArray() {

    let input = document.getElementById("searchInput").value;

    let searchValue = input.trim().toLowerCase();

    let index = cars.indexOf(searchValue);

    let result = document.getElementById("result");

    if (searchValue === "") {
        result.innerHTML = "Please enter a car name";
        displayArray();
    }

    else if (index !== -1) {

        result.innerHTML = "Found: " + cars[index];

        displayArray(index);

    }

    else {

        result.innerHTML = "Not Found!";

        displayArray();

    }
}

// Display all cars when page loads
displayArray();
