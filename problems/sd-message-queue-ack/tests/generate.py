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
            0,
            1,
            2,
            1
        ],
        "vals": [
            3,
            4
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            1,
            1
        ],
        "vals": [
            1,
            2,
            3
        ]
    },
    {
        "ops": [
            2,
            1,
            2
        ],
        "vals": []
    },
    {
        "ops": [
            0,
            2,
            2,
            1,
            1
        ],
        "vals": [
            9
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            0,
            1,
            2
        ],
        "vals": [
            5,
            6,
            7
        ]
    },
    {
        "ops": [
            1,
            1,
            0,
            1
        ],
        "vals": [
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
        "vals": [
            1,
            2,
            3
        ]
    },
    {
        "ops": [
            0,
            2,
            1,
            2,
            1
        ],
        "vals": [
            10,
            20
        ]
    },
    {
        "ops": [
            0,
            0,
            2,
            1,
            2,
            2
        ],
        "vals": [
            1,
            2
        ]
    },
    {
        "ops": [
            0,
            1,
            2,
            0,
            1
        ],
        "vals": [
            4,
            5
        ]
    },
    {
        "ops": [
            2,
            2,
            2,
            1
        ],
        "vals": [
            8
        ]
    }
]
print(json.dumps(tests))
