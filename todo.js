const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = [];
function loadFromLocalStorage() {
    let storedTodos = localStorage.getItem("todos");

    if (storedTodos != null) {
        todos = JSON.parse(storedTodos);
    }
    renderTodo();
}
function saveToLocalStorage() {

    localStorage.setItem("todos", JSON.stringify(todos));

}
function addTodo() {
    let task = input.value.trim();

    if (task == "") {
        alert("Please enter a task.");
        return;
    }
    let todo = {

        text: task,
        completed: false

    };
    todos.push(todo);
    saveToLocalStorage();
    renderTodo();
    input.value = "";

}
function renderTodo() {
    todoList.innerHTML = "";
    for (let i = 0; i < todos.length; i++) {
        createTodoItem(todos[i], i);
    }
}

function createTodoItem(todo, index) {
    let li = document.createElement("li");
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", function () {
        toggleComplete(index);
    });

    let span = document.createElement("span");
    span.innerText = todo.text;
    if (todo.completed) {
        span.classList.add("completed");
    }

    let buttonDiv = document.createElement("div");
    buttonDiv.className = "btn-group";
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.addEventListener("click", function () {
        editTodo(index);
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", function () {
        deleteTodo(index);
    });
    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(buttonDiv);
    todoList.appendChild(li);
}
addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", function(event){
    if(event.key=="Enter"){
        addTodo();
    }

});
function editTodo(index) {
    let updatedTask = prompt("Edit your task", todos[index].text);
    if (updatedTask == null) {
        return;
    }
    updatedTask = updatedTask.trim();
    if (updatedTask == "") {
        alert("Task cannot be empty.");
        return;
    }

    todos[index].text = updatedTask;
    saveToLocalStorage();
    renderTodo();

}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveToLocalStorage();
    renderTodo();

}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveToLocalStorage();
    renderTodo();
}
loadFromLocalStorage();