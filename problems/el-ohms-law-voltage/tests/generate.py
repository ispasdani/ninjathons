"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "currentMilli": 1,
        "resistanceOhms": 1000
    },
    {
        "currentMilli": 20,
        "resistanceOhms": 47
    },
    {
        "currentMilli": 150,
        "resistanceOhms": 10
    },
    {
        "currentMilli": 3,
        "resistanceOhms": 330
    },
    {
        "currentMilli": 1000,
        "resistanceOhms": 4
    },
    {
        "currentMilli": 7,
        "resistanceOhms": 680
    },
    {
        "currentMilli": 25,
        "resistanceOhms": 100
    },
    {
        "currentMilli": 2,
        "resistanceOhms": 5100
    },
    {
        "currentMilli": 800,
        "resistanceOhms": 3
    },
    {
        "currentMilli": 12,
        "resistanceOhms": 82
    },
    {
        "currentMilli": 500,
        "resistanceOhms": 1
    },
    {
        "currentMilli": 33,
        "resistanceOhms": 303
    }
]
print(json.dumps(tests))
