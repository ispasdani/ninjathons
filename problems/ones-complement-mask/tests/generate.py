"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "n": 0,
        "width": 4
    },
    {
        "n": 5,
        "width": 3
    },
    {
        "n": 7,
        "width": 3
    },
    {
        "n": 255,
        "width": 8
    },
    {
        "n": 1,
        "width": 8
    },
    {
        "n": 3,
        "width": 4
    },
    {
        "n": 0,
        "width": 1
    },
    {
        "n": 126,
        "width": 5
    },
    {
        "n": 10,
        "width": 5
    },
    {
        "n": 6,
        "width": 4
    },
    {
        "n": 43,
        "width": 8
    }
]
print(json.dumps(tests))
