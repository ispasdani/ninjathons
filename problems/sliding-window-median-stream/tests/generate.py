"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"nums": [1, 3, -1, -3, 5, 3, 6, 7], "k": 3},
    {"nums": [1, 2, 3, 4], "k": 2},
    {"nums": [1], "k": 1},
    {"nums": [2, 2, 2, 2], "k": 4},
    {"nums": [1, 2, 3, 4, 5], "k": 3},
    {"nums": [5, 5, 5, 5, 5], "k": 2},
    {"nums": [1, 5, 2, 8, 3], "k": 3},
    {"nums": [-1, -2, -3, -4], "k": 2},
    {"nums": list(range(20)), "k": 5},
    {"nums": [rng.randint(-10, 10) for _ in range(40)], "k": 7},
]
print(json.dumps(tests))
