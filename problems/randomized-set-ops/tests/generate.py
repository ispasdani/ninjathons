"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"ops": [0, 0, 2, 1, 2], "vals": [3, 5, 3]},
    {"ops": [0, 2, 0, 2], "vals": [7, 4]},
    {"ops": [0, 0, 0, 2, 1, 2], "vals": [1, 9, 5, 9]},
    {"ops": [0, 1, 0, 2, 1, 2], "vals": [2, 2, 4, 2, 4]},
    {"ops": [0, 0, 1, 0, 2], "vals": [10, 3, 10, 1]},
    {"ops": [0, 0, 0, 2, 0, 2], "vals": [8, 8, 2, 8, 2]},
    {"ops": [0, 1, 0, 0, 2, 1, 2], "vals": [6, 6, 1, 11, 1, 11]},
    {"ops": [0, 0, 2, 0, 2, 1, 2], "vals": [5, 12, 12, 3, 5]},
    {"ops": [0, 0, 0, 0, 2], "vals": [rng.randint(1, 50) for _ in range(4)]},
    {"ops": [0, 0, 1, 0, 2, 0, 2], "vals": [4, 7, 4, 2, 9]},
]
print(json.dumps(tests))
