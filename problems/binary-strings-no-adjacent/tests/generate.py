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
        "n": 4
    },
    {
        "n": 5
    },
    {
        "n": 6
    },
    {
        "n": 7
    },
    {
        "n": 8
    },
    {
        "n": 9
    },
    {
        "n": 10
    }
]
print(json.dumps(tests))
