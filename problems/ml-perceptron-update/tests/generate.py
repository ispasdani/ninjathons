"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "w": [
            3,
            -1,
            -1
        ],
        "bias": -2,
        "x": [
            0,
            2,
            -2
        ],
        "y": -1,
        "lr": 4
    },
    {
        "w": [
            2,
            3,
            1,
            -3,
            -1
        ],
        "bias": -1,
        "x": [
            2,
            2,
            1,
            -1,
            -1
        ],
        "y": -1,
        "lr": 1
    },
    {
        "w": [
            2,
            -2
        ],
        "bias": -3,
        "x": [
            2,
            1
        ],
        "y": 1,
        "lr": 1
    },
    {
        "w": [
            3,
            -3,
            -2,
            0,
            0
        ],
        "bias": 2,
        "x": [
            1,
            2,
            -1,
            1,
            1
        ],
        "y": -1,
        "lr": 5
    },
    {
        "w": [
            -2,
            -1,
            -3,
            -2
        ],
        "bias": 2,
        "x": [
            1,
            2,
            -2,
            0
        ],
        "y": -1,
        "lr": 1
    },
    {
        "w": [
            -1,
            -1,
            -3
        ],
        "bias": -1,
        "x": [
            2,
            1,
            1
        ],
        "y": -1,
        "lr": 3
    },
    {
        "w": [
            -3,
            0
        ],
        "bias": -2,
        "x": [
            -2,
            -1
        ],
        "y": -1,
        "lr": 4
    },
    {
        "w": [
            2,
            2,
            -3,
            -2,
            1
        ],
        "bias": -2,
        "x": [
            0,
            2,
            2,
            -2,
            -1
        ],
        "y": -1,
        "lr": 3
    },
    {
        "w": [
            -1
        ],
        "bias": 3,
        "x": [
            1
        ],
        "y": -1,
        "lr": 5
    },
    {
        "w": [
            -1,
            2,
            3,
            0,
            2
        ],
        "bias": 1,
        "x": [
            2,
            -1,
            1,
            0,
            2
        ],
        "y": -1,
        "lr": 1
    },
    {
        "w": [
            1
        ],
        "bias": 1,
        "x": [
            1
        ],
        "y": 1,
        "lr": 5
    },
    {
        "w": [
            0,
            3
        ],
        "bias": 3,
        "x": [
            -2,
            2
        ],
        "y": 1,
        "lr": 1
    }
]
print(json.dumps(tests))
