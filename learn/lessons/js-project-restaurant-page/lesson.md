In this project you'll build a restaurant's website where the HTML file is almost empty: a header with tab buttons and an empty `<div id="content">`. JavaScript builds everything else, and switching tabs replaces the content without loading a new page.

It's the first project where you set up the tooling yourself, so most of the learning is in the setup.

## Setup

1. `npm init -y`, then install webpack, webpack-cli, webpack-dev-server, html-webpack-plugin, style-loader and css-loader as dev dependencies.
2. Write `webpack.config.js` with an entry (`src/index.js`), the HTML plugin with your template, and the CSS rule.
3. Add `"dev"` and `"build"` scripts.
4. Add `node_modules` and `dist` to `.gitignore`.

## Structure

One module per tab, each exporting a function that **returns** (or appends) the DOM for that tab:

```js
// home.js
export function renderHome() {
  const section = document.createElement("section");
  const h1 = document.createElement("h1");
  h1.textContent = "Ember & Oat";
  section.append(h1);
  return section;
}
```

`index.js` wires the tabs: on click, empty `#content` (`content.replaceChildren()`) and append the chosen tab's DOM.

## The checked part: menu data to HTML

The menu tab turns data into markup, and that part is checked. You'll write a function that builds the menu's HTML from a list of items, grouped by section, with prices formatted and text **escaped**.

Escaping matters. If a menu item's name ever comes from a user or a database and contains `<script>`, inserting it with `innerHTML` unescaped runs that script on your page: a **cross-site scripting** (XSS) hole. Two safe habits:

- build elements with `createElement` and set `textContent` (always safe), or
- if you build HTML strings, escape `&`, `<` and `>` in every piece of text first.

## Stretch goals

- Mark the active tab with `aria-current="page"` and style it.
- Import a photo for the home tab through webpack.
- Deploy `dist/` to GitHub Pages.
