"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "nums": [
            7
        ]
    },
    {
        "nums": [
            3,
            3,
            9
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
            5,
            6,
            5,
            7,
            7
        ]
    },
    {
        "nums": [
            0,
            1,
            0
        ]
    },
    {
        "nums": [
            2,
            2,
            4,
            4
        ]
    },
    {
        "nums": [
            10,
            86,
            36,
            36,
            65,
            25,
            100,
            71,
            29,
            67
        ]
    },
    {
        "nums": [
            33,
            45,
            34,
            48,
            48,
            2,
            6,
            0,
            15,
            7,
            5,
            47,
            16,
            29,
            36
        ]
    },
    {
        "nums": [
            10,
            20,
            10,
            30,
            20
        ]
    },
    {
        "nums": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8
        ]
    },
    {
        "nums": [
            42,
            42,
            99
        ]
    }
]
print(json.dumps(tests))
