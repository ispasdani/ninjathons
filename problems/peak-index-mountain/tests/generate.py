"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"arr": [0, 1, 0]},
    {"arr": [0, 2, 1, 0]},
    {"arr": [0, 5, 3, 2, 1]},
    {"arr": [1, 3, 5, 4, 2, 0]},
    {"arr": [0, 10, 5, 2]},
    {"arr": [0, 1, 2, 3, 2, 1, 0]},
    {"arr": [0, 3, 2]},
    {"arr": [0, 2, 3, 4, 5, 3, 1]},
    {"arr": [0, 1, 0]},
    {"arr": [0, 1, 0]},
]
peak = rng.randint(1, 8)
arr = list(range(peak + 1)) + list(range(peak - 1, -1, -1))
tests.append({"arr": arr})
print(json.dumps(tests))
