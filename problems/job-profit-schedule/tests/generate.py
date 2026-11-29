"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"startTime": [1, 2, 3], "endTime": [3, 4, 5], "profit": [50, 10, 40]},
    {"startTime": [1, 1, 1], "endTime": [2, 3, 4], "profit": [5, 6, 4]},
    {"startTime": [1], "endTime": [2], "profit": [5]},
    {"startTime": [1, 2], "endTime": [3, 4], "profit": [10, 20]},
    {"startTime": [0, 6, 8], "endTime": [6, 10, 12], "profit": [60, 30, 40]},
    {"startTime": [1, 3, 5], "endTime": [2, 4, 6], "profit": [5, 5, 5]},
    {"startTime": [0, 1, 3, 5], "endTime": [2, 3, 5, 7], "profit": [10, 20, 30, 40]},
    {"startTime": [2, 3, 4], "endTime": [4, 5, 6], "profit": [1, 2, 3]},
    {"startTime": [rng.randint(0, 10) for _ in range(12)], "endTime": [rng.randint(11, 20) for _ in range(12)], "profit": [rng.randint(1, 50) for _ in range(12)]},
    {"startTime": [0, 0, 1], "endTime": [1, 2, 3], "profit": [3, 4, 5]},
]
print(json.dumps(tests))
