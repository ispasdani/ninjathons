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
        "n": 3
    },
    {
        "n": 1024
    },
    {
        "n": 1023
    },
    {
        "n": -8
    },
    {
        "n": -1
    },
    {
        "n": 4
    },
    {
        "n": 16
    },
    {
        "n": 32
    }
]
print(json.dumps(tests))
