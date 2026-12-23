
// Create an array
let numbers = [];

// Function to add number
function addNumber() {

    let input = document.getElementById("numberInput");

    let num = Number(input.value);

    if (input.value === "" || !Number.isInteger(num)) {
        alert("Please enter a valid whole number");
        return;
    }

    // Add number to array
    numbers.push(num);

    input.value = "";

    displayNumbers();
}

// Function to display original array
function displayNumbers() {

    let original = document.getElementById("original");

    original.innerHTML = "";

    numbers.forEach(function(num) {

        original.innerHTML +=
            "<span class='number'>" + num + "</span>";

    });
}

// Function to show even numbers
function showEven() {

    let evenNumbers = numbers.filter(function(num) {
        return num % 2 === 0;
    });

    let even = document.getElementById("even");

    even.innerHTML = "";

    evenNumbers.forEach(function(num) {

        even.innerHTML +=
            "<span class='number'>" + num + "</span>";

    });

}

// Function to show odd numbers
function showOdd() {

    let oddNumbers = numbers.filter(function(num) {
        return num % 2 !== 0;
    });

    let odd = document.getElementById("odd");

    odd.innerHTML = "";

    oddNumbers.forEach(function(num) {

        odd.innerHTML +=
            "<span class='number'>" + num + "</span>";

    });

}

// Function to clear all arrays
function clearAll() {

    numbers = [];

    document.getElementById("numberInput").value = "";

    document.getElementById("original").innerHTML = "";
    document.getElementById("even").innerHTML = "";
    document.getElementById("odd").innerHTML = "";

}
