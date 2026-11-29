"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "candidates": [
            1,
            1,
            2,
            3
        ],
        "target": 4
    },
    {
        "candidates": [
            2,
            2,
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
        "target": 6
    },
    {
        "candidates": [
            3,
            3,
            4
        ],
        "target": 7
    },
    {
        "candidates": [
            10
        ],
        "target": 10
    },
    {
        "candidates": [
            1,
            1,
            1,
            1
        ],
        "target": 2
    },
    {
        "candidates": [
            5,
            6,
            7
        ],
        "target": 12
    },
    {
        "candidates": [
            8,
            2,
            11,
            5,
            5,
            9
        ],
        "target": 11
    },
    {
        "candidates": [
            2,
            3,
            5,
            8
        ],
        "target": 10
    },
    {
        "candidates": [
            1,
            2,
            2,
            3
        ],
        "target": 5
    },
    {
        "candidates": [
            4,
            4,
            5
        ],
        "target": 9
    }
]
print(json.dumps(tests))
