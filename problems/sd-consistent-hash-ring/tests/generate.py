"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "ring": [
            0,
            50,
            100
        ],
        "keyHashes": [
            25,
            75,
            100,
            101
        ]
    },
    {
        "ring": [
            5,
            10,
            15
        ],
        "keyHashes": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19
        ]
    },
    {
        "ring": [
            1000
        ],
        "keyHashes": [
            0,
            500,
            2000
        ]
    },
    {
        "ring": [
            1,
            3,
            7,
            9
        ],
        "keyHashes": [
            2,
            4,
            8,
            10,
            0
        ]
    },
    {
        "ring": [
            10,
            20,
            30,
            40
        ],
        "keyHashes": [
            10,
            20,
            30,
            40,
            41
        ]
    },
    {
        "ring": [
            2,
            5,
            8
        ],
        "keyHashes": [
            1,
            2,
            3,
            5,
            6,
            8,
            9
        ]
    },
    {
        "ring": [
            100,
            200,
            300,
            400
        ],
        "keyHashes": [
            50,
            150,
            250,
            350,
            450
        ]
    },
    {
        "ring": [
            7,
            14,
            21
        ],
        "keyHashes": [
            0,
            7,
            13,
            14,
            20,
            21,
            22
        ]
    },
    {
        "ring": [
            3,
            6,
            9,
            12
        ],
        "keyHashes": [
            1,
            4,
            7,
            10,
            13
        ]
    },
    {
        "ring": [
            11,
            22,
            33
        ],
        "keyHashes": [
            11,
            22,
            33,
            34
        ]
    },
    {
        "ring": [
            5,
            15,
            25,
            35,
            45
        ],
        "keyHashes": [
            0,
            5,
            10,
            15,
            20,
            25,
            30,
            35,
            40,
            45,
            50
        ]
    }
]
print(json.dumps(tests))
