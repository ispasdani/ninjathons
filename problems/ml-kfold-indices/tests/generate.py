"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "n": 24,
        "k": 4,
        "fold": 3
    },
    {
        "n": 5,
        "k": 2,
        "fold": 0
    },
    {
        "n": 27,
        "k": 7,
        "fold": 3
    },
    {
        "n": 7,
        "k": 3,
        "fold": 1
    },
    {
        "n": 58,
        "k": 8,
        "fold": 2
    },
    {
        "n": 60,
        "k": 8,
        "fold": 3
    },
    {
        "n": 35,
        "k": 7,
        "fold": 5
    },
    {
        "n": 40,
        "k": 8,
        "fold": 6
    },
    {
        "n": 17,
        "k": 2,
        "fold": 1
    },
    {
        "n": 29,
        "k": 7,
        "fold": 1
    },
    {
        "n": 49,
        "k": 3,
        "fold": 0
    },
    {
        "n": 27,
        "k": 2,
        "fold": 1
    }
]
print(json.dumps(tests))
