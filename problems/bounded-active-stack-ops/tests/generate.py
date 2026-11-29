"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"k": 2, "ops": [0, 0, 0, 1, 1], "vals": [1, 2, 3]},
    {"k": 3, "ops": [0, 0, 0, 1, 0, 1], "vals": [5, 6, 7, 4, 8]},
    {"k": 1, "ops": [0, 0, 1], "vals": [9, 8]},
    {"k": 5, "ops": [0, 0, 0, 0, 0, 1, 1, 1, 1, 1], "vals": [1, 2, 3, 4, 5]},
    {"k": 2, "ops": [0, 1, 0, 0, 1, 1], "vals": [7, 8, 9]},
    {"k": 4, "ops": [0, 0, 0, 0, 0, 1, 1, 1, 1], "vals": [2, 2, 3, 3, 4]},
    {"k": 3, "ops": [0, 0, 1, 0, 0, 1, 1], "vals": [10, 11, 12, 13, 14, 15]},
    {"k": 6, "ops": [0, 0, 0, 1, 0, 0, 1, 1], "vals": [1, 2, 3, 4, 5, 6]},
    {"k": 2, "ops": [0, 0, 0, 1, 1], "vals": [rng.randint(1, 20) for _ in range(3)]},
    {"k": 3, "ops": [0, 0, 0, 0, 1, 1, 1], "vals": [6, 7, 8, 9, 1, 2, 3]},
]
print(json.dumps(tests))
