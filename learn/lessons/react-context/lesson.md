Passing props through five components that don't use them, just to reach a deeply nested one, is called **prop drilling**. **Context** lets a component provide a value that any component below it can read directly.

## Create, provide, read

```jsx
import { createContext, useContext } from "react";

const ThemeContext = createContext("light");   // the default value

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext value={theme}>
      <Page />
    </ThemeContext>
  );
}

function Button() {
  const theme = useContext(ThemeContext);       // "dark"
  return <button className={`btn-${theme}`}>Save</button>;
}
```

(Before React 19, the provider was written `<ThemeContext.Provider value={…}>`; you'll still see that everywhere.)

## Which value do you get?

`useContext` looks **up** the tree from the component and uses the **nearest** provider of that context. If there's none, it gets the default passed to `createContext`. Providers of other contexts don't matter. This means you can override a value for part of the tree:

```jsx
<ThemeContext value="dark">
  <Page />
  <ThemeContext value="light">
    <Sidebar />   {/* everything in here sees "light" */}
  </ThemeContext>
</ThemeContext>
```

The exercise has you resolve exactly which value each component reads.

## Context with state

Context passes values; to let components change them, pass a setter or `dispatch` too:

```jsx
const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);
  return <CartContext value={{ cart, dispatch }}>{children}</CartContext>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
```

Wrapping `useContext` in a custom hook gives a clear error if someone forgets the provider.

## When not to use context

- **Don't use it just to avoid passing props one or two levels.** Explicit props are easier to follow.
- **Every component reading a context re-renders when its value changes.** For frequently changing data used in many places, that can be slow; split contexts (state and dispatch separately) or use a state library.
- **Composition often removes drilling**: pass components as `children` so middle layers don't need the data at all.

Good uses: theme, current user, language, a shopping cart, and anything that's genuinely global to a part of the app.
