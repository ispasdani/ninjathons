"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [2, 1, 2, 4, 3]},
    {"nums": [5, 4, 3, 2, 1]},
    {"nums": [1, 2, 3]},
    {"nums": [3, 3, 3]},
    {"nums": [1, 3, 2, 4]},
    {"nums": [6, 2, 5, 1, 7]},
    {"nums": [0]},
    {"nums": [-1, -2, 0]},
    {"nums": [2, 1, 2, 4, 3]},
    {"nums": [rng.randint(-50, 50) for _ in range(rng.randint(10, 500))]},
]
print(json.dumps(tests))
