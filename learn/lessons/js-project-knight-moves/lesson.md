How many moves does a chess knight need to get from one square to another? This classic puzzle is really a **graph** problem, and solving it introduces the most useful graph algorithm there is.

## The board as a graph

- Every square is a **node**.
- There's an **edge** between two squares if a knight can jump from one to the other: two squares one way and one square at right angles. From the middle of the board that's 8 neighbours; from a corner, 2.

You don't need to build the graph in advance: generate a square's neighbours when you need them.

```js
const jumps = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const neighbours = ([r, c]) =>
  jumps.map(([dr, dc]) => [r + dr, c + dc]).filter(([nr, nc]) => nr >= 0 && nc >= 0 && nr < 8 && nc < 8);
```

## Breadth-first search

**BFS** explores outward in rings: first every square one move away, then every square two moves away, and so on. So the first time it reaches the target, it has found a **shortest** path.

1. Put the start in a queue, marked as distance 0.
2. Take the next square from the front of the queue.
3. For each neighbour not seen before: record its distance (one more) and where it came from, and add it to the back of the queue.
4. Stop when you take the target out of the queue.

Recording the square each one was reached **from** lets you walk back from the target to rebuild the path itself:

```
You made it in 3 moves! Here's your path:
[3,3] [4,5] [2,4] [4,3]
```

## Why not depth-first?

Depth-first search dives down one path as far as it goes before backtracking. It finds *a* path, but not necessarily the shortest, and on this board it can wander for a very long time. Use DFS to ask "is there a path?", BFS to ask "what's the shortest path?" when every move costs the same.

## Variations (in the exercise)

The exercise generalises the board to n × n and adds **blocked** squares the knight can't land on. The algorithm doesn't change at all: blocked squares just aren't neighbours. That's the power of thinking in graphs: maze solvers, route planners and "degrees of separation" on social networks are all the same BFS.
