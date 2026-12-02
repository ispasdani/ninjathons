"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "a": [
            -1,
            2,
            7,
            2,
            3,
            1
        ],
        "b": [
            -1,
            1,
            -9,
            -10,
            7,
            6
        ]
    },
    {
        "a": [
            7,
            4,
            -5,
            7
        ],
        "b": [
            -2,
            -10,
            9,
            0
        ]
    },
    {
        "a": [
            -9,
            1,
            9
        ],
        "b": [
            -2,
            -4,
            2
        ]
    },
    {
        "a": [
            -8,
            -7,
            -7,
            3,
            -9,
            9
        ],
        "b": [
            1,
            -2,
            1,
            -9,
            4,
            -2
        ]
    },
    {
        "a": [
            2,
            -5,
            0,
            -3,
            9
        ],
        "b": [
            -9,
            -4,
            7,
            9,
            -5
        ]
    },
    {
        "a": [
            1,
            -7,
            5,
            -2,
            0,
            -4,
            4
        ],
        "b": [
            7,
            2,
            -8,
            8,
            2,
            -2,
            6
        ]
    },
    {
        "a": [
            4,
            7,
            -2,
            4,
            5
        ],
        "b": [
            5,
            10,
            7,
            8,
            -4
        ]
    },
    {
        "a": [
            6,
            -1,
            5,
            3
        ],
        "b": [
            10,
            6,
            6,
            -1
        ]
    },
    {
        "a": [
            -9,
            5,
            8
        ],
        "b": [
            10,
            -6,
            -1
        ]
    },
    {
        "a": [
            0,
            2
        ],
        "b": [
            -8,
            -5
        ]
    },
    {
        "a": [
            -5,
            6,
            8,
            8
        ],
        "b": [
            10,
            -5,
            8,
            3
        ]
    },
    {
        "a": [
            -8
        ],
        "b": [
            10
        ]
    }
]
print(json.dumps(tests))
