"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"nums": [7, 2, 5, 10, 8], "m": 2},
    {"nums": [1, 2, 3, 4, 5], "m": 2},
    {"nums": [1, 4, 4], "m": 3},
    {"nums": [10], "m": 1},
    {"nums": [1, 1, 1, 1], "m": 2},
    {"nums": [2, 3, 1, 2, 4, 3], "m": 3},
    {"nums": [5, 5, 5, 5], "m": 2},
    {"nums": [1, 2, 3, 4, 5, 6], "m": 4},
    {"nums": [rng.randint(1, 20) for _ in range(15)], "m": 4},
    {"nums": [3, 3, 3, 3, 3, 3], "m": 2},
]
print(json.dumps(tests))
