// To-Do List with localStorage
// State lives in one array (`tasks`). Every change updates the array,
// saves it, and re-renders the list from scratch.

var STORAGE_KEY = "tasks";

var list = document.getElementById("list");
var form = document.getElementById("form");
var input = document.getElementById("text");
var countEl = document.getElementById("count");
var errorEl = document.getElementById("error");
var emptyEl = document.getElementById("empty");
var clearBtn = document.getElementById("clear");
var filterBar = document.querySelector(".filters");

var filter = "all"; // "all" | "active" | "done"
var tasks = load();

// ---------- storage ----------

function load() {
  try {
    var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(data)) return [];
    // Keep only well-formed tasks so odd data can never break render().
    return data.filter(function (t) {
      return t && typeof t.id === "number" &&
             typeof t.text === "string" && typeof t.done === "boolean";
    });
  } catch (e) {
    return []; // corrupted JSON or storage blocked
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    // Storage full or blocked (e.g. some private modes): app still works for this session.
  }
}

// ---------- helpers ----------

function nextId() {
  var max = tasks.reduce(function (m, t) { return Math.max(m, t.id); }, 0);
  return Math.max(Date.now(), max + 1);
}

function visibleTasks() {
  return tasks.filter(function (t) {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });
}

// ---------- render ----------

function render() {
  list.innerHTML = ""; // clears only; user text is never inserted as HTML

  var shown = visibleTasks();
  shown.forEach(function (t) {
    var li = document.createElement("li");
    li.className = "task" + (t.done ? " done" : "");
    li.dataset.id = t.id;

    var box = document.createElement("input");
    box.type = "checkbox";
    box.checked = t.done;
    box.dataset.action = "toggle";
    box.setAttribute("aria-label", "Mark \"" + t.text + "\" as " + (t.done ? "not done" : "done"));

    var label = document.createElement("span");
    label.className = "task-text";
    label.textContent = t.text; // textContent is safe against injected HTML

    var del = document.createElement("button");
    del.type = "button";
    del.className = "task-delete";
    del.textContent = "Delete";
    del.dataset.action = "delete";
    del.setAttribute("aria-label", "Delete \"" + t.text + "\"");

    li.append(box, label, del);
    list.append(li);
  });

  var left = tasks.filter(function (t) { return !t.done; }).length;
  countEl.textContent = left + (left === 1 ? " task left" : " tasks left");

  var doneCount = tasks.length - left;
  clearBtn.disabled = doneCount === 0;

  if (shown.length === 0) {
    emptyEl.hidden = false;
    if (tasks.length === 0) emptyEl.textContent = "No tasks yet. Add your first one above.";
    else if (filter === "active") emptyEl.textContent = "Nothing active. Everything is done.";
    else emptyEl.textContent = "No completed tasks yet.";
  } else {
    emptyEl.hidden = true;
  }

  Array.prototype.forEach.call(filterBar.querySelectorAll(".filter"), function (b) {
    var on = b.dataset.filter === filter;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
}

// ---------- events ----------

// Add a task: submit fires on the Add button click and on the Enter key.
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var text = input.value.trim();
  if (!text) {
    errorEl.hidden = false;
    input.focus();
    return;
  }
  errorEl.hidden = true;
  tasks.push({ id: nextId(), text: text, done: false });
  input.value = "";
  save();
  render();
  input.focus();
});

input.addEventListener("input", function () { errorEl.hidden = true; });

// Complete / delete: one listener on the list (event delegation).
list.addEventListener("click", function (e) {
  var target = e.target.closest("[data-action]");
  if (!target) return;
  var li = target.closest("li");
  if (!li) return;

  var id = Number(li.dataset.id);
  var action = target.dataset.action;

  if (action === "delete") {
    tasks = tasks.filter(function (t) { return t.id !== id; });
  } else if (action === "toggle") {
    tasks.forEach(function (t) { if (t.id === id) t.done = !t.done; });
  }
  save();
  render();
});

filterBar.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-filter]");
  if (!btn) return;
  filter = btn.dataset.filter;
  render();
});

clearBtn.addEventListener("click", function () {
  tasks = tasks.filter(function (t) { return !t.done; });
  save();
  render();
});

// Keep several open tabs in sync.
window.addEventListener("storage", function (e) {
  if (e.key === STORAGE_KEY) {
    tasks = load();
    render();
  }
});

render();
