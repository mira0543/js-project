// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Select elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const error = document.getElementById("error");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const counter = document.getElementById("counter");
const filterButtons = document.querySelectorAll(".filters button");
const themeToggle = document.getElementById("themeToggle");



// Event listeners
addBtn.addEventListener("click", addTask);
searchInput.addEventListener("input", displayTasks);
themeToggle.addEventListener("click", toggleTheme);


filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        displayTasks();
    });
});

// Add task
function addTask() {
    const text = input.value.trim();

    if (text === "") {
        error.textContent = "Enter a task.";
        return;
    }

    error.textContent = "";

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    displayTasks();
    input.value = "";
}

// Displaying tasks according to filter and search
function displayTasks() {
    const filter = document.querySelector(".filters .active").dataset.filter;
    const search = searchInput.value.toLowerCase();

    taskList.innerHTML = "";
    const filteredTasks = tasks.filter(task => {
        if (!task.text.toLowerCase().includes(search)) return false;
        if (filter === "completed" && !task.completed) return false;
        if (filter === "active" && task.completed) return false;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item";
        if (task.completed) li.classList.add("completed");

        const span = document.createElement("span");
        span.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "actions";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✔";
        completeBtn.className = "complete-btn";
        completeBtn.onclick = () => toggleComplete(index);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.onclick = () => editTask(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteTask(index);

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    counter.textContent = `${tasks.length} tasks`;
}
function addTask() {
    const text = input.value.trim();

    // 1. Empty input
    if (text === "") {
        error.textContent = "Task cannot be empty.";
        return;
    }

    // 2. Minimum length
    if (text.length < 3) {
        error.textContent = "Task must be at least 3 characters.";
        return;
    }

    // 3. Maximum length (prevents huge text)
    if (text.length > 60) {
        error.textContent = "Task cannot exceed 60 characters.";
        return;
    }

    // 4. Numbers-only (illogical)
    if (/^\d+$/.test(text)) {
        error.textContent = "Task cannot be only numbers.";
        return;
    }

    // 5. Symbols-only (illogical)
    if (/^[^a-zA-Z0-9]+$/.test(text)) {
        error.textContent = "Task cannot be only symbols.";
        return;
    }

    // avoiding repeated characters like "......."
    if (/^(.)\1{2,}$/.test(text)) {
        error.textContent = "Invalid repetitive text.";
        return;
    }

    //  Duplicates tasks 
    if (tasks.some(t => t.text.toLowerCase() === text.toLowerCase())) {
        error.textContent = "This task already exists.";
        return;
    }

    // Passes all validation
    error.textContent = "";

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    displayTasks();
    input.value = "";
}


// Marked as completed
function toggleComplete(i) {
    tasks[i].completed = !tasks[i].completed;
    saveTasks();
    displayTasks();
}

// Edit task
function editTask(i) {
    const newText = prompt("Edit task:", tasks[i].text);
    if (newText && newText.trim() !== "") {
        tasks[i].text = newText;
        saveTasks();
        displayTasks();
    }
}

// Delete task
function deleteTask(i) {
    tasks.splice(i, 1);
    saveTasks();
    displayTasks();
}

// Saving to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Dark mode
function toggleTheme() {
    document.body.classList.toggle("dark");
}

//  display
displayTasks();



