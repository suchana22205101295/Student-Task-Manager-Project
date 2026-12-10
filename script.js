// Student Task Manager - add tasks, validate input, mark tasks as completed

const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-btn");
const warning   = document.getElementById("warning");
const taskList  = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

let nextId = 4;   // ids t1-t3 are already used by the example tasks

// Show or hide the warning message under the input box.
function showWarning(message) {
  if (message) {
    warning.textContent = message;
    warning.classList.add("show");
    taskInput.classList.add("invalid");
  } else {
    warning.textContent = "";
    warning.classList.remove("show");
    taskInput.classList.remove("invalid");
  }
}

// Build one task row (checkbox + label + status badge) and return it.
function createTaskElement(text) {
  const id = "t" + nextId++;

  const li = document.createElement("li");
  li.className = "task";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = id;

  const label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = text;          // textContent keeps user input safe

  const badge = document.createElement("span");
  badge.className = "badge pending";
  badge.textContent = "Pending";

  li.append(checkbox, label, badge);
  return li;
}

// Update the "N tasks" counter above the list.
function updateCount() {
  const total = taskList.children.length;
  const done = taskList.querySelectorAll(".task.done").length;
  taskCount.textContent = total + (total === 1 ? " task" : " tasks") + " (" + done + " completed)";
}

// Add the typed task to the list, or warn if the input is empty.
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    showWarning("Please enter a task before clicking Add Task.");
    taskInput.focus();
    return;
  }

  showWarning("");
  taskList.appendChild(createTaskElement(text));
  taskInput.value = "";
  taskInput.focus();
  updateCount();
}

// Switch a task between pending and completed when its checkbox changes.
function toggleTask(checkbox) {
  const li = checkbox.closest(".task");
  const badge = li.querySelector(".badge");

  li.classList.toggle("done", checkbox.checked);
  badge.textContent = checkbox.checked ? "Completed" : "Pending";
  badge.className = "badge " + (checkbox.checked ? "completed" : "pending");
  updateCount();
}

// ----- Event listeners -----
addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTask();
});

taskInput.addEventListener("input", function () {
  showWarning("");                    // hide warning once the user starts typing
});

// One listener on the list also covers tasks added later.
taskList.addEventListener("change", function (event) {
  if (event.target.type === "checkbox") toggleTask(event.target);
});

updateCount();
