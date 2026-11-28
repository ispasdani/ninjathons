Before TypeScript was common, React components declared their props' types and React warned in development when they were wrong. Write that checker.

`schemaJson` maps prop names to types: `string`, `number`, `boolean`, `object`, `array`, `oneOf:A|B|C` (the value, as text, is one of those) or `arrayOf:TYPE` (an array whose elements are all of that basic type). A trailing `!` means required.

For each schema entry, in schema order:

- If the prop is missing or `null`: when required, add the warning `` Warning: The prop `NAME` is marked as required in `COMPONENT`, but its value is `undefined`. `` (or with `null` in place of `undefined`); otherwise skip it.
- Otherwise, if it doesn't match: `` Warning: Invalid prop `NAME` of type `ACTUAL` supplied to `COMPONENT`, expected EXPECTED. `` where `ACTUAL` is `string`, `number`, `boolean`, `object` or `array`, and `EXPECTED` is the type, or `one of [A, B, C]`, or `an array of TYPE`.

Then, for each prop not in the schema (other than `children` and `key`), in props order: `` Warning: Unknown prop `NAME` on `COMPONENT`. ``
