let count = 0;

function addTask(){

    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">
            ${taskText}
        </span>

        <div class="actions">
            <button class="edit" onclick="editTask(this)">
                Edit
            </button>

            <button class="delete" onclick="deleteTask(this)">
                Delete
            </button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    count++;
    document.getElementById("taskCount").innerText = count;

    input.value = "";
}

function toggleTask(task){
    task.classList.toggle("completed");
}

function deleteTask(button){
    button.parentElement.parentElement.remove();

    count--;
    document.getElementById("taskCount").innerText = count;
}

function editTask(button){

    let task =
    button.parentElement.previousElementSibling;

    let newTask =
    prompt("Edit Task", task.innerText);

    if(newTask !== null && newTask !== ""){
        task.innerText = newTask;
    }
}

document.getElementById("taskInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        addTask();
    }

});