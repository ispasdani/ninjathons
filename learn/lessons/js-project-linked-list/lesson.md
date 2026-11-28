Arrays hide a lot of work from you. Building a **linked list** yourself shows what a data structure really is: some objects, some references between them, and the rules that keep them consistent.

## The idea

A linked list is a chain of **nodes**. Each node holds a value and a reference to the next node; the last node's `next` is `null`. The list itself only needs to remember the **head** (the first node), and perhaps its length.

```js
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

class LinkedList {
  head = null;
  length = 0;
}
```

```
head → ( a ) → ( b ) → ( c ) → null
```

## The operations

- **`prepend(v)`**: the new node points at the old head and becomes the head. O(1).
- **`append(v)`**: walk to the last node and attach the new one. O(n), or O(1) if you also keep a `tail` reference.
- **`at(i)`**: start at the head and follow `next` i times. O(n).
- **`insertAt(v, i)`**: find the node **before** position i, point the new node at its `next`, then point it at the new node. Index 0 has no node before it, so it's a prepend.
- **`removeAt(i)`**: find the node before i and point it past the removed node. Again, index 0 is special: the head moves.
- **`find(v)`**: walk until a node's value matches, counting as you go.
- **`reverse()`**: walk once, turning each `next` around to point at the previous node.

```js
reverse() {
  let prev = null;
  let current = this.head;
  while (current) {
    const next = current.next; // remember where to go
    current.next = prev;       // turn the arrow around
    prev = current;
    current = next;
  }
  this.head = prev;
}
```

## Draw it

Before writing each method, draw boxes and arrows on paper and redraw them step by step. Almost every linked-list bug is an arrow updated in the wrong order (losing the rest of the list) or a forgotten special case: the empty list, the first node, the last node.

## Test it

Write tests for each method, especially the edge cases: removing from an empty list, inserting at the end (index equal to the length), removing the only node. The exercise checks all of them through a sequence of commands.

## Why bother, when arrays exist?

You'll rarely use a hand-written linked list in a JavaScript app. But linked structures are everywhere underneath: the DOM, React's fiber tree, hash map buckets, undo histories. And you'll use this one as the buckets of your hash map in two lessons.
