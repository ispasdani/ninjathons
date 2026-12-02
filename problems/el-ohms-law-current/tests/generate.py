"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "voltsMilli": 9876,
        "resistanceOhms": 47
    },
    {
        "voltsMilli": 12000,
        "resistanceOhms": 220
    },
    {
        "voltsMilli": 500,
        "resistanceOhms": 10000
    },
    {
        "voltsMilli": 999999,
        "resistanceOhms": 333
    },
    {
        "voltsMilli": 0,
        "resistanceOhms": 1
    },
    {
        "voltsMilli": 7,
        "resistanceOhms": 2
    },
    {
        "voltsMilli": 3300,
        "resistanceOhms": 1000
    },
    {
        "voltsMilli": 18000,
        "resistanceOhms": 1500
    },
    {
        "voltsMilli": 2500,
        "resistanceOhms": 51
    },
    {
        "voltsMilli": 1000000,
        "resistanceOhms": 4700
    },
    {
        "voltsMilli": 42,
        "resistanceOhms": 10
    },
    {
        "voltsMilli": 65535,
        "resistanceOhms": 1024
    }
]
print(json.dumps(tests))
