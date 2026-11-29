"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


tests = [
    {"heights": [2, 1, 5, 6, 2, 3]},
    {"heights": [2, 4]},
    {"heights": [1]},
    {"heights": [1, 1, 1, 1]},
    {"heights": [5, 4, 3, 2, 1]},
    {"heights": [1, 2, 3, 4, 5]},
    {"heights": [2, 2, 2, 2]},
    {"heights": [6, 2, 5, 3, 3, 1, 5, 7]},
    {"heights": list(range(1, 30))},
    {"heights": [rng.randint(1, 10) for _ in range(50)]},
]
print(json.dumps(tests))
