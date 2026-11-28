A React app is a tree of components: each component renders other components, which render others. Given what each component renders, list the tree React builds.

Each entry of `components` is `NAME: CHILD CHILD …` (children in order; possibly none). A name used as a child but never defined renders nothing further.

Starting from `root`, return one line per rendered component, `<NAME>` indented by two spaces per level of depth, in the order React renders them (a component, then its children in order, each fully, before the next sibling). Then one last line: how many times each component appears, as `NAMExCOUNT` sorted by name and separated by spaces.

## Constraints

- Up to 50 definitions; the tree has no cycles and at most 2000 rendered components.
