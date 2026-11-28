Score a complete game of ten-pin bowling. A great problem for test-driven development: start with a gutter game, then all ones, then one spare, one strike, then a perfect game.

A game is ten **frames**. In each frame the player has up to two rolls to knock down 10 pins.

- **Open frame**: fewer than 10 pins in two rolls. Score = pins knocked down.
- **Spare**: all 10 in two rolls. Score = 10 + the next **one** roll.
- **Strike**: all 10 with the first roll (the frame ends there). Score = 10 + the next **two** rolls.

In the tenth frame, a spare earns one bonus roll and a strike earns two, just so its bonus can be counted; bonus rolls don't score on their own.

`rolls` is every roll of a complete, valid game. Return the total score.
