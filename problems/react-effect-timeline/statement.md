A component declares some effects, each with a dependency array. Work out what React runs as the component renders with different props.

Each entry of `effects` is `NAME DEPS`: `none` (no array: runs after every render), `[]` (runs once after mounting), or a comma-separated list of prop names.

Each entry of `renders` is either the props for a render, as `key=value` pairs separated by spaces (possibly none), or `unmount`.

For a render, output `render`, then:

- On the **first** render (or the first after an unmount): `run NAME` for every effect, in declaration order.
- On later renders, an effect is due if it has no array, or any listed prop's value differs from the previous render's (compared as strings; a missing prop is `undefined`). Output `cleanup NAME` for every due effect first, in declaration order, then `run NAME` for each.

For `unmount`: output `cleanup NAME` for every effect, in declaration order (nothing if the component isn't mounted).

## Constraints

- Up to 10 effects and 500 renders.
