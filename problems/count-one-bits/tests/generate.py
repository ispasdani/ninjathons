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
        "n": 15
    },
    {
        "n": 100
    },
    {
        "n": 1000
    },
    {
        "n": 100000
    },
    {
        "n": 255
    },
    {
        "n": 16
    },
    {
        "n": 31
    },
    {
        "n": 1023
    }
]
print(json.dumps(tests))
