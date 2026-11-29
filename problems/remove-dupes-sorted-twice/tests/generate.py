"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [1, 1, 1, 2, 2, 3]},
    {"nums": [0, 0, 1, 1, 1, 1, 2, 3, 3]},
    {"nums": [1]},
    {"nums": [1, 2]},
    {"nums": [1, 1]},
    {"nums": [1, 1, 2, 2, 2]},
    {"nums": [5, 5, 5, 5, 5]},
    {"nums": [-1, -1, 0, 0, 0, 1, 1, 1, 1]},
    {"nums": [1, 1, 1, 2, 2, 3]},
    {"nums": [1, 1, 1, 2, 2, 3]},
]
vals = sorted(rng.choices(range(5), k=rng.randint(5, 25)))
tests.append({"nums": vals})
print(json.dumps(tests))
