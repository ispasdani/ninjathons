Build the logic of a todo app with projects. There's always a project called `Inbox`. Each todo has a title (unique within its project), a due date (`YYYY-MM-DD`), a priority (`high`, `medium` or `low`) and whether it's done. Commands use `|` between fields:

| Command | Effect | Error output |
|---|---|---|
| `project|NAME` | create a project | `error: project exists` |
| `add|PROJECT|TITLE|DUE|PRIORITY` | add a todo | `error: no project`, `error: duplicate` |
| `done|PROJECT|TITLE` | toggle done | `error: no todo` |
| `delete|PROJECT|TITLE` | remove it | `error: no todo` |
| `move|FROM|TITLE|TO` | move it to another project | `error: cannot move` (no such todo or no `TO` project), `error: duplicate` |
| `drop|NAME` | delete a project, moving its todos to Inbox (any whose title is already in Inbox are deleted instead) | `error: cannot drop` (Inbox, or no such project) |
| `list|PROJECT` | output the project | `error: no project` |
| `projects` | output every project as `NAME(OPEN)` in creation order, separated by spaces, where OPEN counts todos not done | |

`list` outputs `PROJECT: ` followed by the todos joined with `"; "`, each `[ ] TITLE (DUE, PRIORITY)` (or `[x]` when done), or `nothing to do` if it's empty. Order: not-done before done, then earlier due date first, then high before medium before low, then the order they were added to the project.

Errors are output as shown and change nothing. Commands that succeed output nothing (except `list` and `projects`).

## Constraints

- Up to 3000 commands.
