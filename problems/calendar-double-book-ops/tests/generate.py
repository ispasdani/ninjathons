"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"starts": [10, 20, 30], "ends": [20, 30, 40]},
    {"starts": [10, 20, 15], "ends": [20, 30, 25]},
    {"starts": [5, 15], "ends": [10, 20]},
    {"starts": [1, 5, 9], "ends": [3, 7, 11]},
    {"starts": [0, 10, 20], "ends": [10, 20, 30]},
    {"starts": [2, 3, 5], "ends": [4, 5, 8]},
    {"starts": [100, 110, 105], "ends": [120, 130, 115]},
    {"starts": [1, 2, 3, 4], "ends": [10, 11, 12, 13]},
    {"starts": [rng.randint(0, 50) for _ in range(8)], "ends": [rng.randint(51, 100) for _ in range(8)]},
    {"starts": [7, 7, 14], "ends": [14, 21, 21]},
]
print(json.dumps(tests))
