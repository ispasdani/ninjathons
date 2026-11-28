Testing a component means rendering it, interacting with it the way a person would, and checking what appears. **React Testing Library** (RTL) is the standard tool, usually with **Vitest** (or Jest) as the runner.

```bash
npm install --save-dev vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

Set `test.environment` to `"jsdom"` in `vite.config.js` so tests have a simulated DOM.

## A first test

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter";

test("increments when clicked", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  await user.click(screen.getByRole("button", { name: /clicked 0 times/i }));

  expect(screen.getByRole("button", { name: /clicked 1 times/i })).toBeInTheDocument();
});
```

## Query the way users do

RTL's philosophy: the more your tests resemble how people use your app, the more confidence they give. So you find elements by what people perceive, in this order of preference:

1. **`ByRole`** with a name: `getByRole("button", { name: "Save" })`. It also checks accessibility: if you can't find it by role, a screen reader user may not find it either.
2. **`ByLabelText`** for form fields.
3. **`ByText`** for non-interactive content.
4. **`ByTestId`** as a last resort, when nothing visible identifies the element.

## get, query and find

| Prefix | Not found | Several found | Use for |
|---|---|---|---|
| `getBy` | throws | throws | elements that should be there |
| `queryBy` | returns `null` | throws | asserting something is **absent** |
| `findBy` | rejects after waiting | rejects | elements that appear **later** (async) |
| `getAllBy` / `queryAllBy` / `findAllBy` | as above, but return arrays | | lists |

The exercise has you implement these rules.

## Events

`userEvent` simulates real interactions: typing character by character, focus changes, clicks with pointer events. Prefer it over the lower-level `fireEvent`.

```jsx
await user.type(screen.getByLabelText("Email"), "ana@example.com");
await user.keyboard("{Enter}");
```

## What not to test

- Implementation details: internal state, which hooks are used, CSS class names. If you refactor without changing behaviour, tests shouldn't break.
- React itself, or third-party libraries.

Test what a person would notice: what's on screen, what happens when they click, what's sent when they submit.
