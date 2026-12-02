"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "w": [
            -5,
            -2,
            -1
        ],
        "bias": 3,
        "x": [
            1,
            1,
            -3
        ]
    },
    {
        "w": [
            -3,
            0,
            -5,
            2,
            3,
            -3
        ],
        "bias": -9,
        "x": [
            -1,
            2,
            1,
            -3,
            1,
            -1
        ]
    },
    {
        "w": [
            -5,
            -4,
            -4,
            -1,
            1,
            4
        ],
        "bias": 1,
        "x": [
            -1,
            3,
            -3,
            2,
            -1,
            3
        ]
    },
    {
        "w": [
            2,
            -2,
            -2,
            -5,
            -1,
            -1
        ],
        "bias": -2,
        "x": [
            3,
            1,
            -1,
            -2,
            -2,
            1
        ]
    },
    {
        "w": [
            5,
            3
        ],
        "bias": 0,
        "x": [
            -1,
            1
        ]
    },
    {
        "w": [
            1,
            4
        ],
        "bias": 6,
        "x": [
            0,
            3
        ]
    },
    {
        "w": [
            -4,
            0,
            1,
            2
        ],
        "bias": -5,
        "x": [
            -3,
            2,
            -2,
            0
        ]
    },
    {
        "w": [
            -5,
            4
        ],
        "bias": 6,
        "x": [
            1,
            2
        ]
    },
    {
        "w": [
            1
        ],
        "bias": -5,
        "x": [
            2
        ]
    },
    {
        "w": [
            2,
            3,
            4
        ],
        "bias": 8,
        "x": [
            -3,
            -2,
            3
        ]
    },
    {
        "w": [
            -3,
            -1
        ],
        "bias": 8,
        "x": [
            2,
            -2
        ]
    },
    {
        "w": [
            3,
            -1,
            3
        ],
        "bias": 3,
        "x": [
            2,
            3,
            -1
        ]
    }
]
print(json.dumps(tests))
