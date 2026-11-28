Model shapes with classes. A base `Shape` has a name and an `area()`, and four subclasses override `area()`:

| Spec | Class | Area |
|---|---|---|
| `circle R` | `Circle` | πR² |
| `rect W H` | `Rectangle` | W × H |
| `square S` | `Square` (a kind of rectangle) | S² |
| `triangle A B C` (three side lengths) | `Triangle` | Heron's formula: with s = (A + B + C) / 2, √(s(s−A)(s−B)(s−C)) |

Return one line per shape, `NAME: AREA` with the class name and the area to 2 decimal places (`toFixed(2)`), then a last line `Total: SUM`, the sum of the unrounded areas to 2 decimal places.

## Constraints

- Up to 1000 shapes; every number is a whole number from 1 to 1000, and triangles are valid.
