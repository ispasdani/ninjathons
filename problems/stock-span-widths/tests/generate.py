"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"prices": [100, 80, 60, 70, 60, 75, 85]},
    {"prices": [10, 20]},
    {"prices": [5]},
    {"prices": [1, 2, 3, 4, 5]},
    {"prices": [5, 4, 3, 2, 1]},
    {"prices": [3, 3, 3, 3]},
    {"prices": [7, 1, 5, 3, 6, 4]},
    {"prices": [10, 7, 10, 7, 10]},
    {"prices": [100, 80, 60, 70, 60, 75, 85]},
    {"prices": [rng.randint(1, 100) for _ in range(rng.randint(5, 200))]},
]
print(json.dumps(tests))
