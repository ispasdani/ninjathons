Real components load data, show spinners and display toasts that disappear. Tests have to wait for these changes without being slow or flaky.

## findBy: wait for an element

```jsx
test("shows products after loading", async () => {
  render(<ProductList />);

  expect(screen.getByText("Loading…")).toBeInTheDocument();
  expect(await screen.findByRole("listitem", { name: /mug/i })).toBeInTheDocument();
  expect(screen.queryByText("Loading…")).not.toBeInTheDocument();
});
```

`findBy…` **polls**: it checks immediately, then keeps checking at an interval (50ms by default) until the element appears or a timeout passes (1000ms by default), and then fails. The exercise models exactly when such a query succeeds or gives up.

## waitFor: wait for anything

```jsx
await waitFor(() => expect(onSave).toHaveBeenCalledWith({ title: "Draft" }));
```

`waitFor` retries the callback until it stops throwing. Put **one** assertion inside it, and keep side effects (clicks, typing) outside, since they'd be repeated on every retry.

## waitForElementToBeRemoved

```jsx
await waitForElementToBeRemoved(() => screen.queryByText("Loading…"));
```

## Test every state

For a component that loads data, write tests for:

1. the loading state,
2. success: the data appears,
3. failure: an error message and a retry button (make the mocked request fail),
4. the empty state.

## Fake timers for time-based UI

A toast that disappears after 5 seconds would make a test wait 5 seconds, and a debounced search would need careful timing. Fake timers make it instant and deterministic:

```jsx
vi.useFakeTimers();
const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
render(<Toast message="Saved" />);
await act(() => vi.advanceTimersByTime(5000));
expect(screen.queryByText("Saved")).not.toBeInTheDocument();
vi.useRealTimers();
```

## Avoiding flaky tests

A flaky test passes sometimes and fails sometimes, and soon nobody trusts the test suite. Common causes:

- Asserting before the UI has updated: use `findBy` or `waitFor` rather than assuming timing.
- Real network requests: mock them.
- Real timers and `setTimeout`-based sleeps in tests: use fake timers.
- Tests depending on each other's state: reset mocks and storage between tests.

"An update was not wrapped in act(...)" warnings usually mean something changed after the test stopped waiting. Wait for the final state you expect.
