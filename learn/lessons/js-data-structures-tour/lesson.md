Choosing a data structure is choosing which operations are cheap. Here's a tour of the ones you'll meet everywhere, and you'll build several of them in the next module.

## Arrays

Elements side by side in memory, read by position in O(1). Adding or removing at the **end** is O(1); at the **front** or middle it's O(n), because everything after has to move. Searching an unsorted array is O(n).

## Stacks: last in, first out

Push on top, pop from the top, both O(1). In JavaScript, an array with `push` and `pop` is a perfect stack. Stacks model undo history, the browser's back button, matching brackets, and the call stack itself.

## Queues: first in, first out

Add at the back, remove from the front. Arrays make poor queues: `shift()` is O(n). Real queues use a linked list, a circular buffer, or **two stacks** (the exercise): push onto one, pop from the other, and pour one into the other only when needed, so each element moves at most once. Queues model task scheduling, breadth-first search, print jobs and the event loop's task queue.

## Linked lists

Nodes that each hold a value and a pointer to the next node. Adding or removing at a known node is O(1) (just repoint), but reaching the 500th node means walking 500 links: O(n). They're the building block of other structures, and a classic interview topic.

## Hash maps

Store key–value pairs with O(1) average lookup, insert and delete, by turning each key into an array index with a **hash function**. JavaScript's `Map` and plain objects are hash maps; `Set` is the keys-only version. You'll build one from scratch soon.

## Trees

Nodes with children. A **binary search tree** keeps smaller values to the left and larger to the right, so search, insert and delete take O(log n) when the tree is balanced (and degrade to O(n) when it isn't). The DOM is a tree; so is your file system, and so is a parsed program.

## Heaps

A tree-shaped structure that always gives you the smallest (or largest) element in O(1) and adds or removes in O(log n). Used for priority queues: "process the most urgent task next", and in Dijkstra's shortest-path algorithm.

## Graphs

Nodes connected by edges, without a tree's strict parent-child shape: road maps, social networks, module imports, game boards. Usually stored as an **adjacency list** (a map from each node to its neighbours) and explored with breadth-first or depth-first search.

## Summary

| Structure | Fast at | Slow at |
|---|---|---|
| array | index access, end push/pop | front insert/remove, search |
| stack | push/pop | anything but the top |
| queue | enqueue/dequeue | random access |
| linked list | insert/remove at a node | finding by position |
| hash map | lookup by key | ordered traversal |
| balanced BST | ordered lookup, range queries | (fine at most things) |
| heap | min/max | search |
