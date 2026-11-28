When the browser loads an ES module, it first loads everything it imports, and runs each module's code only after the modules **it** imports have run. Each module runs at most once.

Each entry in `modules` is `NAME: DEP1 DEP2 …`, the module and its imports in the order its `import` lines appear (possibly none). Starting from `entry`, return the order in which the modules' code runs:

- To run a module, first run each of its imports in order (skipping any that has already run or started), then run the module itself.
- Imports can form a **cycle**. A module that has started but not finished is skipped when it's met again, as browsers do.

Modules not reachable from `entry` never run.

## Constraints

- Up to 2000 modules, each importing at most 10 others; every import names a listed module.
