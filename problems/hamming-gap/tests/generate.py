"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "x": 0,
        "y": 0
    },
    {
        "x": 1,
        "y": 1
    },
    {
        "x": 1,
        "y": 4
    },
    {
        "x": 2147483647,
        "y": 0
    },
    {
        "x": 1073741823,
        "y": 0
    },
    {
        "x": 5,
        "y": 10
    },
    {
        "x": 15,
        "y": 8
    },
    {
        "x": 64854,
        "y": 10658
    },
    {
        "x": 43690,
        "y": 21845
    },
    {
        "x": 7,
        "y": 3
    },
    {
        "x": 2347,
        "y": 2364
    }
]
print(json.dumps(tests))
