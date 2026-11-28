Your first React project: an app for building a CV. It has three sections (general information, education and work experience), each showing its saved details with an **Edit** button. Editing opens a form; **Save** stores the changes and **Cancel** discards them.

## Part 1: the state (checked)

Getting the state model right is the whole project; the UI falls out of it. The exercise checks it through a series of events. Each section has:

- the **saved** values, which are displayed, and
- an optional **draft**, which exists only while the section is being edited.

Editing copies the saved values into a new draft object. Typing changes only the draft. Saving replaces the saved values with the draft; cancelling throws the draft away. Copying matters: if the draft were the same object as the saved values, every keystroke would change the CV immediately and Cancel couldn't work.

## Part 2: the components

1. `App` holds the state for all sections (or each `Section` holds its own: try both and see which you prefer).
2. A `Section` component receives its title, saved values, whether it's editing, and callbacks. It renders either the values with an Edit button, or a form.
3. Form inputs are **controlled**: `value={draft.name}` and `onChange={(e) => onChange("name", e.target.value)}`.
4. The form's `onSubmit` calls `event.preventDefault()`, then saves.

## Tips

- Name things by what they mean (`isEditing`, `draft`, `onSave`), not by how they look.
- Keep the fields of each section in an array of `{ name, label, type }` objects and map over it, so adding a field doesn't mean copying JSX.
- Use the React DevTools Components tab to watch the state change as you type.

## Stretch goals

- Let people add several jobs and schools, each with its own edit state (you'll need ids and keys).
- A "Preview" mode that hides all the buttons and lays the CV out for printing, with a `@media print` stylesheet.
- Save everything to `localStorage`.
