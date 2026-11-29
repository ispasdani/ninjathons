"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "ops": [
            0,
            0,
            0,
            1,
            0,
            0
        ],
        "keys": [
            5,
            5,
            5,
            5,
            5,
            5
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1
        ],
        "keys": [
            1,
            1,
            1,
            1
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            0,
            0,
            1
        ],
        "keys": [
            2,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            1,
            0
        ],
        "keys": [
            7,
            8,
            7,
            7,
            8,
            7
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            0,
            1,
            0
        ],
        "keys": [
            3,
            3,
            3,
            3,
            3,
            4
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            0,
            0,
            0,
            1
        ],
        "keys": [
            9,
            9,
            9,
            9,
            9,
            9,
            9
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            1,
            1,
            0,
            0
        ],
        "keys": [
            1,
            2,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1,
            0,
            1
        ],
        "keys": [
            4,
            4,
            5,
            5,
            4,
            4
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            0,
            0,
            0
        ],
        "keys": [
            6,
            6,
            6,
            6,
            6,
            6,
            6
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            0,
            1,
            0,
            0
        ],
        "keys": [
            10,
            11,
            10,
            10,
            10,
            11,
            11
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            1
        ],
        "keys": [
            8,
            8,
            8,
            8,
            8,
            9,
            9,
            9
        ]
    }
]
print(json.dumps(tests))
