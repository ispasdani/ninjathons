"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "w": [
            0,
            4
        ],
        "x": [
            0,
            -2
        ],
        "y": -2,
        "lrMilli": 235
    },
    {
        "w": [
            1
        ],
        "x": [
            -2
        ],
        "y": 9,
        "lrMilli": 236
    },
    {
        "w": [
            4,
            0,
            -1
        ],
        "x": [
            -1,
            -3,
            3
        ],
        "y": 2,
        "lrMilli": 580
    },
    {
        "w": [
            -2,
            -3,
            2,
            -2,
            -2
        ],
        "x": [
            1,
            0,
            3,
            -1,
            1
        ],
        "y": 2,
        "lrMilli": 1117
    },
    {
        "w": [
            -2
        ],
        "x": [
            2
        ],
        "y": 7,
        "lrMilli": 540
    },
    {
        "w": [
            -1
        ],
        "x": [
            -1
        ],
        "y": -1,
        "lrMilli": 1673
    },
    {
        "w": [
            -1,
            -3,
            0,
            1,
            -2
        ],
        "x": [
            1,
            3,
            -3,
            3,
            -1
        ],
        "y": 6,
        "lrMilli": 1756
    },
    {
        "w": [
            -4,
            5,
            0,
            4
        ],
        "x": [
            -3,
            2,
            2,
            3
        ],
        "y": -10,
        "lrMilli": 1017
    },
    {
        "w": [
            2,
            -2,
            4
        ],
        "x": [
            0,
            2,
            -3
        ],
        "y": 3,
        "lrMilli": 1979
    },
    {
        "w": [
            3,
            -3,
            5,
            1
        ],
        "x": [
            3,
            3,
            -3,
            -1
        ],
        "y": -3,
        "lrMilli": 578
    },
    {
        "w": [
            -4,
            -5,
            0
        ],
        "x": [
            0,
            1,
            3
        ],
        "y": -8,
        "lrMilli": 929
    },
    {
        "w": [
            2,
            -3
        ],
        "x": [
            -3,
            1
        ],
        "y": -2,
        "lrMilli": 1952
    }
]
print(json.dumps(tests))
