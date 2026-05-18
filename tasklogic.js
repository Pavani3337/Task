// tasklogic.js

const pendingList =
document.getElementById("pendingList");

const completedList =
document.getElementById("completedList");

const totalTasks =
document.getElementById("totalTasks");

const completedTasks =
document.getElementById("completedTasks");

const pendingTasks =
document.getElementById("pendingTasks");

let tasks =
JSON.parse(
    localStorage.getItem("tasks")
) || [];

updateUI();

function addTask() {

    const taskText =
    document.getElementById("taskInput").value;

    const priority =
    document.getElementById("priority").value;

    const dueDate =
    document.getElementById("dueDate").value;

    if (
        taskText === "" ||
        dueDate === ""
    ) {

        alert("Please fill all fields");

        return;

    }

    const task = {

        id: Date.now(),

        text: taskText,

        priority,

        dueDate,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    updateUI();

    clearInputs();

}

function updateUI() {

    pendingList.innerHTML = "";

    completedList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(task => {

        const li =
        document.createElement("li");

        li.innerHTML = `

        <div class="task-details">

            <h3>${task.text}</h3>

            <p class="${task.priority.toLowerCase()}">

                ${task.priority} Priority

            </p>

            <p>

                Due:
                ${task.dueDate}

            </p>

        </div>

        <div class="action-buttons">

            <button class="complete-btn"
                    onclick="toggleTask(${task.id})">

                ${task.completed
                    ? "Undo"
                    : "Complete"}

            </button>

            <button class="delete-btn"
                    onclick="deleteTask(${task.id})">

                Delete

            </button>

        </div>

        `;

        if (task.completed) {

            completedList.appendChild(li);

            completedCount++;

        }

        else {

            pendingList.appendChild(li);

        }

    });

    totalTasks.innerText =
    `Total Tasks: ${tasks.length}`;

    completedTasks.innerText =
    `Completed: ${completedCount}`;

    pendingTasks.innerText =
    `Pending:
     ${tasks.length - completedCount}`;

}

function toggleTask(id) {

    tasks =
    tasks.map(task => {

        if (task.id === id) {

            task.completed =
            !task.completed;

        }

        return task;

    });

    saveTasks();

    updateUI();

}

function deleteTask(id) {

    tasks =
    tasks.filter(task => task.id !== id);

    saveTasks();

    updateUI();

}

function saveTasks() {

    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}

function clearInputs() {

    document.getElementById("taskInput").value = "";

    document.getElementById("dueDate").value = "";

}