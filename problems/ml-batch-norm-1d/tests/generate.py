"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "xs": [
            5,
            -15,
            3,
            8,
            -2,
            11,
            10,
            0,
            15
        ],
        "epsMilli": 50
    },
    {
        "xs": [
            -9,
            13,
            12,
            -7,
            10,
            -14,
            -9,
            10,
            15
        ],
        "epsMilli": 72
    },
    {
        "xs": [
            -9,
            4,
            6,
            -11,
            15,
            -12,
            -9,
            -2
        ],
        "epsMilli": 37
    },
    {
        "xs": [
            -4,
            -10,
            4,
            14,
            -2,
            -9
        ],
        "epsMilli": 88
    },
    {
        "xs": [
            14,
            -11,
            -15,
            1,
            3,
            14,
            7
        ],
        "epsMilli": 65
    },
    {
        "xs": [
            12
        ],
        "epsMilli": 2
    },
    {
        "xs": [
            9,
            -8
        ],
        "epsMilli": 98
    },
    {
        "xs": [
            -15,
            11,
            10
        ],
        "epsMilli": 56
    },
    {
        "xs": [
            15,
            -10,
            2,
            0,
            -12,
            8,
            -5,
            -13,
            1,
            -13,
            -12,
            0,
            -5,
            12,
            11
        ],
        "epsMilli": 32
    },
    {
        "xs": [
            -1,
            -13,
            -6,
            0,
            1,
            0,
            -12,
            15,
            11,
            -14,
            -8,
            -7,
            -3,
            5,
            -9,
            9
        ],
        "epsMilli": 30
    },
    {
        "xs": [
            7,
            -15,
            4,
            13,
            0,
            -2
        ],
        "epsMilli": 90
    },
    {
        "xs": [
            -3,
            -6,
            11,
            0
        ],
        "epsMilli": 55
    }
]
print(json.dumps(tests))
