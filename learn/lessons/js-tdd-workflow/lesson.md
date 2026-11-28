You've met the red-green-refactor loop. This lesson walks through a complete TDD session on a classic exercise, scoring a game of bowling, to show how a design **emerges** from tests.

## The rules, briefly

Ten frames; up to two rolls per frame. A **spare** (10 pins in two rolls) scores 10 plus the next roll; a **strike** (10 with the first roll) scores 10 plus the next two rolls. The tenth frame gets bonus rolls if needed.

## The session

**Test 1: a gutter game.** Twenty rolls of 0 score 0.

```js
test("gutter game", () => expect(score(Array(20).fill(0))).toBe(0));
```

Simplest pass: `return 0`. It feels silly, but it sets up the file, the import and the runner.

**Test 2: all ones** scores 20. Now summing the rolls passes: `rolls.reduce((a, b) => a + b, 0)`.

**Test 3: one spare.** `[5, 5, 3, …zeros]` scores 16 (10 + 3, then 3). Summing gives 13: red. To pass, you need to know where **frames** start, so the code changes shape: loop over ten frames with an index into the rolls. That's the design emerging from a test.

**Test 4: one strike.** `[10, 3, 4, …zeros]` scores 24. Add the strike branch; a strike advances the index by one roll, not two.

**Test 5: a perfect game.** Twelve strikes score 300. If your loop runs exactly ten frames, this passes without any new code: the bonus rolls are only ever read as bonuses.

**Refactor** between tests: extract `isStrike(i)`, `isSpare(i)`, `frameScore(i)` once the main function gets crowded. The tests keep you safe while you do.

## What the session teaches

- **Each test forces one decision.** You never write code "in case".
- **The design comes from the tests**: the frame loop appeared only when a test needed it.
- **Refactoring is safe** because every behaviour is pinned by a test.

## Habits that make testing stick

- Run tests constantly (watch mode) so feedback takes seconds.
- When you find a bug, first write a test that reproduces it, then fix it. That bug can never come back silently.
- Keep tests fast and independent: no test should depend on another having run first.
- Don't chase 100% coverage; test the behaviour that matters and the cases most likely to break.

TDD isn't the only way to work, and plenty of good developers write tests after the code. But practising it changes how you think about code: in terms of inputs, outputs and behaviour.
