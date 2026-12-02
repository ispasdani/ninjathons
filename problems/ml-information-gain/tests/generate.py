"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "parent": [
            8,
            11,
            6,
            9
        ],
        "left": [
            3,
            2,
            5,
            7
        ],
        "right": [
            5,
            9,
            1,
            2
        ]
    },
    {
        "parent": [
            0,
            10,
            4,
            6
        ],
        "left": [
            0,
            10,
            4,
            1
        ],
        "right": [
            0,
            0,
            0,
            5
        ]
    },
    {
        "parent": [
            15,
            3
        ],
        "left": [
            10,
            2
        ],
        "right": [
            5,
            1
        ]
    },
    {
        "parent": [
            5,
            0,
            15,
            15
        ],
        "left": [
            1,
            0,
            7,
            6
        ],
        "right": [
            4,
            0,
            8,
            9
        ]
    },
    {
        "parent": [
            6,
            10,
            2,
            13
        ],
        "left": [
            5,
            10,
            0,
            2
        ],
        "right": [
            1,
            0,
            2,
            11
        ]
    },
    {
        "parent": [
            13,
            4
        ],
        "left": [
            5,
            0
        ],
        "right": [
            8,
            4
        ]
    },
    {
        "parent": [
            13,
            1
        ],
        "left": [
            11,
            1
        ],
        "right": [
            2,
            0
        ]
    },
    {
        "parent": [
            0,
            8
        ],
        "left": [
            0,
            6
        ],
        "right": [
            0,
            2
        ]
    },
    {
        "parent": [
            7,
            15,
            8,
            12
        ],
        "left": [
            5,
            8,
            6,
            10
        ],
        "right": [
            2,
            7,
            2,
            2
        ]
    },
    {
        "parent": [
            10,
            12,
            1
        ],
        "left": [
            5,
            0,
            1
        ],
        "right": [
            5,
            12,
            0
        ]
    },
    {
        "parent": [
            4,
            0,
            5,
            9
        ],
        "left": [
            4,
            0,
            5,
            3
        ],
        "right": [
            0,
            0,
            0,
            6
        ]
    },
    {
        "parent": [
            9,
            6,
            0,
            15
        ],
        "left": [
            4,
            1,
            0,
            3
        ],
        "right": [
            5,
            5,
            0,
            12
        ]
    }
]
print(json.dumps(tests))
