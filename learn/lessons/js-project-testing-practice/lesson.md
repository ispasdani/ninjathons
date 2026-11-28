Time to practise the TDD loop on small, self-contained functions. You'll set up a project with a test runner and write two functions, **writing the tests yourself, before the code**.

## Setup

```bash
npm init -y
npm install --save-dev vitest
```

Add `"test": "vitest"` to `package.json`, create one `.js` file and one `.test.js` file per function, and run `npm test`. Vitest re-runs the tests every time you save, which makes the loop very fast.

## The functions

1. **`titleCase(text)`**: headline capitalisation with a list of small words, special handling for words like "iPhone", and hyphenated words.
2. **Roman numerals both ways**: numbers to numerals and back, rejecting numerals that aren't written in standard form.

Each exercise describes the rules; turning them into tests is your job.

## The loop, concretely

For `titleCase`:

1. Test: `titleCase("hello")` is `"Hello"`. Run it: **red** (the function doesn't exist).
2. Write the simplest code that passes. **Green**.
3. Next test: two words. Red. Make it pass. Green.
4. Next: small words lowercase in the middle. Red, green.
5. Next: …but capitalised when first or last. And so on.
6. After each green, look for a chance to **refactor**: rename, remove duplication. The tests tell you immediately if you broke something.

Take small steps. If a test needs more than a few lines of new code to pass, it's testing too much at once.

## Choosing cases

For each rule, think of the case that would **break** a naive version:

- What about leading or trailing spaces? Multiple spaces between words?
- What if the whole title is one small word, like "a"?
- Is "IIII" a valid numeral? Is "0"? Is "3999"? "4000"?

Writing those tests often reveals that the rules themselves were unclear, which is the best moment to find out.

## When the exercises pass

Look at your test files. They're a precise, runnable description of what each function does. That's the hidden benefit of tests: they're documentation that can't go out of date.
