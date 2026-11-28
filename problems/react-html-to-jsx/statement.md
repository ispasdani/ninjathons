Pasting HTML into a React component almost works, but JSX has a few differences. Convert an HTML snippet to JSX by rewriting only the tags and comments; everything else (text, spacing, closing tags) stays exactly as it is.

**Opening tags** look like `<TAG ATTR ATTR …>` or `<TAG … />`, where each attribute is `name` or `name="value"` (lowercase names, double quotes). Rewrite each as `<TAG`, then each attribute preceded by one space, then `>` or, for self-closing tags and the void elements `br`, `hr`, `img`, `input`, `meta`, `link`, ` />`. Attributes keep their order:

- `class` → `className`, `for` → `htmlFor`, `tabindex` → `tabIndex`, `readonly` → `readOnly`, `maxlength` → `maxLength`, `colspan` → `colSpan`, `rowspan` → `rowSpan`, `autocomplete` → `autoComplete`, `autofocus` → `autoFocus`.
- Event handlers `onX…`: capitalise the letter after `on` (`onclick` → `onClick`).
- `data-*` and `aria-*` stay as they are; other names are unchanged.
- `style="a: b; c-d: e"` becomes `style={{ a: "b", cD: "e" }}`: each declaration with its property name in camelCase and its value trimmed and JSON-quoted, joined by `, `.
- An attribute with no value is written as just its (renamed) name.

**Comments** `<!--text-->` become `{/*text*/}`.

## Constraints

- Up to 5000 characters; no `>` inside attribute values; style values contain no `;` or `"`.
