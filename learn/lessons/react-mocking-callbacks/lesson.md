Components often report to their parent through callbacks: `onSubmit`, `onDelete`, `onChange`. To test that a component calls them correctly, pass a **mock function**.

```jsx
import { vi } from "vitest";

test("submits the trimmed email", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<NewsletterForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText("Email"), "  ana@example.com ");
  await user.click(screen.getByRole("button", { name: "Subscribe" }));

  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onSubmit).toHaveBeenCalledWith("ana@example.com");
});
```

## What a mock records

A mock function remembers every call:

- `mock.calls`: an array of each call's arguments,
- `toHaveBeenCalled()`, `toHaveBeenCalledTimes(n)`, `toHaveBeenCalledWith(...args)`, `toHaveBeenLastCalledWith(...)`, `toHaveBeenNthCalledWith(n, ...)`.

And you control what it returns:

```js
const fetchUser = vi.fn();
fetchUser.mockReturnValue({ name: "Ana" });       // every call
fetchUser.mockReturnValueOnce({ name: "First" }); // just the next call
fetchUser.mockResolvedValue({ name: "Ana" });     // for async functions
```

Once-values are used first, in order; then the default. `mockClear()` forgets recorded calls but keeps return values; `mockReset()` forgets both. Mixing these up is a common source of tests that pass alone and fail together. The exercise has you implement these behaviours.

## Mocking modules

When a component imports something you don't want to run in tests (an analytics library, a module that talks to the network), mock the whole module:

```js
vi.mock("./api", () => ({ getProducts: vi.fn().mockResolvedValue([{ id: 1, name: "Mug" }]) }));
```

## Mocking the network

For components that fetch, **Mock Service Worker** (MSW) intercepts requests at the network level and returns canned responses. Your component's real fetching code runs unchanged, which makes the test more realistic than mocking `fetch` itself.

## Keep mocks honest

A mock is a promise about how something behaves. If the real API changes and the mock doesn't, tests keep passing while the app breaks. Mock at the edges (network, storage, time), keep mocks close to reality, and have a few end-to-end tests (with a tool like Playwright) that use the real thing.
