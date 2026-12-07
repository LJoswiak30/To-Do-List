
//start up variables
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

//Our Array
let tasks = [];

//save data to local storage function
function loadData() {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    showTask();
}

loadData();

// creating a function for list items
function createTaskListItem(taskText, index) {
    //new task
    const li = document.createElement("li");
    li.textContent = taskText;

    const iconContainer = document.createElement("div");

    //creating edit icon
    const editIcon = document.createElement("i");
    editIcon.className = "fa-solid fa-pen-to-square";
    editIcon.onclick = function (e) {
        e.stopPropagation();
        const newTaskText = prompt("Edit the task:", taskText);
        if (newTaskText !== null) {
            editTask(index, newTaskText);
        }
    };

    //delete button
    const deleteButton = document.createElement("span");
    deleteButton.innerHTML = "&times;";
    deleteButton.onclick = function (e) {
        e.stopPropagation();
        deleteTask(index);
    };

    iconContainer.appendChild(editIcon);
    iconContainer.appendChild(deleteButton);

    li.appendChild(iconContainer);

    return li;
}

// function to add a task
function addTask() {
    if (inputBox.value.trim() === '') {
        alert("You must write something");
        return;
    }

    const taskText = inputBox.value.trim();

    tasks.push({ text: taskText, checked: false });

    saveData();
    showTask();

    inputBox.value = "";
}

//edit tasks
function editTask(index, newContent) {
    if (newContent.trim() === '') {
        alert("You must write something");
        return;
    }

    tasks[index].text = newContent.trim();

    saveData();
    showTask();
}

//delete tasks
function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);

        saveData();
        showTask();
    }
}

// array index
function getIndex(listItem) {
    return Array.from(listContainer.children).indexOf(listItem);
}

//adds check task off list ability
listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        const index = getIndex(e.target);

        if (index !== -1) {
            tasks[index].checked = !tasks[index].checked;
            e.target.classList.toggle("checked");
            saveData();
        }
    }
});

//save data as JSON string to local storage
function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

//show tasks
function showTask() {
    listContainer.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = createTaskListItem(task.text, index);

        if (task.checked) {
            li.classList.add("checked");
        }

        listContainer.appendChild(li);
    });

    saveData();
}
