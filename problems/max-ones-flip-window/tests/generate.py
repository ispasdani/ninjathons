"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], "k": 2},
    {"nums": [0, 0, 0, 1], "k": 4},
    {"nums": [1], "k": 0},
    {"nums": [0], "k": 1},
    {"nums": [1, 0, 1, 0, 1], "k": 1},
    {"nums": [0, 0, 0, 0], "k": 0},
    {"nums": [1, 1, 0, 1, 1], "k": 2},
    {"nums": [0, 1, 1, 0, 1, 1, 0], "k": 2},
    {"nums": [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], "k": 2},
    {"nums": [rng.randint(0, 1) for _ in range(rng.randint(10, 50))], "k": rng.randint(0, 5)},
]
print(json.dumps(tests))
