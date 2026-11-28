`json` is a JSON array whose elements are whole numbers or further arrays, nested to any depth. Return the sum of every number multiplied by its **depth**: numbers directly inside the outer array have depth 1, numbers inside an array inside it have depth 2, and so on.

`[1, [2, [3]]]` is `1×1 + 2×2 + 3×3 = 14`.

## Constraints

- Up to 10^4 numbers in total, each between −1000 and 1000; nesting at most 200 deep.
