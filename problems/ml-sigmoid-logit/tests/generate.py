"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "x": 0
    },
    {
        "x": -35
    },
    {
        "x": -3
    },
    {
        "x": -33
    },
    {
        "x": -23
    },
    {
        "x": -16
    },
    {
        "x": -7
    },
    {
        "x": -43
    },
    {
        "x": 18
    },
    {
        "x": -46
    },
    {
        "x": 32
    },
    {
        "x": 7
    }
]
print(json.dumps(tests))
