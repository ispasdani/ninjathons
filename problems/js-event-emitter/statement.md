Build a small **publish/subscribe** module: an object whose subscriber lists are private, with these methods. Then run `ops` against one emitter.

| Command | Effect | Output |
|---|---|---|
| `on EVENT ID` | subscribes handler `ID` to `EVENT` | none |
| `once EVENT ID` | subscribes `ID` for the **next** emit of `EVENT` only | none |
| `off EVENT ID` | removes the **first** subscription of `ID` to `EVENT` made with `on`; does nothing if there's none | none |
| `emit EVENT` | calls every subscriber in the order they subscribed | their IDs joined with `,`, or `-` if none |

The same `ID` may subscribe more than once, and is then called once per subscription.

## Constraints

- Up to 5000 operations.
