const taskBox = document.getElementById("task-box");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const progressBar = document.getElementById("progress-bar");
const taskCounter = document.getElementById("task-counter");

let tasks = [];
let boosterShown = false; // flag to prevent multiple popups

function updateProgress() {
  const done = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percent = total === 0 ? 0 : (done / total) * 100;

  progressBar.style.width = percent + "%";
  taskCounter.textContent = `${done}/${total}`;

  // Booster only when all tasks are completed AND at least 1 task exists
  if (total > 0 && done === total && !boosterShown) {
    boosterShown = true; // prevent showing again
    showBooster();
  }

  // Reset booster when not all tasks are done
  if (done < total) {
    boosterShown = false;
  }
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      tasks[index].completed = checkbox.checked;
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.text;
    if (task.completed) span.style.textDecoration = "line-through";

    const actions = document.createElement("div");
    actions.className = "actions";

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "✏️";
    editBtn.onclick = () => {
      const newText = prompt("Edit your task", task.text);
      if (newText) {
        tasks[index].text = newText;
        renderTasks();
      }
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "🗑";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      renderTasks();
    };

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
  });

  updateProgress();
}

function showBooster() {
  const booster = document.getElementById("booster");
  booster.style.display = "block";

  // Hide booster after 3 seconds
  setTimeout(() => {
    booster.style.display = "none";
  }, 3000);
}

addBtn.addEventListener("click", () => {
  if (taskBox.value.trim() !== "") {
    tasks.push({ text: taskBox.value.trim(), completed: false });
    taskBox.value = "";
    renderTasks();
  }
});

renderTasks();
