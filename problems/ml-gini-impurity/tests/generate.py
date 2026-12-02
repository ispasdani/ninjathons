"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "counts": [
            19,
            3,
            6,
            15
        ]
    },
    {
        "counts": [
            6,
            15,
            16
        ]
    },
    {
        "counts": [
            7,
            9,
            12,
            0,
            5
        ]
    },
    {
        "counts": [
            12,
            0,
            8,
            16,
            14,
            12
        ]
    },
    {
        "counts": [
            2,
            2,
            20,
            13,
            15
        ]
    },
    {
        "counts": [
            0,
            1,
            0,
            9,
            18
        ]
    },
    {
        "counts": [
            0,
            3,
            1,
            17,
            2,
            12
        ]
    },
    {
        "counts": [
            13,
            1,
            11,
            12,
            16
        ]
    },
    {
        "counts": [
            11,
            10,
            19,
            5,
            20,
            6
        ]
    },
    {
        "counts": [
            19,
            12,
            15,
            3,
            11,
            17
        ]
    },
    {
        "counts": [
            10,
            14,
            15,
            12,
            20,
            0
        ]
    },
    {
        "counts": [
            13,
            10,
            4,
            5,
            0,
            9
        ]
    }
]
print(json.dumps(tests))
