Modern React projects start from a build tool that handles JSX, modules and fast reloads for you. **Vite** is the most popular choice for single-page apps.

## Creating a project

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

Open the address it prints, usually `http://localhost:5173`. Edit a file and the page updates instantly, keeping your component state where possible (hot module replacement).

## What you get

```
my-app/
├── index.html        the page; it loads src/main.jsx
├── package.json
├── vite.config.js
├── public/           files served as-is (favicon, robots.txt)
└── src/
    ├── main.jsx      mounts <App /> into #root
    ├── App.jsx       your first component
    └── index.css
```

`main.jsx` is where React takes over the page:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

`StrictMode` runs extra development-only checks; one of them is rendering components twice, so if you see a `console.log` twice, that's why.

## Scripts

- `npm run dev`: the development server.
- `npm run build`: an optimised production build in `dist/`.
- `npm run preview`: serve that build locally, to check it before deploying.

## Environment variables

Settings that change between environments (an API's URL, a feature flag) go in `.env` files:

```bash
# .env
VITE_API_URL=https://api.example.com
```

```js
fetch(`${import.meta.env.VITE_API_URL}/products`);
```

Vite loads `.env`, then `.env.local`, then `.env.[mode]` and `.env.[mode].local`, each overriding the last; `mode` is `development` for the dev server and `production` for builds. Only variables starting with **`VITE_`** reach your code. That's a safety feature: everything in a front-end bundle is public, so real secrets must never be in it. `.env.local` files are for your machine only and belong in `.gitignore`.

## React DevTools

Install the **React Developer Tools** browser extension. It adds a Components tab showing your component tree with each component's props and state, which is the fastest way to see what React thinks is going on.

## Frameworks

For larger apps with routing, server rendering and data loading built in, React's own documentation recommends starting from a framework such as **Next.js** or **React Router**'s framework mode. Vite is perfect for learning and for client-side apps, and everything in this course applies to both.
