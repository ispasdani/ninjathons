So far you've checked your code by running it and looking. That works until the project grows: every change risks breaking something you checked last week, and checking everything by hand takes longer each time. **Automated tests** are small programs that check your code for you, in seconds, every time.

## A first test

Install a test runner. **Jest** is the long-standing standard; **Vitest** is a fast modern alternative with the same API. Either works:

```bash
npm install --save-dev vitest
```

```js
// sum.js
export function sum(a, b) {
  return a + b;
}

// sum.test.js
import { test, expect } from "vitest";
import { sum } from "./sum.js";

test("adds two numbers", () => {
  expect(sum(2, 3)).toBe(5);
});
```

Add `"test": "vitest"` to your scripts and run `npm test`. The runner finds every `*.test.js` file, runs the tests and reports which passed.

## Matchers

| Matcher | Checks |
|---|---|
| `toBe(x)` | the same value (`Object.is`): numbers, strings, the same object |
| `toEqual(x)` | the same **contents**: use for objects and arrays |
| `toBeCloseTo(0.3)` | floating-point numbers, with tolerance |
| `toContain(x)` | an array or string includes x |
| `toThrow(ErrorType)` | the function throws (wrap the call: `expect(() => f()).toThrow()`) |
| `.not.toBe(x)` | the opposite of any matcher |

## Arrange, act, assert

Good tests have three parts and test **one behaviour** each:

```js
test("a new account starts empty", () => {
  const account = new Account("Ana");   // arrange
  const balance = account.balance;       // act
  expect(balance).toBe(0);               // assert
});
```

Name tests after the behaviour, not the method: "rejects withdrawals larger than the balance" tells you what broke when it fails.

## What to test

- **Typical cases**: the normal input.
- **Edge cases**: empty strings and arrays, zero, negative numbers, the largest allowed value, duplicates.
- **Error cases**: invalid input throws or returns the error you promised.

Test what the function **does** (its outputs for given inputs), not how it does it. Then you can rewrite the inside freely and the tests still tell you whether it works.

## Test-driven development

TDD flips the order: write a test **first**, watch it fail, write just enough code to pass it, then tidy up. Repeat. The cycle is **red, green, refactor**.

It sounds backwards, but it makes you decide exactly what the code should do before writing it, and you end up with tests for everything. The exercise gives you a test file written before the function existed; your job is to make it pass, one test at a time.
