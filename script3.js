// =========================
// SELECT ELEMENTS
// =========================

const taskInput =
    document.getElementById("taskInput");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const taskList =
    document.getElementById("taskList");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const totalTasksEl =
    document.getElementById("totalTasks");

const completedTasksEl =
    document.getElementById("completedTasks");

const pendingTasksEl =
    document.getElementById("pendingTasks");

// =========================
// TASK ARRAY
// =========================

let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];

let currentFilter = "all";

// =========================
// SAVE TO LOCAL STORAGE
// =========================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// =========================
// UPDATE STATS
// =========================

function updateStats() {

    const total =
        tasks.length;

    const completed =
        tasks.filter(task => task.completed).length;

    const pending =
        total - completed;

    totalTasksEl.textContent = total;

    completedTasksEl.textContent = completed;

    pendingTasksEl.textContent = pending;

}

// =========================
// CREATE TASK ELEMENT
// =========================

function createTaskElement(task) {

    const li =
        document.createElement("li");

    li.classList.add("task-item");

    if (task.completed) {

        li.classList.add("completed");

    }

    li.setAttribute("data-id", task.id);

    li.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                class="complete-checkbox"
                ${task.completed ? "checked" : ""}
            >

            <span class="task-text">
                ${task.text}
            </span>

        </div>

        <div class="task-actions">

            <button class="edit-btn">
                ✏️
            </button>

            <button class="delete-btn">
                🗑️
            </button>

        </div>

    `;

    return li;

}

// =========================
// RENDER TASKS
// =========================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = [];

    if (currentFilter === "all") {

        filteredTasks = tasks;

    }
    else if (currentFilter === "active") {

        filteredTasks =
            tasks.filter(task => !task.completed);

    }
    else if (currentFilter === "completed") {

        filteredTasks =
            tasks.filter(task => task.completed);

    }

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `

            <p class="empty-message">

                🌈 No tasks found.
                Add something fun!

            </p>

        `;

    }
    else {

        filteredTasks.forEach(task => {

            const taskElement =
                createTaskElement(task);

            taskList.appendChild(taskElement);

        });

    }

    updateStats();

}

// =========================
// ADD TASK
// =========================

function addTask() {

    const taskText =
        taskInput.value.trim();

    if (taskText === "") {

        alert(
            "⚠️ Please enter a task first!"
        );

        return;

    }

    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };

    tasks.unshift(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";

}

// =========================
// DELETE TASK
// =========================

function deleteTask(taskId) {

    tasks =
        tasks.filter(task =>
            task.id !== taskId
        );

    saveTasks();

    renderTasks();

}

// =========================
// TOGGLE COMPLETE
// =========================

function toggleTask(taskId) {

    tasks = tasks.map(task => {

        if (task.id === taskId) {

            return {

                ...task,

                completed: !task.completed

            };

        }

        return task;

    });

    saveTasks();

    renderTasks();

}

// =========================
// EDIT TASK
// =========================

function editTask(taskId) {

    const task =
        tasks.find(task =>
            task.id === taskId
        );

    const updatedText =
        prompt(
            "✏️ Edit your task:",
            task.text
        );

    if (
        updatedText !== null &&
        updatedText.trim() !== ""
    ) {

        task.text =
            updatedText.trim();

        saveTasks();

        renderTasks();

    }

}

// =========================
// EVENT LISTENERS
// =========================

// Add Button

addTaskBtn.addEventListener(
    "click",
    addTask
);

// Enter Key

taskInput.addEventListener(
    "keypress",
    (event) => {

        if (event.key === "Enter") {

            addTask();

        }

    }
);

// Delegated Events

taskList.addEventListener(
    "click",
    (event) => {

        const taskItem =
            event.target.closest(".task-item");

        if (!taskItem) return;

        const taskId =
            Number(
                taskItem.getAttribute("data-id")
            );

        // Delete

        if (
            event.target.classList.contains(
                "delete-btn"
            )
        ) {

            deleteTask(taskId);

        }

        // Edit

        if (
            event.target.classList.contains(
                "edit-btn"
            )
        ) {

            editTask(taskId);

        }

        // Complete

        if (
            event.target.classList.contains(
                "complete-checkbox"
            )
        ) {

            toggleTask(taskId);

        }

    }
);

// Filter Buttons

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            currentFilter =
                button.dataset.filter;

            renderTasks();

        }
    );

});

// =========================
// INITIAL RENDER
// =========================

renderTasks();
// =========================
// THEME SWITCHER
// =========================

const themeToggleBtn =
    document.getElementById(
        "themeToggleBtn"
    );

// Load Saved Theme

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add(
        "dark-mode"
    );

    themeToggleBtn.innerHTML =
        "☀️ Light Mode";

}

// Toggle Theme

themeToggleBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark-mode"
        );

        const isDark =
            document.body.classList.contains(
                "dark-mode"
            );

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        themeToggleBtn.innerHTML =
            isDark
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

    }
);

// =========================
// INITIAL RENDER
// =========================

renderTasks();