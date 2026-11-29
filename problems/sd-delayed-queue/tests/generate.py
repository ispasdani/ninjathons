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
            1,
            1
        ],
        "ids": [
            10,
            20
        ],
        "readyAt": [
            5,
            5
        ],
        "now": [
            5,
            6
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1
        ],
        "ids": [
            1,
            2
        ],
        "readyAt": [
            10,
            5
        ],
        "now": [
            6,
            12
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
        "ids": [
            3,
            1,
            2
        ],
        "readyAt": [
            1,
            3,
            2
        ],
        "now": [
            2,
            3,
            4
        ]
    },
    {
        "ops": [
            1,
            0,
            1
        ],
        "ids": [
            7
        ],
        "readyAt": [
            5
        ],
        "now": [
            0,
            10
        ]
    },
    {
        "ops": [
            0,
            0,
            1
        ],
        "ids": [
            1,
            2
        ],
        "readyAt": [
            100,
            50
        ],
        "now": [
            60
        ]
    },
    {
        "ops": [
            0,
            1,
            1
        ],
        "ids": [
            9
        ],
        "readyAt": [
            3
        ],
        "now": [
            2,
            3
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            1
        ],
        "ids": [
            5,
            4,
            6
        ],
        "readyAt": [
            2,
            2,
            2
        ],
        "now": [
            2,
            3
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1
        ],
        "ids": [
            1,
            3
        ],
        "readyAt": [
            5,
            1
        ],
        "now": [
            4,
            5
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            1,
            1
        ],
        "ids": [
            1,
            2
        ],
        "readyAt": [
            10,
            20
        ],
        "now": [
            9,
            10,
            21
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1
        ],
        "ids": [
            8,
            7,
            6
        ],
        "readyAt": [
            3,
            1,
            2
        ],
        "now": [
            3
        ]
    },
    {
        "ops": [
            1,
            1,
            1
        ],
        "ids": [],
        "readyAt": [],
        "now": [
            0,
            1,
            2
        ]
    }
]
print(json.dumps(tests))
