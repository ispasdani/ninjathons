"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [-1, 2, 1, -4], "target": 1},
    {"nums": [0, 0, 0], "target": 1},
    {"nums": [1, 1, 1], "target": 3},
    {"nums": [1, 2, 3], "target": 6},
    {"nums": [4, 0, 5, -5, 3, 3, 0], "target": 0},
    {"nums": [-1, 0, 1, 2], "target": 3},
    {"nums": [10, 20, 30], "target": 25},
    {"nums": [1, 1, 1, 0], "target": 100},
    {"nums": [-1, 2, 1, -4], "target": 1},
    {"nums": [rng.randint(-20, 20) for _ in range(rng.randint(3, 15))], "target": rng.randint(-30, 30)},
]
print(json.dumps(tests))
