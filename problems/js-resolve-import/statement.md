Bundlers turn an import like `import x from "../utils/format"` into a real file. Given the importing file `from` (a path like `src/pages/home.js`), the import `spec` and the list of project `files`, return the file the import resolves to, or `"error"`.

1. **Relative** (`./…` or `../…`): resolve against `from`'s folder. `.` stays put, `..` goes up one folder. Going above the project root is an error.
2. **Alias** (`@/…`): `@/` means `src/`.
3. **Package** (anything else, like `lodash` or `date-fns`): the file `node_modules/NAME/index.js`.

For relative and alias imports, try these in order and return the first that's in `files`: the path itself, the path plus `.js`, the path plus `/index.js`.

## Constraints

- Up to 500 files; paths use `/` and contain no `//`.
