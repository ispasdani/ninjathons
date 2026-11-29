"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "n": 1,
        "k": 1
    },
    {
        "n": 3,
        "k": 2
    },
    {
        "n": 10,
        "k": 3
    },
    {
        "n": 5,
        "k": 2
    },
    {
        "n": 7,
        "k": 3
    },
    {
        "n": 4,
        "k": 2
    },
    {
        "n": 8,
        "k": 4
    },
    {
        "n": 6,
        "k": 2
    },
    {
        "n": 12,
        "k": 2
    },
    {
        "n": 9,
        "k": 3
    },
    {
        "n": 11,
        "k": 2
    }
]
print(json.dumps(tests))
