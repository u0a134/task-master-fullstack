const API_URL = 'http://127.0.0.1:5000/api/tasks';
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const tasksContainer = document.getElementById('task-container');

document.addEventListener('DOMContentLoaded', getTasks);

async function getTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();
        tasksContainer.innerHTML = '';
        tasks.forEach(task => renderTask(task));
    } catch (error) {
        console.error('Error al obtener tareas: ', error);
    }
}

function renderTask(task) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${task.title}</span>
        <button-class="delete-btn" onclick="deleteTask(${task.id})">Eliminar</button>
        `;
    tasksContainer.appendChild(li);
}

taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = taskInput.value.trim();

    if (!title) return;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({title: title})
        });

        if (response.ok) {
            taskInput.value = '';
            getTasks();
        }
    } catch (error) {
        console.error('Error al crear tarea: ', error);
    }
});

async function deleteTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            getTasks();
        }
    } catch (error) {
        console.error('Error al eliminar tarea: ', error);
    }
}