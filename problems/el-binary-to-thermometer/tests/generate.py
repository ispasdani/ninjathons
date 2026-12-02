"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "n": 5,
        "width": 5
    },
    {
        "n": -3,
        "width": 4
    },
    {
        "n": 2,
        "width": 8
    },
    {
        "n": 0,
        "width": 0
    },
    {
        "n": 0,
        "width": 10
    },
    {
        "n": 100,
        "width": 7
    },
    {
        "n": 1,
        "width": 1
    },
    {
        "n": 4,
        "width": 4
    },
    {
        "n": 3,
        "width": 10
    },
    {
        "n": -5,
        "width": 3
    },
    {
        "n": 50,
        "width": 12
    },
    {
        "n": 6,
        "width": 20
    }
]
print(json.dumps(tests))
