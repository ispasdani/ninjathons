"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "voltsMilli": 5000,
        "currentMilli": 20
    },
    {
        "voltsMilli": 3300,
        "currentMilli": 15
    },
    {
        "voltsMilli": 1000,
        "currentMilli": 1000
    },
    {
        "voltsMilli": 0,
        "currentMilli": 500
    },
    {
        "voltsMilli": 12000,
        "currentMilli": 1
    },
    {
        "voltsMilli": 7,
        "currentMilli": 11
    },
    {
        "voltsMilli": 65535,
        "currentMilli": 2
    },
    {
        "voltsMilli": 4096,
        "currentMilli": 250
    },
    {
        "voltsMilli": 1800,
        "currentMilli": 33
    },
    {
        "voltsMilli": 500,
        "currentMilli": 500
    },
    {
        "voltsMilli": 999,
        "currentMilli": 1001
    },
    {
        "voltsMilli": 2500,
        "currentMilli": 4
    }
]
print(json.dumps(tests))
