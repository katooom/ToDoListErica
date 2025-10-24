// ===== AUTH =====
const regForm = document.getElementById("registerForm");
if (regForm) {
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("regUser").value;
    const pass = document.getElementById("regPass").value;
    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);
    alert("Registered successfully!");
    window.location.href = "index.html";
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;
    if (user === localStorage.getItem("user") && pass === localStorage.getItem("pass")) {
      localStorage.setItem("todoUser", user);
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid username or password!");
    }
  });
}

// ===== SIDEBAR =====
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");
const logoutBtn = document.getElementById("logoutBtn");

menuBtn?.addEventListener("click", () => {
  sideMenu.classList.toggle("show");
  overlay.classList.toggle("show");
});
overlay?.addEventListener("click", () => {
  sideMenu.classList.remove("show");
  overlay.classList.remove("show");
});
logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem("todoUser");
  alert("Logged out successfully!");
  window.location.href = "index.html";
});

// ===== SEARCH POPUP =====
const searchBtn = document.getElementById("searchBtn");
const searchPopup = document.getElementById("searchPopup");
const closeSearch = document.getElementById("closeSearch");

searchBtn?.addEventListener("click", () => searchPopup.classList.add("show"));
closeSearch?.addEventListener("click", () => searchPopup.classList.remove("show"));

// ===== TO-DO FUNCTIONALITY =====
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let completed = JSON.parse(localStorage.getItem("completed") || "[]");
let trash = JSON.parse(localStorage.getItem("trash") || "[]");

function saveAll() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("completed", JSON.stringify(completed));
  localStorage.setItem("trash", JSON.stringify(trash));
}

function renderTasks() {
  if (!taskList) return;
  taskList.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <span>${t.text}</span>
        <span class="date">${t.date}</span>
      </div>
      <div>
        <button onclick="completeTask(${i})">✅</button>
        <button onclick="deleteTask(${i})">🗑️</button>
      </div>`;
    taskList.appendChild(li);
  });
}

window.completeTask = (i) => {
  completed.push(tasks[i]);
  tasks.splice(i, 1);
  saveAll(); renderTasks();
};
window.deleteTask = (i) => {
  trash.push(tasks[i]);
  tasks.splice(i, 1);
  saveAll(); renderTasks();
};

addBtn?.addEventListener("click", () => {
  const val = taskInput.value.trim();
  if (val) {
    const now = new Date();
    const dateStr = now.toLocaleDateString() + " " + now.toLocaleTimeString();
    tasks.push({ text: val, date: dateStr });
    taskInput.value = "";
    saveAll(); renderTasks();
  }
});
renderTasks();

// ===== COMPLETED & TRASH POPUPS =====
const completedBtn = document.getElementById("completedBtn");
const trashBtn = document.getElementById("trashBtn");
const completedPopup = document.getElementById("completedPopup");
const trashPopup = document.getElementById("trashPopup");

completedBtn?.addEventListener("click", () => {
  document.getElementById("completedList").innerHTML =
    completed.map(c => `<li>${c.text || c}</li>`).join("");
  completedPopup.classList.add("show");
});
trashBtn?.addEventListener("click", () => {
  document.getElementById("trashList").innerHTML =
    trash.map(c => `<li>${c.text || c}</li>`).join("");
  trashPopup.classList.add("show");
});
document.getElementById("backCompleted")?.addEventListener("click", () => completedPopup.classList.remove("show"));
document.getElementById("backTrash")?.addEventListener("click", () => trashPopup.classList.remove("show"));
document.getElementById("clearCompleted")?.addEventListener("click", () => { completed = []; saveAll(); alert("Cleared completed tasks!"); });
document.getElementById("clearTrash")?.addEventListener("click", () => { trash = []; saveAll(); alert("Cleared trash!"); });
document.getElementById("recoverTasks")?.addEventListener("click", () => {
  tasks.push(...trash);
  trash = [];
  saveAll(); renderTasks(); alert("Recovered all tasks!");
});

// ===== SEARCH FILTER =====
const searchBar = document.getElementById("searchBar");
searchBar?.addEventListener("input", () => {
  const term = searchBar.value.toLowerCase();
  const filtered = tasks.filter(t => t.text.toLowerCase().includes(term));
  taskList.innerHTML = filtered.map(t =>
    `<li><span>${t.text}</span><span class="date">${t.date}</span></li>`
  ).join("");
});

// ===== LIVE CLOCK =====
const timeDisplay = document.getElementById("timeDisplay");
function updateTime() {
  const now = new Date();
  timeDisplay.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
setInterval(updateTime, 1000);
updateTime();
