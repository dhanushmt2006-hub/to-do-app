// const taskInput = document.getElementById("taskInput");
// const addTaskBtn = document.getElementById("addTaskBtn");
// const taskList = document.getElementById("taskList");



// addTaskBtn.addEventListener("click", function () {
//     console.log("Button clicked!");
// });
// const taskInput = document.getElementById("taskInput");
// const addTaskBtn = document.getElementById("addTaskBtn");
// const taskList = document.getElementById("taskList");

// addTaskBtn.addEventListener("click", function () {

//     const task = taskInput.value;

//     console.log("My task is:", task);

// });
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value;

    const li = document.createElement("li");

    li.textContent = task;

    taskList.appendChild(li);

});