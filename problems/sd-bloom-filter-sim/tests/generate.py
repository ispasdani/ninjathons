"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "m": 97,
        "k": 3,
        "ops": [
            0,
            1,
            0,
            1
        ],
        "values": [
            1,
            1,
            2,
            2
        ]
    },
    {
        "m": 64,
        "k": 2,
        "ops": [
            0,
            0,
            1,
            1,
            1
        ],
        "values": [
            5,
            6,
            5,
            6,
            7
        ]
    },
    {
        "m": 32,
        "k": 4,
        "ops": [
            1,
            0,
            1
        ],
        "values": [
            9,
            9,
            9
        ]
    },
    {
        "m": 128,
        "k": 2,
        "ops": [
            0,
            1
        ],
        "values": [
            42,
            42
        ]
    },
    {
        "m": 16,
        "k": 3,
        "ops": [
            0,
            0,
            1,
            1
        ],
        "values": [
            1,
            17,
            1,
            17
        ]
    },
    {
        "m": 200,
        "k": 5,
        "ops": [
            0,
            1,
            0,
            1,
            1
        ],
        "values": [
            3,
            3,
            4,
            3,
            4
        ]
    },
    {
        "m": 40,
        "k": 2,
        "ops": [
            0,
            0,
            0,
            1,
            1,
            1
        ],
        "values": [
            1,
            2,
            3,
            1,
            2,
            3
        ]
    },
    {
        "m": 1000,
        "k": 2,
        "ops": [
            0,
            1
        ],
        "values": [
            7,
            7
        ]
    },
    {
        "m": 77,
        "k": 4,
        "ops": [
            0,
            1,
            1,
            1
        ],
        "values": [
            10,
            10,
            11,
            12
        ]
    },
    {
        "m": 55,
        "k": 3,
        "ops": [
            1,
            0,
            1
        ],
        "values": [
            5,
            5,
            5
        ]
    },
    {
        "m": 90,
        "k": 2,
        "ops": [
            0,
            0,
            1,
            1,
            1
        ],
        "values": [
            2,
            3,
            2,
            3,
            4
        ]
    }
]
print(json.dumps(tests))
