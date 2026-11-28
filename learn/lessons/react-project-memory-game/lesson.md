In this project you'll build a memory game: twelve cards with pictures from a public API. The player must click every card **once**; the cards shuffle after every click, so remembering positions doesn't help. Clicking a card twice ends the round.

## Part 1: the rules (checked)

The exercise checks the game rules with no UI: scoring, game over on a repeated card, the best score surviving new rounds, and winning when all twelve are clicked. In React, the state is:

- the set of card ids clicked this round,
- the best score.

The current score is just the size of the set, so it's **derived**, not stored. When updating the set, create a new one (`new Set([...clicked, id])`) so React sees the change.

## Part 2: the app

1. **Fetch the cards** in an effect when the app mounts: twelve Pokémon, Giphy images or Studio Ghibli characters (any free API that allows browser requests). Store `{ id, name, imageUrl }` objects in state, and handle loading and errors.
2. **Render** a `Scoreboard` and a grid of `Card` components. Each card is a `<button>` with an image and its name, so the game works with a keyboard.
3. **On click**: update the score according to the rules, then shuffle the cards. A correct shuffle is the Fisher–Yates algorithm:

```js
function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
```

(`array.sort(() => Math.random() - 0.5)` looks shorter but doesn't shuffle fairly.)

4. Give each card a stable `key` (its id), so React moves the DOM nodes instead of recreating them, and the images don't reload on every shuffle.

## Tips

- Fetch once, not on every render: an effect with an empty dependency array, plus the `ignore` cleanup flag.
- Show a friendly message while images load.

## Stretch goals

- Difficulty levels with 8, 12 or 20 cards.
- Keep the best score in `localStorage`.
- A small flip animation when the cards shuffle (with reduced-motion respected).
