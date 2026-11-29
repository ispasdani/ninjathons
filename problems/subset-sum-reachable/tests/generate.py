"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "nums": [
            1,
            5,
            11,
            5
        ],
        "target": 11
    },
    {
        "nums": [
            1,
            2
        ],
        "target": 4
    },
    {
        "nums": [
            3,
            3,
            3
        ],
        "target": 6
    },
    {
        "nums": [
            0,
            1,
            2
        ],
        "target": 2
    },
    {
        "nums": [
            2,
            4,
            6
        ],
        "target": 8
    },
    {
        "nums": [],
        "target": 0
    },
    {
        "nums": [
            7
        ],
        "target": 7
    },
    {
        "nums": [
            2,
            9,
            9,
            6,
            7,
            1,
            3
        ],
        "target": 0
    },
    {
        "nums": [
            1,
            1,
            2,
            3
        ],
        "target": 5
    },
    {
        "nums": [
            5,
            5,
            5
        ],
        "target": 10
    },
    {
        "nums": [
            2,
            3,
            5
        ],
        "target": 9
    }
]
print(json.dumps(tests))
