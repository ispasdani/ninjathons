Plain CSS is all you need, and you should be comfortable with it first. But most teams use some tooling on top, and you'll meet it in job adverts and other people's code, so it's worth knowing what each kind does.

## CSS frameworks

A framework is a stylesheet someone else wrote, plus a way of using it.

- **Component frameworks** like **Bootstrap** give you ready-made pieces: `class="btn btn-primary"`, a grid, navbars, modals. You get a decent-looking site quickly, but it tends to look like every other Bootstrap site, and overriding its styles can become a fight.
- **Utility-first frameworks** like **Tailwind CSS** give you small single-purpose classes and you compose them in the HTML:

```html
<button class="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500">
  Save
</button>
```

You rarely write CSS files, nothing leaks between components, and the build removes unused classes. The cost is long class lists, and you still need to understand the CSS underneath to use it well: `px-4` is just `padding-left` and `padding-right`.

## Preprocessors

A preprocessor is a language that compiles **to** CSS. **Sass** (with the `.scss` syntax) is the best known. It added things CSS didn't have:

- variables (`$brand: #7c3aed;`),
- **nesting**,
- mixins (reusable chunks of declarations) and functions,
- splitting styles into partial files that compile into one.

## Nesting, now in CSS

Nesting lets you write rules inside rules, which keeps a component's styles together:

```css
.card {
  padding: 16px;

  .title {
    font-weight: 700;
  }

  &:hover {
    border-color: blue;
  }
}
```

Compiled (or understood by a modern browser), that means:

```css
.card { padding: 16px; }
.card .title { font-weight: 700; }
.card:hover { border-color: blue; }
```

`&` stands for the parent selector. Without `&`, a nested selector is a descendant of the parent. Nesting is now supported natively by all current browsers, and custom properties replaced Sass variables, so many projects need far less preprocessing than they used to.

**A word of caution:** deep nesting produces long, highly specific selectors (`.page .main .list .item a`). Keep nesting shallow, two or three levels at most.

## Choosing

There's no single right answer. Learn plain CSS well, then pick tools to fit the project: Tailwind or plain CSS with custom properties for new apps, Sass where an existing codebase already uses it. In the exercise, you'll write the flattening step a preprocessor performs.
