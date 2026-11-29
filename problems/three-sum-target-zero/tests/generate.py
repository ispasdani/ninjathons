"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [-1, 0, 1, 2, -1, -4]},
    {"nums": [0, 0, 0]},
    {"nums": [1, 2, -3, 0]},
    {"nums": [-2, 0, 1, 1, 2]},
    {"nums": [3, -2, -1, 0, 2, -2]},
    {"nums": [0, 0, 0, 0]},
    {"nums": [-1, -1, 2]},
    {"nums": [1, -1, -1, 0]},
    {"nums": [-1, 0, 1, 2, -1, -4]},
    {"nums": [rng.randint(-20, 20) for _ in range(rng.randint(3, 12))]},
    {"nums": [0] * rng.randint(3, 15)},
]
print(json.dumps(tests))
