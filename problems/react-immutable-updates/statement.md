React decides whether state changed by comparing **references** (`Object.is`). So you never change state in place: you copy every object on the path to the change and reuse everything else (structural sharing).

Start with the state in `stateJson` and apply `ops` immutably. Each op is `CMD PATH [VALUE]`, where `PATH` is dot-separated keys and array indexes (like `user.address.city` or `todos.2.done`) and `VALUE` is JSON:

- `set PATH VALUE`: set the value at the path. If it's already `Object.is`-equal, **nothing** changes (no copies).
- `push PATH VALUE`: append to the array at the path.
- `remove PATH INDEX`: remove the element at that index of the array at the path (an index past the end still makes a new array).
- `toggle PATH`: flip the boolean at the path.

For each op, output the paths whose **object or array** got a new identity, sorted with `sort()` and joined by `,` (the root is `root`; others are written like the op paths), or `no change`. A changed primitive value doesn't count, but the objects containing it do. Finally output the resulting state as compact JSON.

## Constraints

- Up to 300 ops; every path exists and leads to the right type.
