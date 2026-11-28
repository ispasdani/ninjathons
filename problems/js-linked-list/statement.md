Build a singly linked list from scratch: a `Node` class (a value and a link to the next node) and a `LinkedList` class, without using an array to store the values. Run `ops` (values are strings without spaces; indexes start at 0):

| Command | Effect | Output |
|---|---|---|
| `append V` / `prepend V` | add at the end / start | none |
| `insertAt V I` | insert so V ends up at index I (0 to size allowed) | `out of range` if I isn't allowed |
| `removeAt I` | remove the node at I | its value, or `out of range` |
| `at I` | | the value at I, or `out of range` |
| `find V` | | the index of the first node with value V, or `-1` |
| `size`, `head`, `tail` | | the size; the first / last value, or `empty` |
| `reverse` | reverse the list in place | none |
| `print` | | every value as `( V ) -> `, ending in `null`, e.g. `( a ) -> ( b ) -> null` |

## Constraints

- Up to 3000 operations.
