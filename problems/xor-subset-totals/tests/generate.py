"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "nums": [
            1,
            3
        ]
    },
    {
        "nums": [
            5,
            1,
            6
        ]
    },
    {
        "nums": [
            1,
            2,
            3
        ]
    },
    {
        "nums": [
            0
        ]
    },
    {
        "nums": [
            4,
            5,
            6,
            7
        ]
    },
    {
        "nums": [
            15,
            2,
            9,
            9,
            16,
            6,
            17,
            7
        ]
    },
    {
        "nums": [
            1,
            3,
            0,
            7,
            3,
            2,
            8,
            14,
            13,
            11
        ]
    },
    {
        "nums": [
            2,
            2,
            3
        ]
    },
    {
        "nums": [
            1,
            1,
            1,
            1
        ]
    },
    {
        "nums": [
            8,
            1,
            2,
            12
        ]
    },
    {
        "nums": [
            3,
            0,
            1,
            2,
            7,
            2,
            3,
            2,
            2,
            10,
            7,
            0
        ]
    }
]
print(json.dumps(tests))
