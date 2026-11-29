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
            3,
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
            3,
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
            2,
            3,
            3
        ],
        "keys": [
            1,
            2,
            1,
            2,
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
            3,
            2,
            3
        ],
        "keys": [
            5,
            5,
            5,
            5
        ],
        "values": [
            7,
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
            1,
            2,
            3
        ],
        "keys": [
            3,
            3,
            3,
            3,
            3,
            3
        ],
        "values": [
            1,
            2,
            0,
            0,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            2,
            3,
            1
        ],
        "keys": [
            4,
            4,
            4,
            4
        ],
        "values": [
            10,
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
            2,
            3,
            3
        ],
        "keys": [
            1,
            2,
            1,
            1,
            1,
            2
        ],
        "values": [
            1,
            2,
            0,
            0,
            0,
            0
        ]
    },
    {
        "ops": [
            3,
            0,
            2,
            3
        ],
        "keys": [
            9,
            9,
            9,
            9
        ],
        "values": [
            1,
            0,
            0,
            0
        ]
    },
    {
        "ops": [
            0,
            1,
            2,
            1,
            3
        ],
        "keys": [
            6,
            6,
            6,
            6,
            6
        ],
        "values": [
            4,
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
            2,
            1,
            3
        ],
        "keys": [
            7,
            8,
            7,
            7,
            7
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
            3,
            2,
            3
        ],
        "keys": [
            1,
            1,
            1,
            1,
            1
        ],
        "values": [
            5,
            0,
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
            3,
            1
        ],
        "keys": [
            2,
            2,
            2,
            2,
            2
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
