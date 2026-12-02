"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "resistors": [
            100,
            200,
            300
        ]
    },
    {
        "resistors": [
            47,
            47
        ]
    },
    {
        "resistors": [
            10,
            0,
            0,
            10
        ]
    },
    {
        "resistors": [
            -5,
            0
        ]
    },
    {
        "resistors": [
            1000
        ]
    },
    {
        "resistors": [
            3,
            6
        ]
    },
    {
        "resistors": [
            220,
            330,
            470
        ]
    },
    {
        "resistors": [
            1,
            2,
            3,
            4,
            5
        ]
    },
    {
        "resistors": [
            100,
            -1,
            50,
            0,
            25
        ]
    },
    {
        "resistors": [
            999,
            1
        ]
    },
    {
        "resistors": [
            7,
            11,
            13
        ]
    },
    {
        "resistors": [
            500000,
            500000,
            500000
        ]
    }
]
print(json.dumps(tests))
