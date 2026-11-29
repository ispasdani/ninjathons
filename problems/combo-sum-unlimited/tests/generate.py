"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "candidates": [
            2,
            3,
            6
        ],
        "target": 7
    },
    {
        "candidates": [
            3,
            5,
            7
        ],
        "target": 12
    },
    {
        "candidates": [
            2
        ],
        "target": 4
    },
    {
        "candidates": [
            1,
            2,
            3
        ],
        "target": 5
    },
    {
        "candidates": [
            5
        ],
        "target": 10
    },
    {
        "candidates": [
            2,
            3
        ],
        "target": 8
    },
    {
        "candidates": [
            4,
            6,
            8
        ],
        "target": 12
    },
    {
        "candidates": [
            8,
            2,
            5,
            9,
            11
        ],
        "target": 11
    },
    {
        "candidates": [
            13,
            9,
            4,
            14
        ],
        "target": 14
    },
    {
        "candidates": [
            1,
            3,
            5,
            7
        ],
        "target": 9
    },
    {
        "candidates": [
            2,
            4,
            6
        ],
        "target": 10
    }
]
print(json.dumps(tests))
