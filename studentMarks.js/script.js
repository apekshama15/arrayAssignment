
// Array to store marks
let marks = [];

// Function to add marks
function addMarks() {

    let input = document.getElementById("marksInput");

    let mark = Number(input.value);

    if (input.value === "" || mark < 0 || mark > 100) {
        alert("Enter marks between 0 and 100");
        return;
    }

    // Add mark to array
    marks.push(mark);

    input.value = "";

    alert("Marks added successfully!");
}

// Function to calculate marks
function calculate() {

    if (marks.length === 0) {
        alert("Please add marks first");
        return;
    }

    // Calculate total
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total = total + marks[i];
    }

    // Calculate average
    let average = total / marks.length;

    // Find highest and lowest marks
    let highest = Math.max(...marks);

    let lowest = Math.min(...marks);

    // Display results
    document.getElementById("result").innerHTML =
        "Total Marks: " + total + "<br>" +
        "Average Marks: " + average.toFixed(2) + "<br>" +
        "Highest Mark: " + highest + "<br>" +
        "Lowest Mark: " + lowest;
}

// Function to reset
function reset() {

    marks = [];

    document.getElementById("marksInput").value = "";

    document.getElementById("result").innerHTML = "";

}
