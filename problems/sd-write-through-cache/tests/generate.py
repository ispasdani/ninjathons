"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "ops": [
            0,
            1,
            2,
            1,
            1
        ],
        "keys": [
            1,
            1,
            1,
            1,
            1
        ],
        "values": [
            10,
            0,
            0,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            1
        ],
        "keys": [
            1,
            2,
            1,
            2
        ],
        "values": [
            1,
            2,
            0,
            0
        ]
    },
    {
        "ops": [
            1,
            0,
            1
        ],
        "keys": [
            3,
            3,
            3
        ],
        "values": [
            7,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            2,
            1
        ],
        "keys": [
            5,
            5,
            5
        ],
        "values": [
            4,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            0,
            2,
            1,
            1
        ],
        "keys": [
            1,
            1,
            1,
            1,
            1
        ],
        "values": [
            1,
            2,
            0,
            0,
            0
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
            4,
            4,
            4,
            4
        ],
        "values": [
            3,
            8,
            0,
            0
        ]
    },
    {
        "ops": [
            2,
            1
        ],
        "keys": [
            9,
            9
        ],
        "values": [
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            2,
            1
        ],
        "keys": [
            1,
            2,
            1,
            2,
            2
        ],
        "values": [
            1,
            2,
            0,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            2,
            0,
            1,
            1
        ],
        "keys": [
            6,
            6,
            6,
            6,
            6
        ],
        "values": [
            1,
            2,
            0,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            1,
            1,
            1
        ],
        "keys": [
            7,
            7,
            7,
            7
        ],
        "values": [
            5,
            0,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            2,
            1,
            0,
            1
        ],
        "keys": [
            8,
            8,
            8,
            8,
            8
        ],
        "values": [
            1,
            3,
            0,
            0,
            0
        ]
    }
]
print(json.dumps(tests))
