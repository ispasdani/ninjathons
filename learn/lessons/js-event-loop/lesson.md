Why does this print in the order it does?

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// A, D, C, B
```

The answer is the **event loop**, the mechanism that lets single-threaded JavaScript handle many things at once.

## The pieces

- **The call stack**: the functions currently running. JavaScript runs one thing at a time, to completion.
- **Web APIs**: the browser does the waiting (timers, network, events) *outside* JavaScript.
- **The task queue** (macrotasks): callbacks ready to run: a timer that's fired, a click handler, a network event.
- **The microtask queue**: promise reactions (`.then`, `await` continuations) and `queueMicrotask` callbacks.

## The loop

1. Run the current task (at first, the whole script) until the stack is empty.
2. Run **every** microtask in the queue, including microtasks added while doing so.
3. Let the browser render if it needs to.
4. Take the next task from the task queue and go back to step 1.

So in the example: `A` and `D` print during the script. The promise reaction is a microtask, so `C` runs as soon as the script finishes. The timer's callback is a task, so `B` waits for the next turn of the loop, even with a delay of 0.

## Consequences

- **`setTimeout(f, 0)` doesn't mean "now"**: it means "after everything currently queued", and browsers clamp nested timers to at least 4 ms.
- **Long-running code freezes the page**: while a loop runs for two seconds, no clicks are handled and nothing redraws. Split heavy work into chunks, or move it to a Web Worker.
- **Microtasks can starve everything**: a promise chain that keeps queuing more microtasks never lets the loop reach rendering or timers.
- **`await` gives way**: everything after an `await` runs as a microtask once the awaited promise settles, letting other code run in between.

## A useful mental model

Read code in three passes: first everything synchronous, top to bottom; then microtasks, in the order they were queued; then tasks (timers by due time), each followed by the microtasks it queues. The exercise has you build exactly that simulation.

## See it

Search for "Loupe" (a visualiser by Philip Roberts) or the many event-loop animations online. Watching the stack and queues move once makes it click.
