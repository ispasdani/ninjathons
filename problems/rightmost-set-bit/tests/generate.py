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
        "n": 12
    },
    {
        "n": 1048576
    },
    {
        "n": 8
    },
    {
        "n": 16
    },
    {
        "n": 24
    },
    {
        "n": 64855
    },
    {
        "n": 32768
    },
    {
        "n": 6
    }
]
print(json.dumps(tests))
