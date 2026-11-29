"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"arr": [2, 1, 4, 7, 3, 2, 5]},
    {"arr": [2, 2, 2]},
    {"arr": [0, 1, 0]},
    {"arr": [1, 2, 3, 2, 1]},
    {"arr": [1, 2, 1]},
    {"arr": [1, 2, 3, 4, 5]},
    {"arr": [5, 4, 3, 2, 1]},
    {"arr": [1, 3, 2, 4, 3, 5, 4]},
    {"arr": [2, 1, 4, 7, 3, 2, 5]},
    {"arr": [rng.randint(0, 9) for _ in range(rng.randint(5, 30))]},
]
print(json.dumps(tests))
