"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "n": 0,
        "width": 5
    },
    {
        "n": 1,
        "width": 1
    },
    {
        "n": 6,
        "width": 3
    },
    {
        "n": 255,
        "width": 8
    },
    {
        "n": 305419896,
        "width": 16
    },
    {
        "n": 5,
        "width": 4
    },
    {
        "n": 10,
        "width": 8
    },
    {
        "n": 4053,
        "width": 5
    },
    {
        "n": 37563,
        "width": 16
    },
    {
        "n": 7,
        "width": 3
    },
    {
        "n": 12,
        "width": 5
    }
]
print(json.dumps(tests))
