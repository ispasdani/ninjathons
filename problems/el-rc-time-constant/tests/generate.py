"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "rOhms": 1000,
        "cNano": 100
    },
    {
        "rOhms": 47000,
        "cNano": 10
    },
    {
        "rOhms": 220,
        "cNano": 10000
    },
    {
        "rOhms": 100000,
        "cNano": 22
    },
    {
        "rOhms": 3300,
        "cNano": 3300
    },
    {
        "rOhms": 51,
        "cNano": 999
    },
    {
        "rOhms": 0,
        "cNano": 1000000
    },
    {
        "rOhms": 1000000,
        "cNano": 1
    },
    {
        "rOhms": 1024,
        "cNano": 2048
    },
    {
        "rOhms": 7,
        "cNano": 7
    },
    {
        "rOhms": 500000,
        "cNano": 2000
    },
    {
        "rOhms": 82,
        "cNano": 47
    }
]
print(json.dumps(tests))
