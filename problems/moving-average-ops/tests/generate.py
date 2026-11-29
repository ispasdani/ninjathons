"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"size": 3, "values": [1, 10, 3, 5]},
    {"size": 1, "values": [7, 8, 9]},
    {"size": 5, "values": [rng.randint(0, 50) for _ in range(12)]},
    {"size": 2, "values": [1, 2, 3, 4, 5]},
    {"size": 4, "values": [10, 20, 30, 40, 50]},
    {"size": 3, "values": [rng.randint(0, 20) for _ in range(10)]},
    {"size": 6, "values": list(range(1, 14))},
    {"size": 2, "values": [5, 5, 5, 5, 5]},
    {"size": 3, "values": [1, 2, 3, 4, 5]},
    {"size": 1, "values": [100]},
    {"size": 4, "values": [rng.randint(0, 10) for _ in range(8)]},
]
print(json.dumps(tests))