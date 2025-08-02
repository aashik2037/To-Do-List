const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Load tasks from local storage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => createTaskElement(task.text, task.completed));
}

// Save tasks to local storage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll('.task').forEach(task => {
    tasks.push({
      text: task.querySelector('span').innerText,
      completed: task.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Create a task element
function createTaskElement(text, completed = false) {
  const li = document.createElement('li');
  li.className = 'task';
  if (completed) li.classList.add('completed');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;

  const span = document.createElement('span');
  span.innerText = text;

  // Toggle complete when text is clicked
  const contentDiv = document.createElement('div');
  contentDiv.className = 'task-content';
  contentDiv.appendChild(checkbox);
  contentDiv.appendChild(span);
  contentDiv.onclick = () => {
    checkbox.checked = !checkbox.checked;
    li.classList.toggle('completed');
    saveTasks();
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  li.appendChild(contentDiv);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  saveTasks();
}

// Add new task
function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;
  createTaskElement(text);
  taskInput.value = '';
}

// Load existing tasks
window.onload = loadTasks;
