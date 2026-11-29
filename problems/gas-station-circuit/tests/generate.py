"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"gas": [1, 2, 3, 4, 5], "cost": [3, 4, 5, 1, 2]},
    {"gas": [2, 3, 4], "cost": [3, 4, 5]},
    {"gas": [5, 1, 2, 3, 4], "cost": [4, 4, 1, 5, 1]},
    {"gas": [3, 3, 4], "cost": [3, 4, 4]},
    {"gas": [1], "cost": [1]},
    {"gas": [2], "cost": [1]},
    {"gas": [1, 2], "cost": [2, 1]},
    {"gas": [4, 5, 2, 6, 5, 3], "cost": [3, 2, 7, 3, 2, 9]},
    {"gas": [rng.randint(1, 10) for _ in range(20)], "cost": [rng.randint(1, 10) for _ in range(20)]},
    {"gas": [0, 0, 0], "cost": [1, 1, 1]},
]
print(json.dumps(tests))
