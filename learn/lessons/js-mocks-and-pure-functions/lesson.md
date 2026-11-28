Some code is easy to test: give it input, check the output. Other code talks to the network, reads the clock, touches the DOM or picks random numbers, and testing it feels impossible. The difference is mostly **design**, and the rest is a few tools.

## Pure functions

A **pure function**:

- returns the same output for the same input, and
- changes nothing outside itself (no side effects).

```js
// Pure: easy to test
function applyDiscount(total, percent) {
  return total - Math.floor(total * percent / 100);
}

// Impure: reads the clock and the DOM
function showGreeting() {
  const hour = new Date().getHours();
  document.querySelector("h1").textContent = hour < 12 ? "Good morning" : "Hello";
}
```

Make most of your code pure and push side effects to the edges. Split `showGreeting` into a pure `greetingFor(hour)` (tested easily) and a thin function that reads the clock and writes to the page (barely needs testing).

## Passing dependencies in

When code needs something impure, pass it in rather than reaching for it:

```js
function createWeatherService(fetchFn = fetch) {
  return {
    async today(city) {
      const res = await fetchFn(`/api/weather?city=${city}`);
      return (await res.json()).summary;
    },
  };
}
```

In a test, pass a fake `fetchFn` that returns canned data. No network, no flakiness.

## Mocks

A **mock** is a fake function that records how it was called:

```js
import { vi, test, expect } from "vitest";

test("saves after adding", () => {
  const save = vi.fn();
  const list = createTodoList({ save });
  list.add("Milk");
  expect(save).toHaveBeenCalledTimes(1);
  expect(save).toHaveBeenCalledWith([{ title: "Milk", done: false }]);
});
```

Use mocks for the **edges** (storage, network, analytics) and check that your code calls them correctly. Don't mock your own small functions: then you're only testing that the code is written the way it's written.

## Fake timers

Code with `setTimeout` (debouncing, retries, animations) would make tests slow and unpredictable. Fake timers let the test control the clock:

```js
test("debounced search waits for a pause", () => {
  vi.useFakeTimers();
  const search = vi.fn();
  const debounced = debounce(search, 300);

  debounced("a"); debounced("ab"); debounced("abc");
  vi.advanceTimersByTime(299);
  expect(search).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(search).toHaveBeenCalledWith("abc");
  vi.useRealTimers();
});
```

The test runs instantly and always gives the same result. In the exercise you'll calculate exactly the times such a test would see a debounced function fire.
