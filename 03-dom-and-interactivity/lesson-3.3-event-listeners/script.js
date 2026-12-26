// ==========================================
// MODULE 3 - LESSON 3.3
// FINAL VERSION - INTERACTIVE TASK MANAGEMENT
// Developer: Sindi Livingstone
// ==========================================


// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const startButton = document.getElementById("startButton");
const message = document.getElementById("message");

const taskInput = document.getElementById("taskInput");
const taskPreview = document.getElementById("taskPreview");

const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const formMessage = document.getElementById("formMessage");

const submittedTasks = document.getElementById("submittedTasks");

const totalTasksDisplay = document.getElementById("totalTasks");
const completedTasksDisplay = document.getElementById("completedTasks");
const pendingTasksDisplay = document.getElementById("pendingTasks");


// ==========================================
// 2. CLICK COUNTER
// ==========================================

let clickCount = 0;

startButton.addEventListener("click", function() {

    clickCount++;

    if (clickCount === 1) {
        message.textContent = "Button clicked 1 time";
    } else {
        message.textContent = `Button clicked ${clickCount} times`;
    }

    message.style.color = "green";

    console.log(`Clicks: ${clickCount}`);

});


// ==========================================
// 3. LIVE TASK PREVIEW
// ==========================================

taskInput.addEventListener("input", function() {

    const taskText = taskInput.value;

    if (taskText.trim() === "") {
        taskPreview.textContent = "Task Preview: Nothing entered yet.";
    } else {
        taskPreview.textContent = `Task Preview: ${taskText}`;
    }

});


// ==========================================
// 4. KEYBOARD EVENTS
// ==========================================

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        const taskText = taskInput.value.trim();

        if (taskText !== "") {
            taskPreview.textContent = `Task submitted: ${taskText}`;
            console.log(`Task submitted: ${taskText}`);
        } else {
            console.log("Cannot submit an empty task.");
        }

    } else if (event.key === "Escape") {

        taskInput.value = "";
        taskPreview.textContent = "Task Preview: Nothing entered yet.";

        console.log("Task input cleared.");

    }

});


// ==========================================
// 5. UPDATE TASK STATISTICS
// ==========================================

function updateStatistics() {

    const total = submittedTasks.children.length;

    const completed = submittedTasks.querySelectorAll(".completed").length;

    const pending = total - completed;

    totalTasksDisplay.textContent = `Total Tasks: ${total}`;

    completedTasksDisplay.textContent = `Completed Tasks: ${completed}`;

    pendingTasksDisplay.textContent = `Pending Tasks: ${pending}`;

}


// ==========================================
// 6. HANDLE TASK FORM SUBMISSION
// ==========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskTitle.value.trim();

    if (title === "") {

        formMessage.textContent = "Please enter a task title.";
        formMessage.style.color = "red";

        return;
    }

    // Create task element
    const newTask = document.createElement("li");

    // Create task title
    const taskText = document.createElement("span");

    taskText.textContent = title;

    newTask.appendChild(taskText);


    // CREATE COMPLETE BUTTON

    const completeButton = document.createElement("button");

    completeButton.textContent = "Complete";
    completeButton.type = "button";

    newTask.appendChild(completeButton);

    completeButton.addEventListener("click", function() {

        taskText.classList.add("completed");

        completeButton.textContent = "Completed";

        completeButton.disabled = true;

        updateStatistics();

    });


    // CREATE DELETE BUTTON

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    deleteButton.type = "button";

    newTask.appendChild(deleteButton);

    deleteButton.addEventListener("click", function() {

        newTask.remove();

        updateStatistics();

    });


    // ADD TASK TO WEBPAGE

    submittedTasks.appendChild(newTask);

    updateStatistics();

    formMessage.textContent = `Task created: ${title}`;
    formMessage.style.color = "green";

    taskTitle.value = "";

});


// ==========================================
// 7. INITIAL STATISTICS
// ==========================================

updateStatistics();

console.log("Lesson 3.3 completed successfully!");
