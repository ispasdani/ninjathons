"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "left": 5,
        "right": 7
    },
    {
        "left": 0,
        "right": 0
    },
    {
        "left": 1,
        "right": 1
    },
    {
        "left": 100,
        "right": 200
    },
    {
        "left": 1,
        "right": 10
    },
    {
        "left": 50,
        "right": 60
    },
    {
        "left": 8,
        "right": 15
    },
    {
        "left": 1332,
        "right": 8106
    },
    {
        "left": 4695,
        "right": 4729
    },
    {
        "left": 3229,
        "right": 8352
    },
    {
        "left": 3820,
        "right": 9159
    }
]
print(json.dumps(tests))
