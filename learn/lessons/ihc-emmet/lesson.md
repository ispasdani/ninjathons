Typing every angle bracket by hand gets old quickly. **Emmet** is a shorthand built into most editors (VS Code ships with it): you type a short abbreviation, press <kbd>Tab</kbd>, and it expands into full HTML. It never changes what you can build, only how fast you type it.

## The core operators

| You type | You get |
|---|---|
| `p` | `<p></p>` |
| `.card` | `<div class="card"></div>` (a `div` when no element is named) |
| `section#about` | `<section id="about"></section>` |
| `ul>li` | a `li` **inside** a `ul` (`>` means child) |
| `h2+p` | an `h2` **followed by** a `p` (`+` means sibling) |
| `li*3` | three `li`s (`*` multiplies) |
| `a[href=/shop]` | `<a href="/shop"></a>` (square brackets set attributes) |
| `p{Hello}` | `<p>Hello</p>` (braces set text) |
| `li.item$*3` | `item1`, `item2`, `item3` (`$` is the counter) |

Combine them and one line describes a whole structure:

```text
nav>ul.menu>li*3>a[href=#]{Link $}
```

```html
<nav>
  <ul class="menu">
    <li><a href="#">Link 1</a></li>
    <li><a href="#">Link 2</a></li>
    <li><a href="#">Link 3</a></li>
  </ul>
</nav>
```

## Climbing back up and grouping

After `>` you're inside an element. `^` climbs one level back out:

```text
header>h1{Logo}^main>p
```

puts `main` next to `header`, not inside it. When the climbing gets confusing, use brackets to group instead: `(header>h1)+(main>p)` reads more clearly.

## Two expansions you'll use every day

- `!` in an empty `.html` file expands to a complete page skeleton: doctype, `<html lang="en">`, `<head>` with the charset and viewport tags, and `<body>`.
- **Wrap with abbreviation** (in VS Code: select some lines, then run *Emmet: Wrap with Abbreviation* from the command palette) wraps existing content, for example turning three lines of text into `ul>li*` with one item per line.

## When not to bother

Emmet is a typing aid. If an abbreviation takes longer to work out than the HTML takes to write, write the HTML. What matters is that the result is correct, readable markup; the exercise checks the page, not how you typed it.
