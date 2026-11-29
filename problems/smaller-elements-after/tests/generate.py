"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"nums": [5, 2, 6, 1]},
    {"nums": [1, 2, 3, 4]},
    {"nums": [4, 3, 2, 1]},
    {"nums": [1, 1, 1]},
    {"nums": [2, 1]},
    {"nums": [3, 3, 2, 2, 1]},
    {"nums": [0, 1, 0, 2]},
    {"nums": list(range(20, 0, -1))},
    {"nums": [rng.randint(0, 50) for _ in range(30)]},
    {"nums": [5, 4, 3, 2, 1, 0]},
]
print(json.dumps(tests))
