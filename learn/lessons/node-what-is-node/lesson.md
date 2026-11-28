**Node.js** is a JavaScript runtime: Google's V8 engine (the one in Chrome), plus a library called **libuv** that gives JavaScript access to files, networks, timers and processes. There's no DOM and no `window`; instead there are modules like `fs`, `http`, `path` and `crypto`.

## Run some JavaScript

```bash
node --version
node              # an interactive REPL
node hello.js     # run a file
node --watch server.js   # restart when files change
```

Modern Node supports ES modules (`import`) when files end in `.mjs` or `package.json` has `"type": "module"`, which is what this course uses. Older code uses CommonJS (`require`), covered in the next lesson.

## Non-blocking I/O

A web server spends most of its time **waiting**: for the database, for a file, for another API. Node doesn't block while it waits. It starts the operation, registers a callback (or a promise), and carries on handling other requests. When the operation finishes, the callback is queued and runs on the main thread.

```js
import { readFile } from "node:fs/promises";

const text = await readFile("notes.txt", "utf8"); // other requests run while this waits
```

One thread can serve thousands of connections this way. The flip side: **CPU-heavy work blocks everything**. A loop that takes two seconds stops every other request for two seconds. Heavy computation belongs in worker threads or a separate service.

## The event loop, Node edition

Like the browser, Node runs callbacks from queues, but it has a few more. Each turn of the loop goes through **phases**:

1. **timers**: callbacks from `setTimeout` and `setInterval` that are due,
2. **poll**: I/O callbacks (a file was read, a request arrived),
3. **check**: callbacks from `setImmediate`,
4. close callbacks.

And between **every** callback, Node drains two special queues:

- the **next-tick** queue (`process.nextTick`), first, completely,
- then the **microtask** queue (promise callbacks), completely.

A next-tick scheduled from inside a promise callback has to wait until the microtask queue is empty. So inside an I/O callback, the order is: synchronous code, next-ticks, promise callbacks, then `setImmediate` (the check phase comes right after poll), then `setTimeout(…, 0)` (on the next turn, in the timers phase). The exercise has you trace exactly that.

In the main module, whether `setTimeout(…, 0)` or `setImmediate` runs first depends on timing, which is one reason not to rely on such ordering in real code.

## Practical consequences

- Prefer `async`/`await` and promise-based APIs (`node:fs/promises`).
- Never use the `…Sync` functions (like `readFileSync`) inside request handlers: they block every other request. They're fine in start-up scripts.
- `process.nextTick` is rarely needed in application code; `queueMicrotask` or promises usually express the intent better.
