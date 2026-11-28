Two components often need the same data: a search box and the results list, a filter panel and a product grid, two inputs that must agree. When sibling components need to share state, move it to their **closest common parent** and pass it down. This is called **lifting state up**.

## Before

```jsx
function Panel({ title }) {
  const [isOpen, setIsOpen] = useState(false);
  …
}
```

Each panel controls itself, so two panels can both be open. If only one should be open at a time, they can't coordinate.

## After

```jsx
function Accordion() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <>
      <Panel title="About" isOpen={openIndex === 0} onShow={() => setOpenIndex(0)} />
      <Panel title="Shipping" isOpen={openIndex === 1} onShow={() => setOpenIndex(1)} />
    </>
  );
}

function Panel({ title, isOpen, onShow }) { … }
```

The parent owns the state; the panels receive what they need as props and report events through callbacks. Panels are now **controlled** by their parent.

## Single source of truth

Every piece of state should live in exactly one place. A classic example: Celsius and Fahrenheit inputs that must always agree. Storing both temperatures means keeping two values in sync on every keystroke, and some edge case (an empty field, an invalid number, a rounding difference) will eventually let them disagree.

Instead, store **what was typed and in which scale**, and **derive** both inputs from that during render. Nothing can drift because there's only one value.

## Where should state live?

For each piece of state:

1. Find every component that reads it.
2. Find their closest common parent.
3. Put the state there (or higher, if it makes more sense).

## When lifting goes too far

If state has to travel through five layers of components that don't use it ("prop drilling"), consider:

- **composition**: pass components as `children` so the middle layers don't need to know about the data;
- **context**, for data that many components need (theme, current user), covered later in the course.

But lifting state is the normal, everyday tool. Reach for it first.
