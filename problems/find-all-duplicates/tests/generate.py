"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"nums": [4, 3, 2, 7, 8, 2, 3, 1]},
    {"nums": [1, 1, 2]},
    {"nums": [2, 2]},
    {"nums": [1, 2, 3, 4, 5]},
    {"nums": [3, 1, 2, 3, 2, 1]},
    {"nums": [1, 2, 2, 3, 3, 4]},
    {"nums": [2, 1, 2]},
    {"nums": [4, 3, 2, 7, 8, 2, 3, 1]},
    {"nums": [4, 3, 2, 7, 8, 2, 3, 1]},
    {"nums": [4, 3, 2, 7, 8, 2, 3, 1]},
]
n = rng.randint(5, 20)
arr = list(range(1, n + 1))
d1, d2 = rng.sample(arr, 2)
arr += [d1, d2]
rng.shuffle(arr)
tests.append({"nums": arr})
print(json.dumps(tests))
