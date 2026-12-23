
// Create an array to store tasks
let tasks = [];

// Function to add task
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    // Add task to array
    tasks.push(task);

    input.value = "";

    displayTasks();
}

// Function to display tasks
function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        li.textContent = task;

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = function() {
            deleteTask(index);
        };

        li.appendChild(deleteBtn);

        list.appendChild(li);

    });
}

// Function to delete task
function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}

// Function to clear all tasks
function clearAll() {

    tasks = [];

    displayTasks();
}
