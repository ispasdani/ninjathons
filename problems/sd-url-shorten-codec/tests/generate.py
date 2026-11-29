"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {"n": 0},
    {"n": 1},
    {"n": 61},
    {"n": 62},
    {"n": 3843},
    {"n": 100},
    {"n": 999},
    {"n": 238327},
    {"n": 2147483647},
    {"n": 10},
    {"n": 35},
    {"n": rng.randint(0, 10**9)},
]
print(json.dumps(tests))
