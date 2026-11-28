Some mistakes are easy to make and easy to spot automatically: a variable you never use, `==` where you meant `===`, a typo in a name. **Linters** find them as you type. **Formatters** end arguments about style by formatting the code for you. Every professional project uses both.

## ESLint

ESLint reads your code and reports problems according to **rules**.

```bash
npm init @eslint/config@latest
npx eslint src
```

The config file (`eslint.config.js`) picks the rules, usually starting from a recommended set:

```js
import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    languageOptions: { globals: globals.browser },
    rules: {
      eqeqeq: "error",
      "no-var": "error",
      "prefer-const": "warn",
    },
  },
];
```

Rules worth knowing:

- `no-unused-vars`: catches leftovers and typos.
- `no-undef`: a name that was never declared.
- `eqeqeq`: `==` converts types before comparing (`"0" == 0` is `true`), so require `===`.
- `no-var`, `prefer-const`: modern declarations.

Many rules can fix themselves: `npx eslint src --fix`.

## Prettier

Prettier doesn't look for bugs: it **reprints** your code in one consistent style (indentation, quotes, line breaks, semicolons). You stop discussing style in code reviews because there's nothing to discuss.

```bash
npm install --save-dev --exact prettier
npx prettier . --write
```

Let Prettier own formatting and ESLint own correctness. `eslint-config-prettier` turns off ESLint's style rules so the two never fight.

## In your editor

Install the ESLint and Prettier extensions and turn on **format on save**. Problems appear as squiggles while you type, and the code formats itself every time you save. Add `npm run lint` to your scripts so CI (and anyone without the editor setup) can run the same checks.

## How a linter works

A real linter parses your code into an **abstract syntax tree** (AST): a tree of objects describing every statement and expression. Each rule walks the tree looking for patterns, such as "a `BinaryExpression` whose operator is `==`". Working on the tree rather than the text is what lets ESLint tell a `==` in code from one inside a string.

In the exercise you'll write a few rules the simple way, on lines of text, which is how the earliest linters worked. You'll see quickly why the AST approach won: every rule needs special cases.

## Don't fight the tools

If a rule keeps getting in your way, either it's catching something real, or it doesn't suit your project and you should turn it off in the config. Sprinkling `// eslint-disable-next-line` everywhere is the worst of both.
