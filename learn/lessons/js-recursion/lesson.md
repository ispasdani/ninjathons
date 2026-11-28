A **recursive** function calls itself to solve a smaller version of the same problem. It sounds circular, but it's often the clearest way to handle problems that contain smaller copies of themselves: nested lists, folders inside folders, trees.

## The shape of a recursive function

```js
function factorial(n) {
  if (n <= 1) return 1;        // base case: small enough to answer directly
  return n * factorial(n - 1); // recursive case: shrink the problem
}
```

Every recursive function needs:

1. a **base case** that returns without recursing, and
2. a **recursive case** that moves **towards** the base case.

Forget either and the function calls itself forever until JavaScript gives up with "Maximum call stack size exceeded".

## What actually happens

Each call gets its own variables and waits on the **call stack** for the call it made:

```
factorial(4)
  4 * factorial(3)
        3 * factorial(2)
              2 * factorial(1)
                    → 1
              → 2
        → 6
  → 24
```

The calls go down to the base case, then the results come back up. Stepping through this once in the debugger is worth more than any explanation.

## Recursive data

Recursion shines when the **data** is recursive. A nested array is either a number or an array of (number or array):

```js
function deepCount(value) {
  if (!Array.isArray(value)) return 1;
  return value.reduce((total, item) => total + deepCount(item), 0);
}
deepCount([1, [2, [3, 4]], 5]); // 5
```

The code's shape mirrors the data's shape. Loops can't do this naturally because you don't know in advance how deep the nesting goes. The same applies to the DOM (elements contain elements), file systems, JSON and comment threads.

## Passing information down

Sometimes each level needs to know something about where it is, such as its depth. Add a parameter:

```js
function printTree(node, depth = 0) {
  console.log("  ".repeat(depth) + node.name);
  for (const child of node.children) printTree(child, depth + 1);
}
```

## Recursion or loop?

Anything recursive can be written with a loop (and an explicit stack), and vice versa. Use recursion when the problem is naturally recursive: the code is shorter and clearer. Use a loop for simple repetition (summing an array), and for very deep inputs: JavaScript's stack holds roughly ten thousand calls, so recursing over a 100,000-element linked list will crash.
