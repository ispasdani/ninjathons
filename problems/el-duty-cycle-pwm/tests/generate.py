"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "highTime": 500,
        "period": 1000
    },
    {
        "highTime": 1,
        "period": 2
    },
    {
        "highTime": 333,
        "period": 1000
    },
    {
        "highTime": 0,
        "period": 1
    },
    {
        "highTime": 1000,
        "period": 1000
    },
    {
        "highTime": 7,
        "period": 16
    },
    {
        "highTime": 255,
        "period": 1024
    },
    {
        "highTime": 100,
        "period": 3
    },
    {
        "highTime": 999999,
        "period": 1000000
    },
    {
        "highTime": 40,
        "period": 100
    },
    {
        "highTime": 12,
        "period": 25
    },
    {
        "highTime": 3,
        "period": 7
    }
]
print(json.dumps(tests))
