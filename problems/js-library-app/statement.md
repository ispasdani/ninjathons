Build the logic of a small reading-list app. Each book has a title, an author, a page count and whether it's been read. Run the commands in `ops` (fields separated by `|`):

| Command | Effect | Output |
|---|---|---|
| `add|TITLE|AUTHOR|PAGES|yes` or `…|no` | adds a book to the end (read or not) | none |
| `toggle|I` | flips book `I`'s read status (0-based); ignored if there's no book `I` | none |
| `remove|I` | removes book `I`, shifting later books down; ignored if there's no book `I` | none |
| `unread` | | how many books aren't read, as a string |
| `list` | | every book as `I: TITLE by AUTHOR, PAGES pages, read` (or `not read yet`), joined with `"; "`, or `"empty"` |

## Constraints

- Up to 1000 commands. Titles and authors contain no `|`.
