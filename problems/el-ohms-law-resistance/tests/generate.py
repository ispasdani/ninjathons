"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "voltsMilli": 5000,
        "currentMilli": 10
    },
    {
        "voltsMilli": 1800,
        "currentMilli": 15
    },
    {
        "voltsMilli": 99,
        "currentMilli": 100
    },
    {
        "voltsMilli": 12345,
        "currentMilli": 67
    },
    {
        "voltsMilli": 1,
        "currentMilli": 2
    },
    {
        "voltsMilli": 7500,
        "currentMilli": 25
    },
    {
        "voltsMilli": 4096,
        "currentMilli": 512
    },
    {
        "voltsMilli": 2700,
        "currentMilli": 9
    },
    {
        "voltsMilli": 8888,
        "currentMilli": 77
    },
    {
        "voltsMilli": 200000,
        "currentMilli": 400
    },
    {
        "voltsMilli": 3,
        "currentMilli": 7
    },
    {
        "voltsMilli": 65535,
        "currentMilli": 255
    }
]
print(json.dumps(tests))
