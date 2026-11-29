"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"nums": [1, 3, -1, -3, 5, 3, 6, 7], "k": 3},
    {"nums": [9, 8, 7], "k": 2},
    {"nums": [1], "k": 1},
    {"nums": [1, 2, 3, 4, 5], "k": 3},
    {"nums": [5, 4, 3, 2, 1], "k": 2},
    {"nums": [1, 1, 1, 1], "k": 4},
    {"nums": [-1, -2, -3, -4], "k": 2},
    {"nums": [10, 9, 8, 7, 6], "k": 1},
    {"nums": list(range(50)), "k": 7},
    {"nums": [rng.randint(-20, 20) for _ in range(100)], "k": rng.randint(3, 15)},
]
print(json.dumps(tests))
