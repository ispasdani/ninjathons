JSX lets you write markup inside JavaScript. It looks like HTML, but it's compiled into function calls, so a few things are different.

## What JSX becomes

```jsx
<button className="primary" onClick={save}>Save</button>
```

compiles to roughly:

```js
jsx("button", { className: "primary", onClick: save, children: "Save" });
```

which returns a plain object describing the element. So JSX is just a nicer way to write JavaScript values, which explains its rules.

## Curly braces: JavaScript inside markup

```jsx
const name = "Ana";
const items = 3;

<p>Hello, {name}! You have {items * 2} points.</p>
<img src={user.avatarUrl} alt={user.name} />
```

Anything inside `{}` is a JavaScript **expression**: a variable, a calculation, a function call, a ternary. Statements (`if`, `for`) don't work inside JSX; you'll use expressions like `map` and `&&` instead.

## Differences from HTML

| HTML | JSX | Why |
|---|---|---|
| `class="card"` | `className="card"` | `class` is a reserved word in JavaScript |
| `for="email"` | `htmlFor="email"` | `for` is reserved too |
| `onclick="go()"` | `onClick={go}` | camelCase, and you pass a function, not a string |
| `tabindex`, `maxlength` | `tabIndex`, `maxLength` | DOM property names are camelCase |
| `style="margin-top: 8px"` | `style={{ marginTop: "8px" }}` | an object, with camelCase keys |
| `<br>`, `<img …>` | `<br />`, `<img … />` | every element must be closed |
| `<!-- comment -->` | `{/* comment */}` | a JavaScript comment inside braces |

`aria-*` and `data-*` attributes keep their dashes. Boolean attributes can be written alone (`<input disabled />`) or with a value (`disabled={isSaving}`).

Converting copied HTML to JSX is common enough that there are tools for it. The exercise has you write one, which is a good way to remember the differences.

## Style objects

```jsx
<div style={{ backgroundColor: colour, padding: 16 }} />
```

The outer braces mean "JavaScript"; the inner ones are the object. Numbers become pixels for most properties. For anything beyond a few dynamic values, prefer classes (see the styling lesson).

## Whitespace

JSX trims whitespace at the start and end of lines, so text on separate lines may lose the space between them. Add `{" "}` where you need one.

## Escaping is automatic

Text in `{}` is always escaped: if `name` contains `<script>`, it's shown as text, never run. That makes JSX safe from the XSS problems you guarded against by hand in the restaurant project. (The escape hatch, `dangerouslySetInnerHTML`, is named to make you think twice.)
