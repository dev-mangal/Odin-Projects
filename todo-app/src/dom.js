// Everything that touches the page lives here.
// It never changes data directly, it asks projectManager.js to do that.
import {
  getProjects,
  getCurrentProject,
  setCurrentProject,
  addProject,
  removeProject,
  addTodo,
  editTodo,
  toggleTodoComplete,
  removeTodo,
  moveTodoToProject,
} from './projectManager.js';

// Only one todo can be expanded at a time.
let expandedTodo = null;

function createLabeledField(labelText, inputElement) {
  const label = document.createElement('label');
  label.textContent = labelText;
  label.appendChild(inputElement);
  return label;
}

function createEditForm(todo) {
  const editForm = document.createElement('div');
  editForm.classList.add('edit-form');

  const titleInput = document.createElement('input');
  titleInput.value = todo.title;

  const descriptionInput = document.createElement('textarea');
  descriptionInput.value = todo.description;

  const dueDateInput = document.createElement('input');
  dueDateInput.type = 'date';
  dueDateInput.value = todo.dueDate;

  const prioritySelect = document.createElement('select');
  const priorities = ['low', 'medium', 'high'];
  priorities.forEach((priority) => {
    const option = document.createElement('option');
    option.value = priority;
    option.textContent = priority;
    if (todo.priority === priority) {
      option.selected = true;
    }
    prioritySelect.appendChild(option);
  });

  const projectSelect = document.createElement('select');
  getProjects().forEach((project, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = project.name;
    if (project === getCurrentProject()) {
      option.selected = true;
    }
    projectSelect.appendChild(option);
  });

  const notesInput = document.createElement('textarea');
  notesInput.value = todo.notes;

  const saveButton = document.createElement('button');
  saveButton.textContent = 'Save';
  saveButton.addEventListener('click', () => {
    editTodo(
      todo,
      titleInput.value,
      descriptionInput.value,
      dueDateInput.value,
      prioritySelect.value,
      notesInput.value
    );

    const chosenProject = getProjects()[projectSelect.value];
    if (chosenProject !== getCurrentProject()) {
      moveTodoToProject(todo, chosenProject);
    }

    expandedTodo = null;
    renderPage();
  });

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete todo';
  deleteButton.classList.add('delete-button');
  deleteButton.addEventListener('click', () => {
    removeTodo(todo);
    expandedTodo = null;
    renderPage();
  });

  editForm.appendChild(createLabeledField('Title', titleInput));
  editForm.appendChild(createLabeledField('Description', descriptionInput));
  editForm.appendChild(createLabeledField('Due date', dueDateInput));
  editForm.appendChild(createLabeledField('Priority', prioritySelect));
  editForm.appendChild(createLabeledField('Project', projectSelect));
  editForm.appendChild(createLabeledField('Notes', notesInput));
  editForm.appendChild(saveButton);
  editForm.appendChild(deleteButton);

  return editForm;
}

function createTodoItem(todo) {
  const todoItem = document.createElement('li');
  todoItem.classList.add('todo', 'priority-' + todo.priority);
  if (todo.completed) {
    todoItem.classList.add('completed');
  }

  const row = document.createElement('div');
  row.classList.add('todo-row');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.addEventListener('change', () => {
    toggleTodoComplete(todo);
    renderPage();
  });

  const titleButton = document.createElement('button');
  titleButton.classList.add('todo-title');
  titleButton.textContent = todo.title;
  titleButton.addEventListener('click', () => {
    if (expandedTodo === todo) {
      expandedTodo = null;
    } else {
      expandedTodo = todo;
    }
    renderPage();
  });

  const dueDateText = document.createElement('span');
  dueDateText.textContent = todo.dueDate || 'No due date';

  row.appendChild(checkbox);
  row.appendChild(titleButton);
  row.appendChild(dueDateText);
  todoItem.appendChild(row);

  if (expandedTodo === todo) {
    todoItem.appendChild(createEditForm(todo));
  }

  return todoItem;
}

function renderProjects() {
  const projectList = document.querySelector('#project-list');
  projectList.textContent = '';

  const projects = getProjects();

  projects.forEach((project) => {
    const projectItem = document.createElement('li');
    if (project === getCurrentProject()) {
      projectItem.classList.add('active');
    }

    const nameButton = document.createElement('button');
    nameButton.textContent = project.name;
    nameButton.addEventListener('click', () => {
      setCurrentProject(project);
      expandedTodo = null;
      renderPage();
    });
    projectItem.appendChild(nameButton);

    if (projects.length > 1) {
      const deleteProjectButton = document.createElement('button');
      deleteProjectButton.textContent = 'x';
      deleteProjectButton.addEventListener('click', () => {
        if (confirm('Delete this project and all its todos?')) {
          removeProject(project);
          expandedTodo = null;
          renderPage();
        }
      });
      projectItem.appendChild(deleteProjectButton);
    }

    projectList.appendChild(projectItem);
  });
}

function renderTodos() {
  const currentProject = getCurrentProject();
  document.querySelector('#project-title').textContent = currentProject.name;

  const todoList = document.querySelector('#todo-list');
  todoList.textContent = '';

  if (currentProject.todos.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.textContent = 'No todos yet. Add one above.';
    todoList.appendChild(emptyMessage);
    return;
  }

  currentProject.todos.forEach((todo) => {
    todoList.appendChild(createTodoItem(todo));
  });
}

function renderNewTodoProjectOptions() {
  const projectSelect = document.querySelector('#new-todo-project');
  projectSelect.textContent = '';

  getProjects().forEach((project, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = project.name;
    if (project === getCurrentProject()) {
      option.selected = true;
    }
    projectSelect.appendChild(option);
  });
}

function renderPage() {
  renderProjects();
  renderTodos();
  renderNewTodoProjectOptions();
}

export function startApp() {
  const newProjectForm = document.querySelector('#new-project-form');
  newProjectForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.querySelector('#new-project-name');
    addProject(nameInput.value);
    newProjectForm.reset();
    renderPage();
  });

  const newTodoForm = document.querySelector('#new-todo-form');
  newTodoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = document.querySelector('#new-todo-title').value;
    const dueDate = document.querySelector('#new-todo-due-date').value;
    const priority = document.querySelector('#new-todo-priority').value;
    const projectIndex = document.querySelector('#new-todo-project').value;
    const chosenProject = getProjects()[projectIndex];
    addTodo(title, dueDate, priority, chosenProject);
    newTodoForm.reset();
    renderPage();
  });

  renderPage();
}
