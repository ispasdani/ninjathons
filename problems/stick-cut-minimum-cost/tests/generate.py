"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"n": 7, "cuts": [1, 3, 4, 5]},
    {"n": 10, "cuts": [2, 4, 7]},
    {"n": 6, "cuts": [1, 2, 3, 4, 5]},
    {"n": 9, "cuts": [3]},
    {"n": 8, "cuts": [2, 3, 5]},
    {"n": 5, "cuts": [1, 4]},
    {"n": 100, "cuts": [25, 50, 75]},
    {"n": 20, "cuts": [5, 10, 15]},
    {"n": 30, "cuts": sorted(rng.sample(range(1, 30), 6))},
    {"n": 15, "cuts": [3, 7, 11]},
]
print(json.dumps(tests))
