The minimal webpack config works, but in practice you'll want a few more pieces. This lesson walks through a typical setup and what each part is for.

## Generating the HTML

Instead of writing `dist/index.html` by hand, let a plugin generate it from a template and add the right `<script>` tags:

```js
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  plugins: [new HtmlWebpackPlugin({ template: "./src/template.html" })],
};
```

Now `dist/` is entirely generated: delete it any time (`output.clean: true` does that on each build) and never edit files inside it.

## Loaders for CSS and assets

```js
module: {
  rules: [
    { test: /\.css$/i, use: ["style-loader", "css-loader"] },
    { test: /\.(png|svg|jpg|webp)$/i, type: "asset/resource" },
    { test: /\.html$/i, use: ["html-loader"] },
  ],
},
```

Loaders in `use` run **right to left**: `css-loader` reads the file and resolves its `url()`s, then `style-loader` injects it into the page.

## A dev server

```js
devServer: { static: "./dist", open: true },
```

`npx webpack serve` builds into memory, serves the site and reloads the page when you save. Put it in `package.json` as `"dev": "webpack serve"`.

## Development vs production

| | development | production |
|---|---|---|
| speed of build | fast | slower |
| output | readable | minified |
| source maps | detailed | smaller or none |
| file names | `main.js` | `main.[contenthash].js` |

Many projects split the config into a shared part and two small ones, merged with `webpack-merge`.

**Source maps** (`devtool: "eval-source-map"`) let DevTools show your original files and line numbers instead of the bundle, which makes debugging bearable.

## How imports are resolved

When the bundler meets `import x from "something"`, it has to find a file:

- **Relative paths** (`./utils/format`, `../api`) are resolved from the importing file's folder. If there's no exact match, it tries adding extensions (`.js`, and any others you configure in `resolve.extensions`) and then looks for an `index.js` inside a folder of that name.
- **Bare names** (`date-fns`, `react`) are looked up in `node_modules`.
- **Aliases** map a prefix to a folder, so deep relative paths like `../../../components/Button` become `@/components/Button`:

```js
resolve: {
  alias: { "@": path.resolve(__dirname, "src") },
},
```

The same rules (with small differences) apply in Vite, TypeScript and Node, which is why it pays to understand them once. The exercise has you implement a simplified resolver.

## Deploying a static build

`npm run build` produces `dist/`. That folder is the whole site: upload it to any static host, or push it to a `gh-pages` branch for GitHub Pages (`git subtree push --prefix dist origin gh-pages` is a common one-liner).
