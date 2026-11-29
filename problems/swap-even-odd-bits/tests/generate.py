"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "n": 0
    },
    {
        "n": 1
    },
    {
        "n": 2
    },
    {
        "n": -1431655766
    },
    {
        "n": 305419896
    },
    {
        "n": 5
    },
    {
        "n": 10
    },
    {
        "n": 255
    },
    {
        "n": 64854
    },
    {
        "n": 21845
    },
    {
        "n": 42
    }
]
print(json.dumps(tests))
