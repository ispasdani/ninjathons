"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "counts": [
            9,
            4,
            4,
            6,
            10
        ]
    },
    {
        "counts": [
            12,
            11,
            20
        ]
    },
    {
        "counts": [
            19,
            5,
            4
        ]
    },
    {
        "counts": [
            13,
            12,
            4,
            7
        ]
    },
    {
        "counts": [
            6,
            10,
            17,
            10,
            8,
            17
        ]
    },
    {
        "counts": [
            8,
            2,
            8,
            2,
            20,
            0
        ]
    },
    {
        "counts": [
            11,
            5,
            1,
            19
        ]
    },
    {
        "counts": [
            4,
            9
        ]
    },
    {
        "counts": [
            16,
            8,
            20,
            13,
            8
        ]
    },
    {
        "counts": [
            8,
            3,
            10,
            20,
            0
        ]
    },
    {
        "counts": [
            4,
            6,
            8,
            3,
            15
        ]
    },
    {
        "counts": [
            15,
            18,
            4,
            2,
            16,
            16
        ]
    }
]
print(json.dumps(tests))
