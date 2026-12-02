"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "xs": [
            -9,
            0,
            1,
            3,
            10,
            -10,
            -3
        ],
        "window": 2
    },
    {
        "xs": [
            -1,
            -10,
            -2,
            -6,
            5,
            -8,
            -3,
            5,
            10,
            0,
            -2,
            -5,
            -2,
            1,
            -8,
            -10,
            -10,
            -7,
            1,
            0
        ],
        "window": 5
    },
    {
        "xs": [
            10,
            -10,
            -8,
            -9,
            1,
            4,
            -4,
            8,
            4,
            0,
            -1,
            -5
        ],
        "window": 3
    },
    {
        "xs": [
            7,
            0,
            6,
            -9,
            3,
            -9
        ],
        "window": 7
    },
    {
        "xs": [
            9,
            -7,
            10,
            1
        ],
        "window": 6
    },
    {
        "xs": [
            5,
            10,
            8,
            7,
            -1,
            -1,
            -3,
            -4,
            -10,
            8,
            0,
            -4,
            -10,
            10,
            9,
            6,
            -9,
            1
        ],
        "window": 8
    },
    {
        "xs": [
            -7,
            4,
            7,
            10,
            4,
            -3,
            6,
            -3,
            8,
            0,
            9,
            10,
            1,
            4,
            -4
        ],
        "window": 2
    },
    {
        "xs": [
            -1,
            3,
            -9,
            -10,
            -1,
            7,
            7,
            -4
        ],
        "window": 4
    },
    {
        "xs": [
            -9,
            -8,
            -1,
            8,
            4,
            -1,
            -6,
            -7,
            10,
            9,
            6,
            1
        ],
        "window": 8
    },
    {
        "xs": [
            6,
            -6,
            -5,
            6,
            4,
            -5,
            1,
            0,
            -9,
            1,
            -9,
            4,
            -3,
            -4
        ],
        "window": 7
    },
    {
        "xs": [
            0,
            -2,
            6,
            -4,
            2,
            9,
            -6,
            8,
            9,
            2,
            -6,
            -7,
            -8,
            7,
            2
        ],
        "window": 6
    },
    {
        "xs": [
            -1,
            -2,
            -2,
            0,
            -9,
            -7,
            -1,
            -2,
            -10,
            -3,
            1,
            2,
            -2,
            6,
            -7,
            3,
            10
        ],
        "window": 8
    }
]
print(json.dumps(tests))
