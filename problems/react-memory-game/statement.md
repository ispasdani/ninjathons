A memory game shows 12 cards (they're shuffled after every click, so position doesn't help). The goal: click every card **once**. Clicking a card you've already clicked this round ends the round.

Each entry of `clicks` is a card id, or `reset`. After each, output:

- a new card: add one to the score. Output `score S best B`. If the score reaches 12, output `you win! score 12 best B` instead and start a new round (score 0, nothing clicked).
- a card already clicked this round: `game over: ID twice, score S best B`, then start a new round.
- `reset`: start a new round and output `score 0 best B`.

`best` is the highest score reached so far and survives new rounds.
