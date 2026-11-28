Most interfaces are lists: messages, products, search results. In React you render a list by turning an array of data into an array of elements, with `map`:

```jsx
function ProductList({ products }) {
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name}, {formatPrice(product.price)}
        </li>
      ))}
    </ul>
  );
}
```

React renders an array of elements in order. (The `key` is explained in the next lesson; always include one.)

## Filtering and sorting

Do the data work with ordinary array methods, then map:

```jsx
const visible = products
  .filter((p) => !inStockOnly || p.stock > 0)
  .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

const sorted = [...visible].sort((a, b) => a.price - b.price);
```

`sort` changes an array **in place**. Sorting props or state directly mutates data React is relying on, which causes confusing bugs. Copy first (`[...arr]`), or use `toSorted()`.

## Derived data isn't state

The filtered list above depends entirely on `products`, `query` and `inStockOnly`. Don't store it in state too; just compute it during render. Storing it means keeping two things in sync, and sooner or later they won't be. The rule of thumb:

> If you can compute it from props or other state, don't put it in state.

If the computation is expensive and the data is large, `useMemo` (later in the course) can cache it. For most lists, plain computation is instant.

## Empty states

Always handle an empty list:

```jsx
{sorted.length === 0 ? <p>No products match.</p> : <ul>{sorted.map(…)}</ul>}
```

## Extract list items

When each item grows complicated, give it its own component:

```jsx
{sorted.map((product) => <ProductRow key={product.id} product={product} />)}
```

The key goes on the outermost element returned by `map`, here the `ProductRow`, not on something inside it.
