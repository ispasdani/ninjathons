React Testing Library finds elements the way people do: by role, label and text. Model its query rules.

Each entry of `elements` describes an element (numbered from 0) as `ROLE|NAME|LABEL|TEXT|TESTID` (fields may be empty). Each query is `FUNCTION ARGUMENT`:

- `…ByRole ROLE` matches elements with that role; `…ByRole ROLE name=NAME` also requires that accessible name.
- `…ByLabelText X`, `…ByText X`, `…ByTestId X` match the label, text or test id exactly.

The prefix decides what happens with the matches:

| Prefix | 0 matches | 1 match | several |
|---|---|---|---|
| `getBy` | `error: not found` | its index | `error: multiple` |
| `queryBy` | `null` | its index | `error: multiple` |
| `getAllBy` | `error: not found` | indexes joined by `,` | indexes joined by `,` |
| `queryAllBy` | `[]` | indexes joined by `,` | indexes joined by `,` |
