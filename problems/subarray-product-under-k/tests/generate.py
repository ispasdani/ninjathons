"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [10, 5, 2, 6], "k": 100},
    {"nums": [1, 2, 3], "k": 1},
    {"nums": [1, 1, 1], "k": 2},
    {"nums": [1, 2, 3, 4], "k": 10},
    {"nums": [5, 5, 5], "k": 26},
    {"nums": [1], "k": 2},
    {"nums": [2, 3, 5, 7], "k": 15},
    {"nums": [1, 10, 1, 10], "k": 50},
    {"nums": [10, 5, 2, 6], "k": 100},
    {"nums": [rng.randint(1, 10) for _ in range(rng.randint(5, 30))], "k": rng.randint(1, 500)},
]
print(json.dumps(tests))
