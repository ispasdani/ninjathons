You can build a lot without any computer science. But as soon as data grows (thousands of products, millions of messages), the *way* you solve a problem starts to matter as much as solving it. Computer science gives you the vocabulary and tools for that.

## Algorithms

An **algorithm** is a precise, step-by-step method for solving a problem. Recipes, directions and long division are algorithms. In programming, the interesting question is usually not "does it work?" but "how does the work grow as the input grows?"

## Comparing two algorithms

Finding a name in a sorted list of 1,000,000 names:

- **Linear search**: check each name from the start. In the worst case that's 1,000,000 checks.
- **Binary search**: look at the middle; if your name comes before it, throw away the second half, otherwise the first. Repeat. Each check halves the list, so it takes at most **20** checks (2²⁰ is about a million).

Both are correct. One is 50,000 times faster on this input, and the gap grows with the list. The exercise has you count the steps of both, query by query, to see it for yourself.

## Data structures

A **data structure** is a way of organising data so certain operations are fast:

- **Arrays**: fast to read by position; slow to search unless sorted.
- **Hash maps** (objects, `Map`): fast to look up by key.
- **Stacks and queues**: fast to add and remove at the ends.
- **Trees**: keep data sorted and searchable.
- **Graphs**: model connections: roads, friendships, dependencies.

Choosing the right structure often turns a slow program into a fast one with no clever tricks at all.

## What's coming in this module

- **Recursion**: functions that call themselves, the natural way to handle nested and tree-shaped data.
- **Time and space complexity**: describing how work and memory grow, with Big O notation.
- **A tour of data structures**: what each is good at.
- Then a module of projects where you **build** a linked list, a hash map and a binary search tree, and solve a pathfinding problem.

You don't need to be good at maths. You need to be willing to count things carefully, which you've been doing since the first lesson.
