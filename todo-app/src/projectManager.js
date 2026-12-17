// All the app logic lives here. Nothing in this file touches the DOM.
import { Project } from './project.js';
import { Todo } from './todo.js';
import { loadProjects, saveProjects } from './storage.js';

let projects = loadProjects();

// First time the app opens: create the default project.
if (projects.length === 0) {
  const defaultProject = new Project('Default');
  defaultProject.addTodo(
    new Todo('Click me to see details', 'You can edit everything here.', '', 'low', '')
  );
  projects.push(defaultProject);
}

let currentProject = projects[0];

export function getProjects() {
  return projects;
}

export function getCurrentProject() {
  return currentProject;
}

export function setCurrentProject(project) {
  currentProject = project;
}

export function addProject(name) {
  const newProject = new Project(name);
  projects.push(newProject);
  currentProject = newProject;
  saveProjects(projects);
}

export function removeProject(projectToRemove) {
  if (projects.length === 1) {
    return; // always keep at least one project
  }

  projects = projects.filter((project) => project !== projectToRemove);

  if (currentProject === projectToRemove) {
    currentProject = projects[0];
  }
  saveProjects(projects);
}

export function addTodo(title, dueDate, priority, project) {
  const newTodo = new Todo(title, '', dueDate, priority, '');
  project.addTodo(newTodo);
  saveProjects(projects);
}

export function editTodo(todo, title, description, dueDate, priority, notes) {
  todo.edit(title, description, dueDate, priority, notes);
  saveProjects(projects);
}

export function toggleTodoComplete(todo) {
  todo.toggleComplete();
  saveProjects(projects);
}

export function removeTodo(todo) {
  currentProject.removeTodo(todo);
  saveProjects(projects);
}

export function moveTodoToProject(todo, newProject) {
  currentProject.removeTodo(todo);
  newProject.addTodo(todo);
  saveProjects(projects);
}
