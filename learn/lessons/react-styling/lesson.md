React doesn't prescribe how to style components, so you'll meet several approaches. They all end up as CSS in the browser; the differences are in how styles are written, scoped and shipped.

## Plain CSS and className

```jsx
import "./Button.css";

function Button({ variant = "primary", children }) {
  return <button className={`btn btn-${variant}`}>{children}</button>;
}
```

Simple and familiar. The catch: every class name is global, so `.title` in one file can clash with `.title` in another. Naming conventions like BEM (`card__title--large`) help.

## Conditional classes

Class names often depend on props and state. Template strings get messy fast, so most projects use a tiny helper, `clsx` or `classnames`:

```jsx
import clsx from "clsx";

<li className={clsx("todo", { "todo-done": todo.done, "todo-selected": isSelected }, size && `todo-${size}`)} />
```

Strings are included, objects contribute keys whose values are truthy, arrays are flattened, and falsy values are skipped. You'll write one in the exercise.

## CSS Modules

Vite supports them out of the box: name the file `Button.module.css`, and every class becomes unique to that file.

```jsx
import styles from "./Button.module.css";

<button className={styles.primary}>Save</button>
```

You write ordinary CSS, but `primary` can't clash with anything else. A solid default for component styles.

## Utility-first CSS

With **Tailwind**, you style in the markup with small classes:

```jsx
<button className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500">Save</button>
```

It pairs naturally with components: the component **is** the reusable unit, so repeating classes inside it isn't a problem.

## CSS-in-JS

Libraries like styled-components and Emotion write CSS in JavaScript, with props driving styles. They were very popular; newer server-rendering features in React make runtime CSS-in-JS harder, and many teams have moved to CSS Modules or Tailwind. You'll still see it in existing codebases.

## Inline styles

`style={{ width: progress + "%" }}` is fine for truly dynamic values. Not for everything: no hover states, no media queries, and harder to override.

## Component libraries

Libraries such as Radix UI, shadcn/ui, Material UI and Chakra give you accessible, pre-built components (dialogs, menus, tabs) with keyboard handling and ARIA done right. Using one for complex widgets is often smarter than building them yourself, especially for accessibility.

## Choosing

There's no wrong answer, but pick **one** approach per project and stick to it. Mixing three styling systems is how codebases become hard to maintain.
