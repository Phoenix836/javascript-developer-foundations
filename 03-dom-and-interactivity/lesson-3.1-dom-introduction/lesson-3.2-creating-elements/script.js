// ==========================================
// MODULE 3 - LESSON 3.2
// DYNAMIC TASKS AND CSS CLASSES
// Developer: Sindi Livingstone
// ==========================================


// ==========================================
// STEP 1: SELECT HTML ELEMENTS
// ==========================================

const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");


// ==========================================
// STEP 2: CREATE TASK ARRAY
// ==========================================

const tasks = [
    "Complete JavaScript lesson",
    "Update GitHub portfolio",
    "Review Task Manager code",
    "Practise DOM manipulation"
];


// ==========================================
// STEP 3: CREATE TASK ELEMENTS
// ==========================================

tasks.forEach(function(task, index) {

    const newTask = document.createElement("p");

    newTask.textContent = `Task ${index + 1}: ${task}`;

    // Apply normal task styling
    newTask.classList.add("task");

    taskList.appendChild(newTask);

});


// ==========================================
// STEP 4: MARK TASK 1 AS COMPLETED
// ==========================================

const firstTask = taskList.children[0];

firstTask.classList.add("completed");

console.log("Task 1 marked as completed.");


// ==========================================
// STEP 5: REMOVE TASK 2
// ==========================================

const secondTask = taskList.children[1];

secondTask.remove();

console.log("Task 2 removed.");


// ==========================================
// STEP 6: UPDATE TASK COUNTER
// ==========================================

const totalTasks = taskList.children.length;

taskCount.textContent = `Total Tasks: ${totalTasks}`;


// ==========================================
// STEP 7: DISPLAY REMAINING TASKS
// ==========================================

console.log("=== REMAINING TASKS ===");

Array.from(taskList.children).forEach(function(task) {

    console.log(task.textContent);

});

console.log(`Total Tasks: ${totalTasks}`);