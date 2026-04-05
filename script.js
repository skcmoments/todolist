// 1. Select DOM Elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterOption = document.getElementById('filter-todo');

// 2. Load data from LocalStorage on startup
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// 3. Functions
const saveLocal = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
};

const renderTodos = (filter = 'all') => {
    todoList.innerHTML = '';

    const filteredTodos = todos.filter(todo => {
        if (filter === 'completed') return todo.completed;
        if (filter === 'pending') return !todo.completed;
        return true;
    });

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.classList.add('todo-item');
        if (todo.completed) li.classList.add('completed');

        li.innerHTML = `
            <span>${todo.text}</span>
            <div class="actions">
                <button onclick="toggleComplete(${index})">✔</button>
                <button onclick="editTask(${index})">✎</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;
        todoList.appendChild(li);
    });
};

const addTodo = () => {
    const text = todoInput.value.trim();
    if (text) {
        todos.push({ text, completed: false });
        todoInput.value = '';
        saveLocal();
        renderTodos();
    }
};

const deleteTask = (index) => {
    todos.splice(index, 1);
    saveLocal();
    renderTodos();
};

const toggleComplete = (index) => {
    todos[index].completed = !todos[index].completed;
    saveLocal();
    renderTodos();
};

const editTask = (index) => {
    const newText = prompt("Edit your task:", todos[index].text);
    if (newText !== null && newText.trim() !== "") {
        todos[index].text = newText.trim();
        saveLocal();
        renderTodos();
    }
};

// 4. Event Listeners
addBtn.addEventListener('click', addTodo);
filterOption.addEventListener('change', (e) => renderTodos(e.target.value));

// Initial Render
renderTodos();