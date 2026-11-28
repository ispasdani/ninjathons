Node programs are made of modules, and they constantly read and write files. This lesson covers both.

## Two module systems

**ES modules** (what you used in the browser) are the standard:

```js
import express from "express";
import { readFile } from "node:fs/promises";
export function greet(name) { … }
```

**CommonJS** is Node's original system, still in many packages and older projects:

```js
const express = require("express");
const { readFile } = require("node:fs/promises");
module.exports = { greet };
```

A project uses ES modules if its `package.json` has `"type": "module"` (or files end in `.mjs`). Modern Node can even `require()` most ES modules. Prefer ES modules for new code, and recognise CommonJS when you see it.

The `node:` prefix (`node:fs`) marks built-in modules explicitly, so they can't be confused with an npm package of the same name.

## How require finds things

`require("x")` follows precise rules, and knowing them demystifies "Cannot find module" errors:

1. **Core modules** (`fs`, `path`, `http`…) win.
2. **Relative paths** (`./routes`, `../config`) are resolved from the current file's folder. Node tries the exact file, then adding `.js` and `.json`, then treats it as a folder: the `main` file named in its `package.json`, or its `index.js`.
3. **Bare names** (`express`) are looked up in `node_modules` in the current folder, then the parent folder's `node_modules`, and so on up to the root. That walk is why a package installed at the project root is available to every file inside it.

ES modules are stricter: relative imports need the full file name, extension included (`./routes/index.js`), and packages can restrict which files you may import through `exports` in their `package.json`. The exercise has you implement the CommonJS rules.

## Reading and writing files

```js
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const dataDir = path.join(import.meta.dirname, "data");
await mkdir(dataDir, { recursive: true });
await writeFile(path.join(dataDir, "notes.json"), JSON.stringify(notes, null, 2));
const saved = JSON.parse(await readFile(path.join(dataDir, "notes.json"), "utf8"));
const files = await readdir(dataDir);
```

- Always build paths with `path.join`, relative to `import.meta.dirname` (the current module's folder), not the folder you happened to run `node` from.
- Pass an encoding (`"utf8"`) to get a string instead of a `Buffer` of bytes.
- For big files, use **streams** (`fs.createReadStream`) so the whole file never sits in memory.

## Environment variables

Configuration that changes between machines (ports, database URLs, secrets) comes from the environment:

```js
const port = Number(process.env.PORT ?? 3000);
```

Node can load a `.env` file for you: `node --env-file=.env server.js`. Keep `.env` out of Git and commit a `.env.example` listing the variables without their secret values.
