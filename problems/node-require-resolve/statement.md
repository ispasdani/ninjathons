When `from` (a file path like `app/src/server.js`) calls `require(request)`, Node finds the file like this:

1. **Core modules**: `fs`, `path`, `http`, `os`, `events`, `crypto`, `url`, `util` resolve to `node:NAME`. `node:NAME` resolves to itself if it's one of those, otherwise it's an error.
2. **Paths** (`./`, `../` or `/`): resolve against `from`'s folder (or from the root for `/`), normalising `.` and `..`, then try it **as a file** and then **as a folder**.
3. **Packages** (anything else): look in `node_modules` in `from`'s folder, then its parent's, and so on up to the root (`node_modules/NAME` at the top level), trying each candidate **as a file**, then **as a folder**.

- **As a file** `P`: the first of `P`, `P.js`, `P.json` that's in `files`.
- **As a folder** `P`: if `packages` has an entry `P=MAIN` (its `package.json`'s `main`), try `P/MAIN` as a file and then `P/MAIN/index` as a file; otherwise (or if that fails) try `P/index` as a file.

Return the resolved path (no leading `/`), or `error: cannot find REQUEST`.

## Constraints

- Up to 300 files; paths use `/`.
