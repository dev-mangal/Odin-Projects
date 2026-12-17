import { Project } from './project.js';
import { Todo } from './todo.js';

const STORAGE_KEY = 'todoProjects';

export function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

// Returns an empty array if nothing has been saved yet.
// localStorage only gives back plain objects (no methods),
// so we rebuild real Project and Todo objects from the saved data.
export function loadProjects() {
  const savedText = localStorage.getItem(STORAGE_KEY);

  if (savedText === null) {
    return [];
  }

  const savedProjects = JSON.parse(savedText);

  return savedProjects.map((savedProject) => {
    const project = new Project(savedProject.name);

    savedProject.todos.forEach((savedTodo) => {
      const todo = new Todo(
        savedTodo.title,
        savedTodo.description,
        savedTodo.dueDate,
        savedTodo.priority,
        savedTodo.notes,
        savedTodo.completed
      );
      project.addTodo(todo);
    });

    return project;
  });
}
