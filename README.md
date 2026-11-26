# Interactive To-Do List with LocalStorage

Project 02 – Fullstack Web Development (InternCircle).

A small task manager built with plain HTML, CSS and JavaScript. Tasks can be added, completed and deleted, and they are still there after the page is reloaded.

**Live app:** `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`
**Code:** `https://github.com/YOUR-USERNAME/YOUR-REPO-NAME`

## Features

- Add tasks with the Add button or the Enter key; empty tasks are rejected
- Mark tasks done or undone with the checkbox (completed tasks get a line-through)
- Delete a task
- Counter showing how many tasks are left
- Filters: All, Active, Done
- Clear completed button
- Data persists in `localStorage`
- Dark mode follows the system setting; keyboard accessible

## How to run

Open the folder in VS Code and start it with the Live Server extension, or just open `index.html` in a browser. There is no build step.

## How data is saved and loaded

All tasks live in one array called `tasks`. Each task looks like `{ id: 1700000000000, text: "Buy milk", done: false }`.

- **Save:** `save()` converts the array to text with `JSON.stringify` and stores it under the `"tasks"` key with `localStorage.setItem`. It is called after every add, toggle, delete and clear.
- **Load:** `load()` runs once at start-up. It reads the `"tasks"` key and turns the text back into an array with `JSON.parse`, inside `try/catch`. If the data is missing, corrupted or not an array, it returns an empty list so the page never breaks. Items with the wrong shape are dropped.
- **Render:** `render()` rebuilds the list from the array every time something changes, so the page always matches the data.
- **Safety:** task text is shown with `textContent`, never `innerHTML`, so typed HTML cannot inject code.
- **Events:** one click listener on the `<ul>` handles toggle and delete by task `id` (event delegation).

## Testing checklist

- [x] Tasks can be added, completed and deleted
- [x] Empty tasks are rejected
- [x] Data survives a page reload
- [x] Corrupted storage does not break the app (try `localStorage.setItem("tasks", "{bad")` in the console, then reload)
- [x] The remaining-tasks counter is always right
- [x] User text is shown with `textContent`, not `innerHTML`
- [x] A private window shows an empty list for a first-time visitor

## Project structure

```
index.html   page structure
style.css    styling
app.js       state, render, storage and events
README.md
```
