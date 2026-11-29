"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "nums": []
    },
    {
        "nums": [
            1
        ]
    },
    {
        "nums": [
            1,
            1,
            2
        ]
    },
    {
        "nums": [
            -1,
            0,
            1,
            1
        ]
    },
    {
        "nums": [
            1,
            2,
            2
        ]
    },
    {
        "nums": [
            0,
            0
        ]
    },
    {
        "nums": [
            -2,
            -1,
            0
        ]
    },
    {
        "nums": [
            3,
            3,
            3
        ]
    },
    {
        "nums": [
            -4,
            5,
            -1,
            -1,
            3,
            -2,
            3
        ]
    },
    {
        "nums": [
            1,
            2,
            1
        ]
    },
    {
        "nums": [
            1,
            1,
            1,
            2,
            2
        ]
    }
]
print(json.dumps(tests))
