Passing the wrong thing to a component (a string where a number is expected, forgetting a required prop) is one of the most common React bugs. **Type checking** catches it before users do.

## PropTypes: checks at runtime

Older React code declares prop types like this:

```jsx
import PropTypes from "prop-types";

Avatar.propTypes = {
  src: PropTypes.string.isRequired,
  size: PropTypes.number,
  shape: PropTypes.oneOf(["circle", "square"]),
};
```

In development, React logs a warning when the props don't match: "Invalid prop `size` of type `string` supplied to `Avatar`, expected `number`". The exercise has you write a small version of this checker.

PropTypes only catch mistakes **when the code runs**, only in development, and only for the paths you happen to test. React 19 removed built-in support for them, and new projects use TypeScript instead.

## TypeScript: checks before running

TypeScript adds types to JavaScript and checks them as you type, in your editor:

```tsx
type AvatarProps = {
  src: string;
  alt: string;
  size?: number;                 // optional
  shape?: "circle" | "square";   // one of these strings
  onClick?: () => void;
};

function Avatar({ src, alt, size = 32, shape = "circle", onClick }: AvatarProps) {
  return <img src={src} alt={alt} width={size} className={shape} onClick={onClick} />;
}

<Avatar src="/a.png" size="48" />;
// Error: Property 'alt' is missing; Type 'string' is not assignable to type 'number'.
```

Mistakes are caught everywhere the component is used, instantly, without running anything. You also get autocompletion for props, and renaming a prop updates every usage.

## Starting with TypeScript

```bash
npm create vite@latest my-app -- --template react-ts
```

Files end in `.tsx`. A few patterns you'll use daily:

```tsx
const [count, setCount] = useState(0);              // inferred as number
const [user, setUser] = useState<User | null>(null); // explicit when it starts empty

function handleChange(event: React.ChangeEvent<HTMLInputElement>) { … }

type CardProps = { title: string; children: React.ReactNode };
```

## Don't fight it

Start with simple types for props and state. Avoid `any` (it switches checking off). When a type error is confusing, read it from the bottom up: the last line usually says what's actually wrong.

TypeScript is now the default in most React jobs. Everything in this course works the same in `.tsx` files, with types added.
