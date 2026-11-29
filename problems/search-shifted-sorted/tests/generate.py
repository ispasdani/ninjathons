"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [4, 5, 6, 7, 0, 1, 2], "target": 0},
    {"nums": [1], "target": 0},
    {"nums": [1, 3], "target": 3},
    {"nums": [3, 1], "target": 1},
    {"nums": [5, 1, 3], "target": 5},
    {"nums": [5, 1, 3], "target": 2},
    {"nums": [1, 2, 3, 4, 5], "target": 4},
    {"nums": [2, 3, 4, 5, 1], "target": 1},
    {"nums": [4, 5, 6, 7, 0, 1, 2], "target": 0},
    {"nums": [4, 5, 6, 7, 0, 1, 2], "target": 0},
]
base = sorted(rng.sample(range(1, 200), rng.randint(5, 15)))
k = rng.randint(0, len(base) - 1)
rot = base[k:] + base[:k]
t = rot[rng.randint(0, len(rot) - 1)]
tests.append({"nums": rot, "target": t})
tests.append({"nums": rot, "target": 999})
print(json.dumps(tests))
