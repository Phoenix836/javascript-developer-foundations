// ==========================================
// JAVASCRIPT FUNDAMENTALS
// Developer: Sindi Livingstone
// GitHub Learning Portfolio
// ==========================================


// ==========================================
// LESSON 1.1 - HELLO WORLD
// ==========================================

console.log("Hello World!");
console.log("My name is Sindi.");
console.log("I am learning JavaScript fundamentals.");


// ==========================================
// LESSON 1.2 - VARIABLES
// ==========================================

const firstName = "Sindi";
let age = 46;

const profession = "Developer";
let currentlyLearning = "JavaScript";

console.log(firstName);
console.log(age);
console.log(profession);
console.log(currentlyLearning);


// ==========================================
// LESSON 1.3 - DATA TYPES
// ==========================================

const country = "South Africa";
const isLearning = true;
const yearsOfExperience = 27;
let currentLevel = "Beginner";

console.log(country);
console.log(isLearning);
console.log(yearsOfExperience);
console.log(currentLevel);


// Checking data types

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof profession);
console.log(typeof isLearning);


// ==========================================
// LESSON 1.4 - LAPTOP EXERCISE
// ==========================================

const product = "Laptop";
const price = 12000;
const isAvailable = true;

console.log(product);
console.log(price);
console.log(isAvailable);


// Checking laptop data types

console.log(typeof product);
console.log(typeof price);
console.log(typeof isAvailable);


// Understanding Boolean vs String

const availability = "true";

console.log(typeof isAvailable);  // boolean
console.log(typeof availability); // string


// ==========================================
// LESSON 1.5 - UNDERSTANDING BOOLEANS
// ==========================================

// Boolean values can only be true or false.

const isLoggedIn = true;
const hasPaid = false;
const isAdmin = false;
const accountActive = true;

console.log("=== BOOLEAN PRACTICE ===");

console.log(isLoggedIn);
console.log(hasPaid);
console.log(isAdmin);
console.log(accountActive);


// Checking Boolean data types

console.log(typeof isLoggedIn);
console.log(typeof hasPaid);
console.log(typeof isAdmin);
console.log(typeof accountActive);


// ==========================================
// BOOLEAN CONDITIONS - IF AND ELSE
// ==========================================

// JavaScript uses conditions to make decisions.

const orderPaid = false;

if (orderPaid === true) {
    console.log("Order can proceed.");
} else {
    console.log("Payment is still outstanding.");
}


// ==========================================
// COMPARISON OPERATORS
// ==========================================

// Checking whether an invoice is fully paid.

const invoiceAmount = 8000;
const amountReceived = 10000;

// >= means greater than or equal to.

const invoicePaid = amountReceived >= invoiceAmount;

console.log("Invoice paid:", invoicePaid);


// Calculate customer credit.

const customerCredit = Math.max(
    0,
    amountReceived - invoiceAmount
);

console.log("Customer credit:", customerCredit);


// ==========================================
// LOGICAL OPERATOR - AND (&&)
// ==========================================

// Both conditions must be true.

if (isLoggedIn && isAdmin) {
    console.log("Administrator access granted");
} else {
    console.log("Administrator access denied");
}


// ==========================================
// LOGICAL OPERATOR - OR (||)
// ==========================================

// At least one condition must be true.

const isManager = true;

if (isManager || isAdmin) {
    console.log("Report access granted");
} else {
    console.log("Report access denied");
}


// ==========================================
// LOGICAL OPERATOR - NOT (!)
// ==========================================

// The NOT operator reverses a Boolean value.

const isBlocked = false;

if (!isBlocked) {
    console.log("User may continue");
} else {
    console.log("User is blocked");
}


// ==========================================
// COMBINING LOGICAL OPERATORS
// ==========================================

// The user must:
// 1. Be logged in.
// 2. Have an active account.
// 3. Not be blocked.

if (isLoggedIn && accountActive && !isBlocked) {
    console.log("BCS access granted");
} else {
    console.log("BCS access denied");
}


// ==========================================
// END OF LESSON 1.5
// ==========================================
// ==========================================
// LESSON 1.6 - COMPARISON OPERATORS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 1.6 ===");

// 1. STRICT EQUALITY (===)
// Checks whether values and data types match.

console.log("Strict equality:", 5 === 5);
console.log("Different data types:", 5 === "5");

// 2. STRICT INEQUALITY (!==)
// Checks whether values or data types differ.

console.log("Strict inequality:", 5 !== 3);
console.log("Different types:", 5 !== "5");

// 3. GREATER THAN (>)

const stockAvailable = 15;
const stockRequired = 10;

console.log("Stock greater than required:",
    stockAvailable > stockRequired
);

// 4. LESS THAN (<)

const currentStock = 8;
const minimumStock = 10;

console.log("Stock below minimum:",
    currentStock < minimumStock
);

// 5. GREATER THAN OR EQUAL TO (>=)

const approvalLevel = 6;
const requiredApprovalLevel = 5;

console.log("Employee can approve:",
    approvalLevel >= requiredApprovalLevel
);

// 6. LESS THAN OR EQUAL TO (<=)

console.log("Stock warning required:",
    currentStock <= minimumStock
);

// 7. PRACTICAL BCS STOCK CHECK

if (stockAvailable >= stockRequired) {
    console.log("Order can proceed");
} else {
    console.log("Insufficient stock");
}

// 8. PRACTICAL BCS APPROVAL CHECK

if (approvalLevel >= requiredApprovalLevel) {
    console.log("Approval permitted");
} else {
    console.log("Approval denied");
}

// ==========================================
// END OF LESSON 1.6
// ==========================================
// ==========================================
// LESSON 1.7 - ARITHMETIC OPERATORS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 1.7: ARITHMETIC OPERATORS ===");

// 1. ADDITION (+)

const additionItem1 = 3500;
const additionItem2 = 2500;

const additionTotal = additionItem1 + additionItem2;

console.log("Addition:", additionTotal);


// 2. STRING CONCATENATION

const stringItem1 = 3500;
const stringItem2 = "2500";

console.log("String concatenation:", stringItem1 + stringItem2);


// 3. CONVERTING STRINGS TO NUMBERS

const convertedTotal = stringItem1 + Number(stringItem2);

console.log("Converted addition:", convertedTotal);


// 4. SUBTRACTION (-)

const subtractionInvoice = 15000;
const subtractionPayment = 9000;

const subtractionBalance = subtractionInvoice - subtractionPayment;

console.log("Outstanding balance:", subtractionBalance);


// 5. MULTIPLICATION (*)

const multiplicationQuantity = 12;
const multiplicationPrice = 750;

const multiplicationTotal = multiplicationQuantity * multiplicationPrice;

console.log("Order total:", multiplicationTotal);


// 6. DIVISION (/)

const divisionExpense = 18000;
const divisionDepartments = 6;

const divisionResult = divisionExpense / divisionDepartments;

console.log("Expense per department:", divisionResult);


// 7. DIVISION BY ZERO

console.log("Division by zero:", 18000 / 0);


// 8. REMAINDER OPERATOR (%)

const packagingProducts = 58;
const packagingBoxSize = 12;

const remainingProducts = packagingProducts % packagingBoxSize;

console.log("Remaining products:", remainingProducts);


// 9. EXPONENTIATION (**)

const exponentBase = 4;
const exponentPower = 3;

const exponentResult = exponentBase ** exponentPower;

console.log("Exponentiation result:", exponentResult);


// 10. PRACTICAL BCS FINANCIAL FORECAST

const investmentAmount = 10000;
const annualGrowthRate = 0.05;
const investmentYears = 3;

const projectedValue =
    investmentAmount * (1 + annualGrowthRate) ** investmentYears;

console.log("Projected investment value:", projectedValue.toFixed(2));


// ==========================================
// END OF LESSON 1.7
// ==========================================
// ==========================================
// LESSON 1.8 - ASSIGNMENT OPERATORS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 1.8: ASSIGNMENT OPERATORS ===");

// 1. BASIC ASSIGNMENT (=)

let assignmentValue = 20;

console.log("Initial value:", assignmentValue);


// 2. ADDITION ASSIGNMENT (+=)

let additionStock = 50;

additionStock += 25;
additionStock += 10;

console.log("Stock after additions:", additionStock);


// 3. SUBTRACTION ASSIGNMENT (-=)

let subtractionStock = 200;

subtractionStock -= 45;
subtractionStock -= 30;
subtractionStock -= 25;

console.log("Stock after sales:", subtractionStock);


// 4. MULTIPLICATION ASSIGNMENT (*=)

let multiplicationValue = 200;

multiplicationValue *= 3;
multiplicationValue *= 2;

console.log("Multiplication result:", multiplicationValue);


// 5. DIVISION ASSIGNMENT (/=)

let divisionValue = 36000;

divisionValue /= 12;
divisionValue /= 3;

console.log("Division result:", divisionValue);


// 6. REMAINDER ASSIGNMENT (%=)

let remainderProducts = 75;

remainderProducts %= 8;

console.log("Remaining products:", remainderProducts);


// 7. EXPONENTIATION ASSIGNMENT (**=)

let exponentiationValue = 3;

exponentiationValue **= 2;
exponentiationValue **= 2;

console.log("Exponentiation result:", exponentiationValue);


// 8. PRACTICAL BCS STOCK MANAGEMENT

let warehouseStock = 100;

// New delivery received
warehouseStock += 50;

// Customer purchases
warehouseStock -= 30;

// Additional customer purchase
warehouseStock -= 20;

console.log("Final warehouse stock:", warehouseStock);


// ==========================================
// END OF LESSON 1.8
// ==========================================

// ==========================================
// LESSON 1.9 - INCREMENT AND DECREMENT
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 1.9: INCREMENT AND DECREMENT ===");

// 1. INCREMENT OPERATOR (++)

let incrementStock = 10;

incrementStock++;

console.log("Stock after increment:", incrementStock);


// 2. MULTIPLE INCREMENTS

let completedJobs = 5;

completedJobs++;
completedJobs++;
completedJobs++;

console.log("Completed jobs:", completedJobs);


// 3. DECREMENT OPERATOR (--)

let decrementStock = 20;

decrementStock--;

console.log("Stock after decrement:", decrementStock);


// 4. MULTIPLE DECREMENTS

let openTickets = 12;

openTickets--;
openTickets--;
openTickets--;

console.log("Open tickets remaining:", openTickets);


// 5. POSTFIX INCREMENT

let postfixCounter = 5;

console.log("Postfix original value:", postfixCounter++);
console.log("Postfix updated value:", postfixCounter);


// 6. PREFIX INCREMENT

let prefixCounter = 5;

console.log("Prefix updated value:", ++prefixCounter);
console.log("Prefix final value:", prefixCounter);


// 7. COMBINING PREFIX AND POSTFIX

let combinedCounter = 5;

console.log("First:", combinedCounter++);
console.log("Second:", ++combinedCounter);
console.log("Third:", combinedCounter);


// 8. PRACTICAL BCS ORDER COUNTER

let processedOrders = 0;

processedOrders++;
processedOrders++;
processedOrders++;
processedOrders++;

console.log("Total processed orders:", processedOrders);


// ==========================================
// END OF LESSON 1.9
// ==========================================

// ==========================================
// LESSON 1.10 - CONDITIONAL LOGIC
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 1.10: CONDITIONAL LOGIC ===");


// 1. MULTIPLE CONDITIONS USING AND (&&)

const orderCustomerActive = true;
const orderPaymentReceived = false;
const orderStockAvailable = 50;
const orderStockRequired = 20;

if (
    orderCustomerActive &&
    orderPaymentReceived &&
    orderStockAvailable >= orderStockRequired
) {
    console.log("Order approved");
} else {
    console.log("Order cannot proceed");
}


// 2. ELSE IF - INVOICE STATUS

const invoiceTotal = 10000;
const invoicePayment = 6000;

if (invoicePayment >= invoiceTotal) {
    console.log("Invoice fully paid");
} else if (invoicePayment > 0) {
    console.log("Invoice partially paid");
} else {
    console.log("Invoice unpaid");
}


// 3. HANDLING CUSTOMER OVERPAYMENTS

const overpaymentInvoice = 10000;
const overpaymentReceived = 12000;

if (overpaymentReceived > overpaymentInvoice) {
    console.log("Invoice overpaid");

    const customerCredit =
        overpaymentReceived - overpaymentInvoice;

    console.log("Customer credit:", customerCredit);

} else if (overpaymentReceived === overpaymentInvoice) {
    console.log("Invoice fully paid");

} else if (overpaymentReceived > 0) {
    console.log("Invoice partially paid");

} else {
    console.log("Invoice unpaid");
}


// 4. NESTED CONDITIONS - EMPLOYEE APPROVAL

const employeeLoggedIn = false;
const employeeApprovalLevel = 8;

if (employeeLoggedIn) {

    if (employeeApprovalLevel >= 5) {
        console.log("Approval permitted");
    } else {
        console.log("Insufficient approval level");
    }

} else {
    console.log("Please log in");
}


// 5. PRACTICAL BCS ORDER APPROVAL

const bcsCustomerActive = true;
const bcsOrderAmount = 5000;
const bcsAmountPaid = 5000;
const bcsStockAvailable = 8;
const bcsStockRequired = 10;

if (bcsCustomerActive) {

    if (bcsAmountPaid >= bcsOrderAmount) {

        if (bcsStockAvailable >= bcsStockRequired) {

            console.log("Order approved");

        } else {

            console.log("Order pending: Insufficient stock");

        }

    } else {

        console.log("Order pending: Payment outstanding");

    }

} else {

    console.log("Order rejected: Customer account inactive");

}


// ==========================================
// END OF LESSON 1.10
// END OF MODULE 1 - JAVASCRIPT FUNDAMENTALS
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.1 - JAVASCRIPT LOOPS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.1: JAVASCRIPT LOOPS ===");


// 1. BASIC FOR LOOP

console.log("=== BASIC FOR LOOP ===");

for (let i = 1; i <= 5; i++) {
    console.log("Task", i);
}


// 2. FOR LOOP WITH INCREMENT OF 2

console.log("=== INCREMENT BY 2 ===");

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}


// 3. FOR LOOP WITH INCREMENT OF 3

console.log("=== INCREMENT BY 3 ===");

for (let i = 3; i <= 15; i += 3) {
    console.log(i);
}


// 4. COUNTING BACKWARDS

console.log("=== COUNTING BACKWARDS ===");

for (let i = 10; i >= 2; i -= 2) {
    console.log(i);
}


// 5. WHILE LOOP

console.log("=== WHILE LOOP ===");

let whileCounter = 2;

while (whileCounter <= 10) {
    console.log(whileCounter);
    whileCounter += 2;
}


// 6. DO...WHILE LOOP

console.log("=== DO WHILE LOOP ===");

let doWhileCounter = 8;

do {
    console.log(doWhileCounter);
    doWhileCounter += 2;
} while (doWhileCounter <= 5);


// 7. DO...WHILE WITH UPDATED VALUE FIRST

console.log("=== DO WHILE UPDATED VALUE ===");

let updatedCounter = 8;

do {
    updatedCounter += 2;
    console.log(updatedCounter);
} while (updatedCounter <= 5);


// 8. PRACTICAL TASK MANAGER EXAMPLE

console.log("=== TASK MANAGER EXAMPLE ===");

let totalTasks = 5;

for (let taskNumber = 1; taskNumber <= totalTasks; taskNumber++) {
    console.log("Processing Task", taskNumber);
}


// ==========================================
// END OF LESSON 2.1
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.2 - JAVASCRIPT FUNCTIONS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.2: JAVASCRIPT FUNCTIONS ===");


// 1. BASIC FUNCTION

function greetUser() {
    console.log("Welcome to my Task Manager!");
}

greetUser();


// 2. CALLING A FUNCTION MULTIPLE TIMES

function showMessage() {
    console.log("Task completed successfully!");
}

showMessage();
showMessage();


// 3. FUNCTION WITH ONE PARAMETER

function displayTask(taskName) {
    console.log("Task: " + taskName);
}

displayTask("Learn JavaScript");
displayTask("Build Task Manager");


// 4. FUNCTION WITH MULTIPLE PARAMETERS

function displayTaskDetails(taskName, priority) {
    console.log("Task: " + taskName);
    console.log("Priority: " + priority);
}

displayTaskDetails("Fix website", "High");
displayTaskDetails("Read documentation", "Low");


// 5. FUNCTION WITH RETURN VALUE

function calculateRemainingTasks(totalTasks, completedTasks) {
    return totalTasks - completedTasks;
}

const remainingTasks = calculateRemainingTasks(15, 7);

console.log("Remaining tasks:", remainingTasks);


// 6. USING RETURNED VALUES IN CALCULATIONS

function calculateTotal(price, quantity) {
    return price * quantity;
}

const taskTotal = calculateTotal(250, 4);

const finalTaskTotal = taskTotal + 100;

console.log("Final total:", finalTaskTotal);


// 7. PRACTICAL TASK MANAGER EXAMPLE

function createTask(taskName, priority) {
    console.log("New task created:");
    console.log("Task:", taskName);
    console.log("Priority:", priority);
}

createTask("Complete JavaScript lesson", "High");
createTask("Update GitHub portfolio", "Medium");


// ==========================================
// END OF LESSON 2.2
// ==========================================
// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.3 - JAVASCRIPT ARRAYS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.3: JAVASCRIPT ARRAYS ===");


// 1. CREATING AN ARRAY

const learningTasks = [
    "Learn JavaScript",
    "Update GitHub",
    "Build Task Manager"
];

console.log("Tasks:", learningTasks);


// 2. ACCESSING ARRAY ELEMENTS

console.log("First task:", learningTasks[0]);
console.log("Third task:", learningTasks[2]);


// 3. ARRAY LENGTH

console.log("Total tasks:", learningTasks.length);


// 4. ACCESSING THE LAST ELEMENT

console.log(
    "Last task:",
    learningTasks[learningTasks.length - 1]
);


// 5. UPDATING ARRAY ELEMENTS

const updateTasks = [
    "Create invoice",
    "Update website",
    "Review code",
    "Test application"
];

updateTasks[2] = "Fix JavaScript errors";

console.log("Updated task:", updateTasks[2]);
console.log("Array length:", updateTasks.length);


// 6. ADDING ELEMENTS USING PUSH

const addedTasks = [
    "Learn JavaScript",
    "Update GitHub"
];

addedTasks.push("Build Task Manager");
addedTasks.push("Test application", "Write documentation");

console.log("Tasks after adding:", addedTasks);
console.log("Total tasks:", addedTasks.length);


// 7. REMOVING ELEMENTS USING POP

const removalTasks = [
    "Create invoice",
    "Update website",
    "Review code",
    "Test application",
    "Commit to GitHub"
];

const removedTask = removalTasks.pop();

console.log("Removed task:", removedTask);
console.log("Remaining tasks:", removalTasks);
console.log("Remaining count:", removalTasks.length);


// 8. REMOVING MULTIPLE ELEMENTS

const multipleRemovalTasks = [
    "Task A",
    "Task B",
    "Task C",
    "Task D",
    "Task E"
];

multipleRemovalTasks.pop();
multipleRemovalTasks.pop();

console.log(
    "Tasks remaining after two removals:",
    multipleRemovalTasks.length
);


// 9. PRACTICAL TASK MANAGER EXAMPLE

const taskManagerTasks = [
    "Complete JavaScript lesson",
    "Update GitHub portfolio"
];

// Add a new task
taskManagerTasks.push("Build Task Manager");

// Update an existing task
taskManagerTasks[1] = "Commit latest lesson to GitHub";

// Display task information
console.log("Task Manager Tasks:", taskManagerTasks);
console.log("Total Task Manager Tasks:", taskManagerTasks.length);


// ==========================================
// END OF LESSON 2.3
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.4 - JAVASCRIPT ARRAY METHODS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.4: ARRAY METHODS ===");


// 1. PUSH - ADD TO END

const pushTasks = ["Learn JavaScript", "Update GitHub"];

pushTasks.push("Build Task Manager");

console.log("After push:", pushTasks);


// 2. POP - REMOVE FROM END

const popTasks = ["Task A", "Task B", "Task C"];

const poppedTask = popTasks.pop();

console.log("Removed with pop:", poppedTask);
console.log("Remaining tasks:", popTasks);


// 3. UNSHIFT - ADD TO BEGINNING

const unshiftTasks = [
    "Update GitHub",
    "Review code",
    "Test application"
];

unshiftTasks.unshift("Fix urgent bug");

console.log("After unshift:", unshiftTasks);


// 4. SHIFT - REMOVE FROM BEGINNING

const shiftTasks = [
    "Fix security issue",
    "Update website",
    "Review code"
];

const shiftedTask = shiftTasks.shift();

console.log("Removed with shift:", shiftedTask);
console.log("After shift:", shiftTasks);


// 5. INCLUDES - CHECK IF ELEMENT EXISTS

const includesTasks = [
    "Fix website",
    "Update GitHub",
    "Review code",
    "Test application"
];

console.log(
    "Includes Update GitHub:",
    includesTasks.includes("Update GitHub")
);

console.log(
    "Includes review code:",
    includesTasks.includes("review code")
);


// 6. INDEXOF - FIND ELEMENT POSITION

const indexTasks = [
    "Create invoice",
    "Update website",
    "Review code",
    "Test application"
];

console.log(
    "Index of Test application:",
    indexTasks.indexOf("Test application")
);

console.log(
    "Index of Fix database:",
    indexTasks.indexOf("Fix database")
);


// 7. SLICE - COPY PART OF AN ARRAY

const sliceTasks = [
    "Task A",
    "Task B",
    "Task C",
    "Task D",
    "Task E",
    "Task F"
];

const selectedTasks = sliceTasks.slice(2, 5);

console.log("Selected tasks:", selectedTasks);
console.log("Original array length:", sliceTasks.length);


// 8. SPLICE - REMOVE ELEMENTS

const spliceTasks = [
    "Task A",
    "Task B",
    "Task C",
    "Task D",
    "Task E",
    "Task F"
];

spliceTasks.splice(2, 2);

console.log("After splice:", spliceTasks);
console.log("Remaining count:", spliceTasks.length);


// 9. PRACTICAL TASK MANAGER EXAMPLE

const taskManagerList = [
    "Complete JavaScript lesson",
    "Update GitHub portfolio",
    "Review project documentation"
];

// Add a task
taskManagerList.push("Build Task Manager");

// Add urgent task to beginning
taskManagerList.unshift("Fix urgent issue");

// Check whether a task exists
console.log(
    "Task exists:",
    taskManagerList.includes("Build Task Manager")
);

// Find task position
console.log(
    "Task position:",
    taskManagerList.indexOf("Update GitHub portfolio")
);

// Remove a specific task
const taskToRemove = taskManagerList.indexOf(
    "Review project documentation"
);

if (taskToRemove !== -1) {
    taskManagerList.splice(taskToRemove, 1);
}

console.log("Final Task Manager List:", taskManagerList);
console.log("Total Tasks:", taskManagerList.length);


// ==========================================
// END OF LESSON 2.4
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.5 - LOOPING THROUGH ARRAYS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.5: LOOPING THROUGH ARRAYS ===");


// 1. TRADITIONAL FOR LOOP

const forLoopTasks = [
    "Create invoice",
    "Update website",
    "Review code",
    "Test application",
    "Commit to GitHub"
];

console.log("=== TRADITIONAL FOR LOOP ===");

for (let i = 0; i < forLoopTasks.length; i++) {
    console.log(forLoopTasks[i]);
}


// 2. FOR...OF LOOP

const forOfTasks = [
    "Fix website",
    "Review code",
    "Test application",
    "Update GitHub"
];

console.log("=== FOR...OF LOOP ===");

for (const task of forOfTasks) {
    console.log("Processing:", task);
}


// 3. FOREACH LOOP

const forEachTasks = [
    "Create invoice",
    "Update website",
    "Review code",
    "Test application"
];

console.log("=== FOREACH LOOP ===");

forEachTasks.forEach(function(task) {
    console.log(task);
});


// 4. FOREACH WITH INDEX

console.log("=== FOREACH WITH INDEX ===");

forEachTasks.forEach(function(task, index) {
    console.log((index + 1) + ". " + task);
});


// 5. PRACTICAL TASK MANAGER EXAMPLE

const taskManagerItems = [
    "Complete JavaScript lesson",
    "Update GitHub portfolio",
    "Build Task Manager",
    "Test application"
];

console.log("=== TASK MANAGER TASK LIST ===");

taskManagerItems.forEach(function(task, index) {
    console.log("Task " + (index + 1) + ": " + task);
});

// ==========================================
// END OF LESSON 2.5
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.6 - JAVASCRIPT OBJECTS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.6: JAVASCRIPT OBJECTS ===");


// 1. CREATING AN OBJECT

const taskObject = {
    title: "Fix website",
    priority: "High",
    completed: false
};

console.log("Task object:", taskObject);


// 2. ACCESSING OBJECT PROPERTIES

console.log("Task title:", taskObject.title);
console.log("Task priority:", taskObject.priority);
console.log("Task completed:", taskObject.completed);


// 3. UPDATING OBJECT PROPERTIES

const updateTaskObject = {
    title: "Test application",
    priority: "Low",
    completed: false
};

updateTaskObject.priority = "High";
updateTaskObject.completed = true;

console.log("Updated title:", updateTaskObject.title);
console.log("Updated priority:", updateTaskObject.priority);
console.log("Updated completed:", updateTaskObject.completed);


// 4. ADDING NEW PROPERTIES

const addPropertyTask = {
    title: "Update GitHub",
    priority: "Medium",
    completed: false
};

addPropertyTask.priority = "High";
addPropertyTask.dueDate = "2026-12-31";

console.log("Task title:", addPropertyTask.title);
console.log("Task priority:", addPropertyTask.priority);
console.log("Task due date:", addPropertyTask.dueDate);


// 5. DELETING OBJECT PROPERTIES

const deletePropertyTask = {
    title: "Review code",
    priority: "Medium",
    completed: false,
    notes: "Check for errors"
};

delete deletePropertyTask.notes;

console.log("Task title:", deletePropertyTask.title);
console.log("Deleted notes:", deletePropertyTask.notes);
console.log("Task priority:", deletePropertyTask.priority);


// 6. BRACKET NOTATION

const bracketTask = {
    title: "Update GitHub",
    priority: "Medium",
    completed: true
};

const propertyName = "completed";

console.log("Bracket notation:", bracketTask[propertyName]);
console.log("Dot notation:", bracketTask.propertyName);
console.log("Priority:", bracketTask["priority"]);


// 7. PRACTICAL TASK MANAGER OBJECT

const taskManagerObject = {
    id: 1,
    title: "Complete JavaScript lesson",
    description: "Finish Lesson 2.6 on JavaScript objects",
    priority: "High",
    completed: false,
    dueDate: "2026-12-31"
};

console.log("=== TASK MANAGER OBJECT ===");

console.log("Task ID:", taskManagerObject.id);
console.log("Title:", taskManagerObject.title);
console.log("Description:", taskManagerObject.description);
console.log("Priority:", taskManagerObject.priority);
console.log("Completed:", taskManagerObject.completed);
console.log("Due Date:", taskManagerObject.dueDate);


// ==========================================
// END OF LESSON 2.6
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.7 - ARRAYS OF OBJECTS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.7: ARRAYS OF OBJECTS ===");


// 1. CREATING AN ARRAY OF OBJECTS

const structuredTasks = [
    {
        title: "Fix website",
        priority: "High",
        completed: false
    },
    {
        title: "Update GitHub",
        priority: "Medium",
        completed: true
    },
    {
        title: "Review code",
        priority: "Low",
        completed: false
    }
];

console.log("All structured tasks:", structuredTasks);


// 2. ACCESSING OBJECT PROPERTIES INSIDE AN ARRAY

console.log("First task:", structuredTasks[0].title);
console.log("Second task priority:", structuredTasks[1].priority);
console.log("Third task completed:", structuredTasks[2].completed);


// 3. UPDATING OBJECTS INSIDE AN ARRAY

structuredTasks[0].completed = true;
structuredTasks[2].priority = "High";

console.log("Updated first task:", structuredTasks[0]);
console.log("Updated third task:", structuredTasks[2]);


// 4. ADDING A NEW OBJECT TO AN ARRAY

structuredTasks.push({
    title: "Test application",
    priority: "Medium",
    completed: false
});

console.log("Tasks after adding:", structuredTasks);
console.log("Total tasks:", structuredTasks.length);


// 5. LOOPING THROUGH AN ARRAY OF OBJECTS

console.log("=== ALL TASK TITLES ===");

for (const task of structuredTasks) {
    console.log(task.title);
}


// 6. DISPLAYING MULTIPLE PROPERTIES

console.log("=== TASK DETAILS ===");

for (const task of structuredTasks) {
    console.log("Task:", task.title);
    console.log("Priority:", task.priority);
    console.log("Completed:", task.completed);
}


// 7. FILTERING COMPLETED TASKS USING CONDITIONS

console.log("=== COMPLETED TASKS ===");

for (const task of structuredTasks) {
    if (task.completed) {
        console.log(task.title);
    }
}


// 8. FILTERING INCOMPLETE TASKS USING NOT (!)

console.log("=== INCOMPLETE TASKS ===");

for (const task of structuredTasks) {
    if (!task.completed) {
        console.log(task.title);
    }
}


// 9. PRACTICAL TASK MANAGER EXAMPLE

const taskManagerData = [
    {
        id: 1,
        title: "Complete JavaScript lesson",
        priority: "High",
        completed: true
    },
    {
        id: 2,
        title: "Update GitHub portfolio",
        priority: "Medium",
        completed: false
    },
    {
        id: 3,
        title: "Build Task Manager",
        priority: "High",
        completed: false
    }
];

console.log("=== TASK MANAGER DATA ===");

for (const task of taskManagerData) {
    console.log("Task ID:", task.id);
    console.log("Title:", task.title);
    console.log("Priority:", task.priority);
    console.log("Completed:", task.completed);
}


// ==========================================
// END OF LESSON 2.7
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.8 - ADVANCED ARRAY METHODS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.8: ADVANCED ARRAY METHODS ===");


// 1. MAP - TRANSFORM ARRAY VALUES

const mapNumbers = [5, 10, 15, 20];

const mappedResults = mapNumbers.map(function(number) {
    return number + 5;
});

console.log("Mapped results:", mappedResults);
console.log("Original numbers:", mapNumbers);


// 2. MAP - EXTRACT TASK TITLES

const mapTasks = [
    { title: "Fix website", completed: false },
    { title: "Update GitHub", completed: true },
    { title: "Review code", completed: false }
];

const mappedTitles = mapTasks.map(function(task) {
    return task.title;
});

console.log("Task titles:", mappedTitles);


// 3. FILTER - FIND PENDING TASKS

const filterTasks = [
    { title: "Create invoice", completed: false },
    { title: "Update website", completed: true },
    { title: "Review code", completed: false },
    { title: "Test application", completed: true }
];

const pendingTasks = filterTasks.filter(function(task) {
    return !task.completed;
});

console.log("Pending tasks:", pendingTasks);
console.log("Pending count:", pendingTasks.length);
console.log("Original count:", filterTasks.length);


// 4. FIND - LOCATE A SPECIFIC TASK

const findTasks = [
    { id: 1, title: "Create invoice", completed: false },
    { id: 2, title: "Update website", completed: true },
    { id: 3, title: "Review code", completed: false }
];

const selectedTask = findTasks.find(function(task) {
    return task.id === 3;
});

console.log("Selected task:", selectedTask);


// 5. SOME - CHECK IF ANY HIGH PRIORITY TASK EXISTS

const someTasks = [
    { title: "Create invoice", priority: "Low" },
    { title: "Update website", priority: "Medium" },
    { title: "Fix security issue", priority: "High" }
];

const hasHighPriority = someTasks.some(function(task) {
    return task.priority === "High";
});

console.log("Has high priority tasks:", hasHighPriority);


// 6. EVERY - CHECK IF ALL TASKS ARE COMPLETED

const everyTasks = [
    { title: "Create invoice", completed: true },
    { title: "Update website", completed: true },
    { title: "Test application", completed: true }
];

const allCompleted = everyTasks.every(function(task) {
    return task.completed;
});

console.log("All tasks completed:", allCompleted);


// 7. REDUCE - CALCULATE TOTAL HOURS

const reduceTasks = [
    { title: "Create invoice", hours: 2 },
    { title: "Update website", hours: 5 },
    { title: "Review code", hours: 3 },
    { title: "Test application", hours: 4 }
];

const totalHours = reduceTasks.reduce(function(total, task) {
    return total + task.hours;
}, 0);

console.log("Total estimated hours:", totalHours);


// 8. PRACTICAL TASK MANAGER STATISTICS

const dashboardTasks = [
    { id: 1, title: "Complete lesson", completed: true },
    { id: 2, title: "Update GitHub", completed: false },
    { id: 3, title: "Build Task Manager", completed: false },
    { id: 4, title: "Review code", completed: true }
];

const totalDashboardTasks = dashboardTasks.length;

const completedDashboardTasks = dashboardTasks.filter(function(task) {
    return task.completed;
}).length;

const pendingDashboardTasks = dashboardTasks.filter(function(task) {
    return !task.completed;
}).length;

console.log("=== TASK MANAGER STATISTICS ===");

console.log("Total tasks:", totalDashboardTasks);
console.log("Completed tasks:", completedDashboardTasks);
console.log("Pending tasks:", pendingDashboardTasks);


// ==========================================
// END OF LESSON 2.8
// ==========================================

// ==========================================
// MODULE 2 - PROGRAMMING LOGIC
// LESSON 2.9 - FUNCTION SCOPE & MODERN JS
// Developer: Sindi Livingstone
// ==========================================

console.log("=== LESSON 2.9: MODERN JAVASCRIPT ===");


// 1. GLOBAL / OUTER SCOPE

const module29AppName = "Sindi Task Manager";

function module29DisplayAppName() {
    console.log("App name:", module29AppName);
}

module29DisplayAppName();


// 2. FUNCTION SCOPE

function module29ShowDetails() {
    const developer = "Sindi";

    console.log("Developer:", developer);
}

module29ShowDetails();


// 3. BLOCK SCOPE

let module29TaskStatus = "Pending";

if (true) {
    module29TaskStatus = "Completed";

    const message = "Task updated successfully";

    console.log(message);
}

console.log("Task status:", module29TaskStatus);


// 4. ARROW FUNCTIONS

const module29CalculateTotal = (price, quantity) => {
    return price * quantity;
};

console.log(
    "Arrow function result:",
    module29CalculateTotal(250, 4)
);


// 5. IMPLICIT RETURN

const module29DoubleNumber = number => number * 2;

console.log("Doubled number:", module29DoubleNumber(5));


// 6. DEFAULT PARAMETERS

function module29CreateTask(taskName, priority = "Medium") {
    console.log("Task:", taskName);
    console.log("Priority:", priority);
}

module29CreateTask("Test application");
module29CreateTask("Fix security issue", "High");


// 7. TEMPLATE LITERALS

const module29TaskName = "Review code";
const module29Priority = "Medium";
const module29Hours = 3;

console.log(
    `Task: ${module29TaskName} | Priority: ${module29Priority} | Hours: ${module29Hours + 2}`
);


// 8. OBJECT DESTRUCTURING

const module29TaskObject = {
    title: "Update GitHub",
    priority: "Medium",
    completed: true
};

const { priority: module29PriorityValue, title: module29TitleValue } =
    module29TaskObject;

console.log("Destructured priority:", module29PriorityValue);
console.log("Destructured title:", module29TitleValue);


// 9. ARRAY DESTRUCTURING

const module29Priorities = ["High", "Medium", "Low"];

const [module29FirstPriority, module29SecondPriority] =
    module29Priorities;

console.log("First priority:", module29FirstPriority);
console.log("Second priority:", module29SecondPriority);


// 10. SPREAD SYNTAX

const module29OriginalTasks = [
    "Task A",
    "Task B",
    "Task C"
];

const module29CopiedTasks = [...module29OriginalTasks];

module29CopiedTasks.pop();

console.log("Original tasks:", module29OriginalTasks);
console.log("Copied tasks:", module29CopiedTasks);


// 11. COMBINING ARRAYS WITH SPREAD

const module29MorningTasks = [
    "Check emails",
    "Review code"
];

const module29AfternoonTasks = [
    "Update GitHub",
    "Test application"
];

const module29AllTasks = [
    ...module29MorningTasks,
    ...module29AfternoonTasks
];

console.log("All tasks:", module29AllTasks);


// 12. REST PARAMETERS

function module29CountTasks(...tasks) {
    return tasks.length;
}

const module29TotalTasks = module29CountTasks(
    "Task A",
    "Task B",
    "Task C",
    "Task D",
    "Task E"
);

console.log("Total tasks:", module29TotalTasks);


// ==========================================
// END OF LESSON 2.9
// ==========================================