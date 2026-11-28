This is the biggest project so far, and the point of it isn't todos: it's **organisation**. Everything from this module and the last one comes together: classes or factories, modules, a bundler, JSON, dates, and the principles of separating responsibilities.

## What the app does

- Todos have a title, a due date, a priority and a done flag (plus, if you like, a description and notes).
- Todos live in **projects**. There's always a default project; users can create more, move todos between them and delete projects.
- The page shows the projects, and the todos of the selected one, sorted sensibly.

## Part 1: the logic (checked)

The exercise checks the application logic through a list of commands: create projects, add, complete, move and delete todos, drop projects, and list them in the right order. Write it as modules with **no DOM code at all**:

- `todo.js`: what a todo is.
- `project.js`: a named list of todos.
- `app.js` (or `todoManager.js`): the collection of projects, and the operations the UI will call.

If you can run the whole app from the console, you've separated it well.

## Part 2: the interface

Add a `dom.js` (or several) that renders the app and calls the logic when the user clicks. The logic never imports the DOM module; the DOM module imports the logic. Render from the data every time something changes, just as in the library project.

## Part 3: persistence

Save to `localStorage` whenever the data changes, and load on start:

- `JSON.stringify` the projects, todos included.
- On load, `JSON.parse` gives **plain objects**: rebuild your todos and projects from them so they get their methods back.
- Handle the first visit (nothing saved yet) and broken data (wrap `JSON.parse` in `try…catch` and start fresh).

## Tips

- Use **date-fns** (or the techniques from the dates lesson) for "due tomorrow" labels and for sorting.
- Use a `<dialog>` for the add/edit form.
- Commit often, with messages that say what changed. You'll thank yourself when something breaks.

## When you're done

Show it to someone and watch them use it without help. Whatever confuses them is your next task. That habit is worth more than any feature.
