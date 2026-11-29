"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"intervals": [[1, 3], [5, 8], [9, 10]]},
    {"intervals": []},
    {"intervals": [[1, 5]]},
    {"intervals": [[1, 2], [2, 3]]},
    {"intervals": [[1, 4], [2, 5]]},
    {"intervals": [[0, 1], [10, 11]]},
    {"intervals": [[1, 10], [2, 3], [4, 5]]},
    {"intervals": [[5, 7], [1, 3], [8, 9]]},
    {"intervals": [[1, 3], [5, 8], [9, 10]]},
    {"intervals": [[1, 3], [5, 8], [9, 10]]},
]
iv = []
t = 0
for _ in range(rng.randint(2, 8)):
    s = t + rng.randint(0, 3)
    e = s + rng.randint(1, 3)
    iv.append([s, e])
    t = e
tests.append({"intervals": iv})
print(json.dumps(tests))
