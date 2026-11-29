"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"length": 3, "ops": [0, 0, 1, 2, 0, 1, 2, 2], "index": [1, 2, 2, 0, 1, 2], "value": [5, 7, 0, 3, 0, 1]},
    {"length": 1, "ops": [0, 1, 2], "index": [0, 0], "value": [10, 0]},
    {"length": 2, "ops": [0, 1, 2], "index": [1, 1], "value": [5, 0]},
    {"length": 4, "ops": [0, 0, 1, 2], "index": [0, 3, 3, 0], "value": [1, 9, 0, 0]},
    {"length": 3, "ops": [0, 1, 0, 2], "index": [2, 0, 2], "value": [7, 3, 0]},
    {"length": 5, "ops": [0, 0, 1, 2, 2], "index": [0, 4, 4, 0], "value": [1, 9, 0, 0]},
    {"length": 2, "ops": [1, 0, 1, 2], "index": [0, 0], "value": [4, 0]},
    {"length": 6, "ops": [0, 0, 1, 2, 0, 2], "index": [1, 5, 5, 0, 3], "value": [2, 8, 0, 0, 0]},
    {"length": 3, "ops": [0, 0, 0, 1, 2], "index": [0, 1, 2, 2, 0], "value": [1, 2, 3, 0, 0]},
    {"length": 8, "ops": [0, 0, 1, 2, 1, 2], "index": [3, 0, 3, 0], "value": [11, 5, 0, 0]},
]
print(json.dumps(tests))
