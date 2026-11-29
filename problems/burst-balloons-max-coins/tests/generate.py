"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"nums": [3, 1, 5, 8]},
    {"nums": [1, 5]},
    {"nums": [9]},
    {"nums": [3, 3]},
    {"nums": [1, 2, 3, 4]},
    {"nums": [8, 2, 6, 1, 9]},
    {"nums": [2, 3, 4, 5]},
    {"nums": [5, 1, 8, 2]},
    {"nums": [rng.randint(1, 9) for _ in range(rng.randint(3, 8))]},
    {"nums": [1, 1, 1, 1, 1]},
]
print(json.dumps(tests))
