"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [2, 3, 1, 1, 4]},
    {"nums": [3, 2, 1, 0, 4]},
    {"nums": [0]},
    {"nums": [1]},
    {"nums": [2, 0]},
    {"nums": [1, 0, 1, 0]},
    {"nums": [5, 0, 0, 0, 0]},
    {"nums": [1, 1, 1, 1, 1]},
    {"nums": [2, 3, 1, 1, 4]},
    {"nums": [rng.randint(0, 5) for _ in range(rng.randint(3, 20))]},
]
print(json.dumps(tests))
