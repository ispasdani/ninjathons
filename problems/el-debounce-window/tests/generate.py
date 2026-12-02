"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "times": [
            0,
            1,
            2,
            3,
            100
        ],
        "window": 10
    },
    {
        "times": [
            0,
            9,
            10,
            19,
            20
        ],
        "window": 10
    },
    {
        "times": [
            5,
            5,
            5,
            100
        ],
        "window": 0
    },
    {
        "times": [
            0,
            50,
            51,
            100,
            150
        ],
        "window": 50
    },
    {
        "times": [
            0,
            3,
            6,
            9,
            12,
            15,
            18,
            21,
            24,
            27
        ],
        "window": 7
    },
    {
        "times": [
            1000,
            1005,
            1010,
            2000
        ],
        "window": 100
    },
    {
        "times": [
            0,
            1,
            1000
        ],
        "window": 500
    },
    {
        "times": [
            10,
            20,
            30,
            40,
            50
        ],
        "window": 15
    },
    {
        "times": [
            0,
            0,
            0,
            100
        ],
        "window": 1
    },
    {
        "times": [
            7,
            8,
            9,
            10,
            11,
            50
        ],
        "window": 5
    },
    {
        "times": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10
        ],
        "window": 3
    },
    {
        "times": [
            0,
            1000000
        ],
        "window": 999999
    }
]
print(json.dumps(tests))
