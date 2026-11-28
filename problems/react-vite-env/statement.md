A Vite app reads settings from `.env` files and exposes them as `import.meta.env`. Work out what the app sees.

Each entry of `files` is `FILENAME:LINE`, one line of one file (lines without `=` are ignored). `KEY=VALUE`: trim spaces around both; if the value is wrapped in matching single or double quotes, remove them.

- Files are applied in this order, later ones overriding earlier: `.env`, `.env.local`, `.env.MODE`, `.env.MODE.local` (with the given `mode`). Other files are ignored. Within a file, a later line overrides an earlier one.
- Only keys starting with `VITE_` are exposed to the app (so secrets like `DB_PASSWORD` never reach the browser).

Return the exposed variables as `KEY=VALUE`, sorted by key, followed by `MODE=…`, `DEV=true|false` (true when mode is `development`) and `PROD=true|false` (true when mode is `production`).

## Constraints

- Up to 200 lines; keys are letters, digits and `_`.
