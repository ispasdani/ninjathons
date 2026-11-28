Components often show different things depending on state: a spinner while loading, an error message, an empty state, or the content. JavaScript's normal tools handle all of it.

## if and early return

```jsx
function Inbox({ status, messages }) {
  if (status === "loading") return <Spinner />;
  if (status === "error") return <ErrorMessage />;
  if (messages.length === 0) return <EmptyState />;
  return <MessageList messages={messages} />;
}
```

Early returns are the clearest option when states are mutually exclusive.

## Ternaries inside JSX

```jsx
<button>{isFollowing ? "Unfollow" : "Follow"}</button>
```

Good for choosing between two small things. Nested ternaries get unreadable fast; switch to `if` or a separate component.

## && for "show or nothing"

```jsx
{hasUnread && <Badge />}
```

If the left side is truthy, React renders the right side; if it's `false`, `null` or `undefined`, it renders nothing.

### The zero trap

```jsx
{count && <Badge count={count} />} // renders "0" when count is 0!
```

`0 && …` evaluates to `0`, and React renders numbers. Make the condition a real boolean: `{count > 0 && <Badge count={count} />}`.

## Returning null

A component can return `null` to render nothing. Prefer deciding in the parent (`{isOpen && <Modal />}`) when you can, so the component's purpose stays clear.

## Every state deserves a design

For any data that loads, design all four states:

1. **Loading**: a skeleton or spinner. Keep the layout stable so content doesn't jump when it arrives.
2. **Error**: what went wrong in plain words, and a way to retry.
3. **Empty**: explain why it's empty and what to do next ("No messages match "invoice". Clear the search").
4. **Content**: the normal case, and maybe a "load more".

Apps that only design the happy path feel broken the first time a network request is slow.

## Hiding vs not rendering

`{isOpen && <Panel />}` removes the panel from the tree, which resets its state. Hiding it with CSS (`hidden={!isOpen}`) keeps it mounted with its state intact. Choose deliberately: a collapsed form that should remember its draft wants hiding; a dialog that should start fresh wants unmounting.
