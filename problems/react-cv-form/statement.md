Model the state of a CV builder with three sections: `general` (`name`, `email`), `education` (`school`, `year`) and `work` (`company`, `role`). All fields start empty. Each section is either **showing** its saved values or being **edited** in a form with a draft.

| Event | Effect |
|---|---|
| `edit SECTION` | start editing: the draft starts as a copy of the saved values (does nothing if already editing) |
| `change SECTION FIELD TEXT…` | set the draft's field to the rest of the line (may contain spaces, may be empty); if the section isn't being edited, output `error: SECTION is not being edited` |
| `submit SECTION` | save the draft and stop editing (nothing if not editing) |
| `cancel SECTION` | discard the draft and stop editing |
| `show SECTION` | output `SECTION: FIELD=VALUE, FIELD=VALUE` with the **saved** values (`-` for empty), plus ` (editing)` if a draft is open |

## Constraints

- Up to 2000 events.
