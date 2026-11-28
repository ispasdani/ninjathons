The final project of the course is a game of Battleship against the computer. It brings everything together: classes, modules, a bundler, testing, and a careful split between game logic and the DOM.

## Build it test-first

This is the project where TDD pays off. Write the logic as classes with tests **before** touching the page:

1. **`Ship`**: a length, a number of hits, `hit()` and `isSunk()`.
2. **`Gameboard`**: places ships at coordinates (refusing ships off the board or overlapping others), `receiveAttack(row, col)` that hits a ship or records a miss, refuses repeated attacks, and reports whether all ships are sunk.
3. **`Player`**: a real or computer player, each with their own gameboard.

Test only **public behaviour**: what `receiveAttack` returns and whether the board reports all ships sunk, not the internal arrays. That way you can change how the board stores things without rewriting tests.

The exercise checks a `Gameboard` like this through a sequence of placements and attacks.

## Then the game

4. A **game controller** creates two players, places ships (fixed positions at first), and alternates turns until one fleet is sunk.
5. A **DOM module** draws both boards (your own showing ships, the enemy's showing only hits and misses) and turns clicks on the enemy board into attacks. It calls the game logic; the logic never touches the DOM.
6. The **computer** attacks random squares it hasn't tried yet.

## Stretch goals

- Let the player place ships by dragging them, or with a "randomise" button.
- Make the computer smarter: after a hit, try the neighbouring squares first.
- Two-player mode on one screen, with a "pass the device" screen between turns.

## Wrapping up the course

If you've worked through this roadmap, you can organise a real JavaScript application, use the tools professional developers use every day, work with APIs, test your code, reason about performance, and collaborate with Git. Next up: Advanced HTML and CSS for polish and accessibility, then React.
