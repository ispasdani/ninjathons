"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "keys": [
            "k1",
            "k2",
            "k1",
            "k3",
            "k2"
        ],
        "values": [
            1,
            2,
            3,
            4,
            5
        ]
    },
    {
        "keys": [
            "a",
            "a",
            "a"
        ],
        "values": [
            1,
            2,
            3
        ]
    },
    {
        "keys": [
            "p",
            "q",
            "p",
            "q"
        ],
        "values": [
            10,
            20,
            30,
            40
        ]
    },
    {
        "keys": [
            "z"
        ],
        "values": [
            7
        ]
    },
    {
        "keys": [
            "m",
            "n",
            "m",
            "n",
            "m"
        ],
        "values": [
            1,
            2,
            3,
            4,
            5
        ]
    },
    {
        "keys": [
            "id",
            "id",
            "id2",
            "id2"
        ],
        "values": [
            0,
            1,
            2,
            3
        ]
    },
    {
        "keys": [
            "r1",
            "r2",
            "r3",
            "r1"
        ],
        "values": [
            9,
            8,
            7,
            6
        ]
    },
    {
        "keys": [
            "dup",
            "dup",
            "new",
            "dup"
        ],
        "values": [
            1,
            2,
            3,
            4
        ]
    },
    {
        "keys": [
            "s",
            "t",
            "s",
            "t",
            "u"
        ],
        "values": [
            5,
            6,
            7,
            8,
            9
        ]
    },
    {
        "keys": [
            "k",
            "k",
            "k",
            "k"
        ],
        "values": [
            1,
            1,
            2,
            2
        ]
    },
    {
        "keys": [
            "a1",
            "a2",
            "a1",
            "a3",
            "a2",
            "a1"
        ],
        "values": [
            1,
            2,
            3,
            4,
            5,
            6
        ]
    }
]
print(json.dumps(tests))
