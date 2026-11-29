"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "timeout": 10,
        "lastBeat": [
            0,
            5,
            10,
            20
        ],
        "now": 15
    },
    {
        "timeout": 0,
        "lastBeat": [
            5,
            5,
            6
        ],
        "now": 5
    },
    {
        "timeout": 100,
        "lastBeat": [
            0
        ],
        "now": 100
    },
    {
        "timeout": 3,
        "lastBeat": [
            1,
            2,
            3,
            4,
            5
        ],
        "now": 6
    },
    {
        "timeout": 50,
        "lastBeat": [
            0,
            2,
            4,
            6,
            8,
            10,
            12,
            14,
            16,
            18
        ],
        "now": 25
    },
    {
        "timeout": 7,
        "lastBeat": [
            10,
            17,
            18
        ],
        "now": 24
    },
    {
        "timeout": 1,
        "lastBeat": [
            9,
            10,
            11
        ],
        "now": 10
    },
    {
        "timeout": 1000,
        "lastBeat": [
            0,
            500,
            999
        ],
        "now": 999
    },
    {
        "timeout": 5,
        "lastBeat": [
            0,
            0,
            0,
            0
        ],
        "now": 5
    },
    {
        "timeout": 4,
        "lastBeat": [
            1,
            5,
            9,
            13
        ],
        "now": 10
    },
    {
        "timeout": 2,
        "lastBeat": [
            100,
            101,
            102,
            103
        ],
        "now": 103
    }
]
print(json.dumps(tests))
