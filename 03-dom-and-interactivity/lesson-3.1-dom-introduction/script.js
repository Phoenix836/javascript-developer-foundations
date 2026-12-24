// ==========================================
// MODULE 3 - LESSON 3.1
// STYLING HTML ELEMENTS WITH JAVASCRIPT
// Developer: Sindi Livingstone
// ==========================================


// ==========================================
// STEP 1: SELECT HTML ELEMENTS
// ==========================================

const pageTitle = document.getElementById("pageTitle");

const tasks = document.querySelectorAll(".task");

const taskCount = document.getElementById("taskCount");


// ==========================================
// STEP 2: STYLE THE MAIN HEADING
// ==========================================

pageTitle.style.color = "navy";

pageTitle.style.fontSize = "36px";

pageTitle.style.padding = "10px";


// ==========================================
// STEP 3: COUNT TASKS
// ==========================================

const totalTasks = tasks.length;

taskCount.textContent = `Total Tasks: ${totalTasks}`;


// ==========================================
// STEP 4: NUMBER AND STYLE TASKS
// ==========================================

tasks.forEach(function(task, index) {

    const originalText = task.textContent;

    task.textContent = `Task ${index + 1}: ${originalText}`;

    task.style.backgroundColor = "lightgray";

    task.style.padding = "12px";

    task.style.marginBottom = "10px";

    task.style.borderRadius = "6px";

});


// ==========================================
// STEP 5: STYLE TASK COUNTER
// ==========================================

taskCount.style.color = "green";

taskCount.style.fontSize = "20px";

taskCount.style.fontWeight = "bold";


// ==========================================
// STEP 6: DISPLAY CONFIRMATION
// ==========================================

console.log("Task list styled successfully!");

console.log(`Total Tasks: ${totalTasks}`);