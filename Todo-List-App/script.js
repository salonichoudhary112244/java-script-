
// HTML Elements
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let clearBtn = document.getElementById("clearBtn");

let allBtn = document.getElementById("allBtn");
let pendingBtn = document.getElementById("pendingBtn");
let completedBtn = document.getElementById("completedBtn");

let currentFilter = "all";


// Add Task Function

function addTask() {

    let taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.textContent = taskValue;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "black";
        }

        filterTasks();

    });

    deleteBtn.addEventListener("click", function() {
    li.remove();
    filterTasks();
});

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    filterTasks();
}


function filterTasks() {

    let tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(function(task) {

        let checkbox = task.querySelector("input");

        if (currentFilter === "all") {
            task.style.display = "flex";
        }

        else if (currentFilter === "pending") {
            task.style.display = checkbox.checked ? "none" : "flex";
        }

        else if (currentFilter === "completed") {
            task.style.display = checkbox.checked ? "flex" : "none";
        }

    });

}


// Add Button Event
addBtn.addEventListener("click", addTask);


// All Tasks
allBtn.addEventListener("click", function() {
    currentFilter = "all";
    filterTasks();
});

// Pending Tasks
pendingBtn.addEventListener("click", function() {
    currentFilter = "pending";
    filterTasks();
});

// Completed Tasks
completedBtn.addEventListener("click", function() {
    currentFilter = "completed";
    filterTasks();
});

// Clear All Tasks
clearBtn.addEventListener("click", function() {

    let confirmDelete = confirm("Are you sure you want to delete all tasks?");

    if (confirmDelete) {
        taskList.innerHTML = "";
    }

});