"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"piles": [3, 6, 7, 11], "h": 8},
    {"piles": [30, 11, 23, 4, 20], "h": 5},
    {"piles": [1], "h": 1},
    {"piles": [5, 5, 5], "h": 3},
    {"piles": [2, 2], "h": 2},
    {"piles": [10, 9, 8], "h": 6},
    {"piles": [100], "h": 10},
    {"piles": [4, 4, 4, 4], "h": 4},
    {"piles": [3, 6, 7, 11], "h": 8},
    {"piles": [rng.randint(1, 50) for _ in range(rng.randint(3, 12))], "h": rng.randint(3, 20)},
]
print(json.dumps(tests))
