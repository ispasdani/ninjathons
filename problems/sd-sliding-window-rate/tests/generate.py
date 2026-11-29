"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "limit": 3,
        "window": 5,
        "times": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
        ]
    },
    {
        "limit": 2,
        "window": 100,
        "times": [
            0,
            50,
            100,
            150
        ]
    },
    {
        "limit": 1,
        "window": 1,
        "times": [
            0,
            0,
            1,
            2,
            3
        ]
    },
    {
        "limit": 5,
        "window": 10,
        "times": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19
        ]
    },
    {
        "limit": 2,
        "window": 3,
        "times": [
            0,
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
        ]
    },
    {
        "limit": 4,
        "window": 8,
        "times": [
            0,
            2,
            4,
            6,
            8,
            10,
            12,
            14
        ]
    },
    {
        "limit": 1,
        "window": 1000,
        "times": [
            0,
            1,
            2,
            3,
            4,
            5
        ]
    },
    {
        "limit": 3,
        "window": 7,
        "times": [
            5,
            10,
            11,
            12,
            20,
            21
        ]
    },
    {
        "limit": 2,
        "window": 4,
        "times": [
            0,
            1,
            4,
            5,
            8,
            9
        ]
    },
    {
        "limit": 6,
        "window": 15,
        "times": [
            0,
            3,
            6,
            9,
            12,
            15,
            18,
            21
        ]
    },
    {
        "limit": 2,
        "window": 2,
        "times": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
        ]
    }
]
print(json.dumps(tests))
