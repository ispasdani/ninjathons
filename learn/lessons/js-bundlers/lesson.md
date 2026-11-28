Browsers can load ES modules directly, so why does nearly every project use a **bundler** like webpack or Vite? Because real projects need more than plain modules:

- **npm packages** are imported by name (`import { format } from "date-fns"`), which browsers can't resolve on their own.
- **Hundreds of small files** mean hundreds of requests; bundling combines them.
- **Non-JavaScript files**: CSS, images and fonts can be imported too, and the bundler includes them.
- **Production builds**: minifying code, removing unused exports ("tree shaking"), and naming files by a hash of their contents so browsers can cache them forever.

## What a bundler does

1. Starts at an **entry** file (say `src/index.js`).
2. Follows every `import` to build the **dependency graph**.
3. Transforms files with **loaders** or **plugins**: CSS becomes something JavaScript can inject, images become URLs, TypeScript becomes JavaScript.
4. Writes the result to an **output** folder (usually `dist/`): a few JavaScript files, plus CSS and assets.

## A minimal webpack setup

```bash
npm install --save-dev webpack webpack-cli
```

```js
// webpack.config.js
const path = require("node:path");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
};
```

`npx webpack` builds `dist/main.js`. Your `dist/index.html` loads that one file, and everything it imports comes with it.

## Importing CSS and images

With the right loaders, other file types are imported like modules:

```js
import "./styles.css";              // injected into the page
import logoUrl from "./logo.png";   // a URL to the bundled image
```

This keeps a component's styles and assets next to its code, and the bundler only ships what's actually imported.

## Code splitting

A single bundle means the browser downloads the whole app before anything runs, including the settings page nobody opens. **Dynamic imports** fix this: everything reachable through normal imports goes in the **main** bundle, and each `import()` target becomes its own **chunk**, downloaded only when that code runs.

```js
const { renderAdmin } = await import("./admin.js"); // admin.js and its imports → a separate chunk
```

A module needed both at startup and by a lazy chunk stays in main, so it's never downloaded twice. In the exercise you'll work out which modules end up in which chunk.

## webpack, Vite and friends

webpack is the long-standing standard, highly configurable and everywhere in existing projects. **Vite** is the popular modern choice: during development it serves native ES modules (so the dev server starts instantly) and bundles only for production. The concepts (entry, graph, loaders, output, chunks) are the same in all of them.
