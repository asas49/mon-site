const bouton = document.getElementById("monBouton");
const titre = document.getElementById("titre");

if (bouton && titre) {
  bouton.addEventListener("click", function () {
    if (titre.textContent === "Salut !") {
      titre.textContent = "Bienvenue sur mon site !";
    } else {
      titre.textContent = "Salut !";
    }
  });
}
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li span").forEach(task => {
    tasks.push(task.textContent);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");

if (input && addBtn && list) {
  addBtn.addEventListener("click", function () {
    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      li.remove();
    });

    li.addEventListener("click", function () {
      li.classList.toggle("done");
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
    saveTasks();

    input.value = "";
  });
}
const savedTasks = JSON.parse(localStorage.getItem("tasks"));

if (savedTasks) {
  savedTasks.forEach(task => {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      li.remove();
      saveTasks();
    });

    li.addEventListener("click", function () {
      li.classList.toggle("done");
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    list.appendChild(li);

  });
}