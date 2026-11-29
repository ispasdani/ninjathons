"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "nums": [
            2,
            2,
            2,
            2
        ]
    },
    {
        "nums": [
            1,
            2,
            5
        ]
    },
    {
        "nums": [
            1,
            5,
            11,
            5
        ]
    },
    {
        "nums": [
            3,
            3,
            4,
            4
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
            10,
            10,
            10,
            10
        ]
    },
    {
        "nums": [
            3,
            10,
            10,
            17,
            7,
            18,
            8,
            17,
            17,
            18,
            2
        ]
    },
    {
        "nums": [
            2,
            3,
            5,
            10
        ]
    },
    {
        "nums": [
            1,
            2,
            3,
            4,
            5
        ]
    },
    {
        "nums": [
            4,
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "nums": [
            2,
            1,
            4,
            2,
            2,
            12,
            5,
            8
        ]
    }
]
print(json.dumps(tests))
