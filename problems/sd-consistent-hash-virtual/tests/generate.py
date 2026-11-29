"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "nodes": [
            1,
            2,
            3
        ],
        "replicas": 2,
        "keyHashes": [
            0,
            100,
            500,
            1000,
            500000
        ]
    },
    {
        "nodes": [
            10,
            20
        ],
        "replicas": 3,
        "keyHashes": [
            0,
            3,
            6,
            9,
            12,
            15,
            18,
            21,
            24,
            27
        ]
    },
    {
        "nodes": [
            7
        ],
        "replicas": 5,
        "keyHashes": [
            1,
            2,
            3,
            4,
            5,
            6,
            7
        ]
    },
    {
        "nodes": [
            2,
            4
        ],
        "replicas": 1,
        "keyHashes": [
            10007,
            20014,
            30021
        ]
    },
    {
        "nodes": [
            1,
            3,
            5
        ],
        "replicas": 4,
        "keyHashes": [
            50,
            150,
            250,
            350,
            450
        ]
    },
    {
        "nodes": [
            8,
            9
        ],
        "replicas": 2,
        "keyHashes": [
            0,
            999998,
            999999,
            1000000
        ]
    },
    {
        "nodes": [
            100
        ],
        "replicas": 10,
        "keyHashes": [
            0,
            7,
            14,
            21,
            28,
            35,
            42,
            49,
            56,
            63,
            70,
            77,
            84,
            91,
            98
        ]
    },
    {
        "nodes": [
            1,
            2
        ],
        "replicas": 5,
        "keyHashes": [
            123,
            456,
            789,
            1000003
        ]
    },
    {
        "nodes": [
            4,
            5,
            6
        ],
        "replicas": 2,
        "keyHashes": [
            10,
            20,
            30,
            40,
            50,
            60,
            70
        ]
    },
    {
        "nodes": [
            11,
            22
        ],
        "replicas": 3,
        "keyHashes": [
            500,
            600,
            700,
            800
        ]
    },
    {
        "nodes": [
            3,
            6,
            9
        ],
        "replicas": 3,
        "keyHashes": [
            0,
            333333,
            666666,
            999999
        ]
    }
]
print(json.dumps(tests))
