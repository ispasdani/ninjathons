Build a game in the style of the "find the hidden character" picture books: a big busy image, and the player has to find several characters in it. They click a spot, pick a character name from a dropdown, and the server says whether they were right. When all are found, the server reports their time and they can enter a name for the leaderboard.

## Why a back end?

If the character positions were in the front-end code, anyone could open DevTools and read them, or post a fake time to the leaderboard. Keep the answers, the timing and the scores **on the server**, and have the client send only what the player did.

## Part 1: the server logic (checked)

The exercise checks the game rules:

- Character positions are stored as **fractions** of the image size (a box from 0.10 to 0.15 across, say), so a click on a phone and a click on a big monitor can both be checked: divide the click's pixel position by the displayed image size.
- The server starts a timer when a game starts and computes the time itself when the last character is found.
- Repeat guesses and guesses after the game ends are handled.
- Finished games can submit one name to the leaderboard.

## Part 2: the app

1. **API**: `POST /games` (start, returns a game id), `POST /games/:id/guesses`, `POST /games/:id/score`, `GET /leaderboard`, plus the list of characters to find.
2. **Database**: images, characters with their boxes, games (start time, found characters, finish time), scores.
3. **Front end** (React): the image; on click, show a targeting box and a dropdown of characters at the click position; send the guess; mark found characters on the image; show a timer and the leaderboard.

Measure the click relative to the image (`event.nativeEvent.offsetX` or `getBoundingClientRect`), and send the image's displayed width and height with it.

## Things to think about

- A player could start a game, wait, then submit guesses all at once. Is that a problem for your leaderboard? (Server-side timing makes it honest at least.)
- Should a player be able to see the leaderboard before finishing?

## Stretch goals

- Several images, each with its own leaderboard.
- Keyboard and screen-reader support: let players pick a grid cell instead of clicking, so the game isn't mouse-only.
