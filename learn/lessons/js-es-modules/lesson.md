Once a project grows past a few hundred lines, one file becomes painful. **ES modules** let you split code into files that each declare what they share (`export`) and what they need (`import`).

## Exporting and importing

```js
// math.js
export const TAU = Math.PI * 2;
export function circleArea(r) {
  return Math.PI * r * r;
}

// main.js
import { circleArea, TAU } from "./math.js";
console.log(circleArea(2));
```

- **Named exports** (`export function …`) are imported by name, in braces. Rename on import with `as`: `import { circleArea as area } from "./math.js"`.
- A module can also have one **default export**, imported without braces and under any name:

```js
// Gameboard.js
export default class Gameboard { … }

// main.js
import Gameboard from "./Gameboard.js";
```

- `import * as math from "./math.js"` gathers every named export into one object.

Many teams prefer named exports everywhere: they're easier to search for, and editors can auto-import them reliably.

## In the browser

```html
<script type="module" src="main.js"></script>
```

`type="module"` changes a few things:

- Each module has **its own scope**: top-level variables aren't globals. (The IIFE trick from the module pattern lesson isn't needed for that anymore.)
- Modules always run in **strict mode**.
- Module scripts are **deferred**: they run after the HTML has been parsed, so `document.querySelector` finds your elements.
- Import paths need the file extension (`./math.js`) when there's no bundler; bundlers usually let you leave it off.
- They only load over `http(s)`, not by double-clicking the file (use a local dev server).

## How a module graph loads

The imports form a **graph**: `main.js` imports `ui.js` and `api.js`, which import `utils.js`, and so on. The browser:

1. fetches the entry module and reads its `import` lines,
2. fetches those, and their imports, until it has the whole graph,
3. then **runs** the modules, each only after the modules it imports have run, and each **exactly once**, however many modules import it.

So in a graph where `main` imports `ui` then `api`, and both import `utils`, the order is `utils`, `ui`, `api`, `main`. Imports can even form cycles (`a` imports `b` which imports `a`); the browser handles them, though a module in a cycle may see another's exports before they're initialised, which is a good reason to avoid cycles.

## Exports are live bindings

An imported name isn't a copy: it's a read-only view of the exporting module's variable. If the module changes its `export let count`, importers see the new value. You can't assign to an import, though.

## Dynamic import

`import()` loads a module on demand and returns a promise:

```js
button.addEventListener("click", async () => {
  const { openEditor } = await import("./editor.js");
  openEditor();
});
```

Code the user may never need isn't downloaded at startup. Bundlers use this to split apps into chunks, as you'll see shortly.
