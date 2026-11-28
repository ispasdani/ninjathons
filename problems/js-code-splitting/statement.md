A bundler puts everything an app needs at startup into a **main** bundle, and moves code loaded later with dynamic `import()` into separate **chunks**.

Each entry in `modules` is `NAME: STATIC… | DYNAMIC…`: the modules it imports normally, then (after `|`) the ones it loads with `import()`. Either list can be empty.

- **main** holds every module reachable from `entry` through **static** imports only.
- Every module that is the target of a dynamic import, and isn't already in main, starts a **chunk** named after it. The chunk holds that module plus everything statically reachable from it, **except** modules already in main.
- Look for dynamic imports in main's modules and in the modules of every chunk made so far, until no new chunks appear. A module can be in several chunks.

Return `"main: …"` followed by one line per chunk, `"NAME: …"`, with the chunks sorted by name and the modules on each line sorted and separated by spaces.

## Constraints

- Up to 300 modules; every import names a listed module.
