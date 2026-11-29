"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [-1, 2, -3, 4, 0]},
    {"nums": [1, 2, 3]},
    {"nums": [-5, -1]},
    {"nums": [0, 0]},
    {"nums": [-2, -1, 3, 4]},
    {"nums": [3, -1, -2, 0, 5]},
    {"nums": [-1]},
    {"nums": [0, -1, 0]},
    {"nums": [-1, 2, -3, 4, 0]},
    {"nums": [rng.randint(-10, 10) for _ in range(rng.randint(5, 30))]},
]
print(json.dumps(tests))
