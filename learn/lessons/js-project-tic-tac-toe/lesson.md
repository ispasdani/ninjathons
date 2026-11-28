Tic-tac-toe is small enough to finish in a day and big enough to teach the main lesson of this module: **organising code** so each part has one job.

## The pieces

- **Gameboard**: one object (a module) holding the nine cells. It can place a marker and report the cells. It knows nothing about players or the page.
- **Players**: made by a factory: a name and a marker.
- **Game controller**: one module that tracks whose turn it is, asks the board to place markers, checks for a winner or a draw, and switches turns.
- **Display controller** (part 2): reads the board and draws it, and turns clicks into moves.

Aim for almost nothing in the global scope: the board and the controllers are each a single module.

## Part 1: the logic (checked)

Two exercises check the logic with no page at all:

1. **Who won?** Given a board, decide the result. There are only eight winning lines, so list them as index triples and check each one.
2. **Play a game.** Given a list of attempted moves, play them in turn, ignoring illegal ones, and report the result.

Get the game working in the console first. If you start with the page, logic and display tangle together and every bug becomes harder to find.

## Part 2: the page (in your own editor)

Once the logic passes:

1. Render the board as nine buttons in a grid (CSS Grid, three columns).
2. Give each button a `data-index`. One click listener on the board container can handle all nine (that's **event delegation**): `event.target.dataset.index` tells you which was clicked.
3. After each move, re-render from the board's state and show whose turn it is, or the result.
4. Add inputs for the players' names and a restart button.

Using `<button>`s rather than `<div>`s means the board works with the keyboard for free: Tab moves between cells and Enter plays.

## Stretch goals

- Keep score across rounds.
- Add a computer player: first random free cells, then one that blocks your winning lines, then one that never loses (look up the *minimax* algorithm).
