"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "ops": [
            0,
            2,
            0,
            2
        ],
        "topic": [
            "a",
            "a",
            "a",
            "a"
        ],
        "payload": [
            0,
            1,
            0,
            2
        ],
        "subId": [
            1,
            2
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            2
        ],
        "topic": [
            "t",
            "t",
            "t",
            "t"
        ],
        "payload": [
            0,
            0,
            0,
            1
        ],
        "subId": [
            1,
            2,
            1
        ]
    },
    {
        "ops": [
            2,
            2
        ],
        "topic": [
            "z",
            "z"
        ],
        "payload": [
            1,
            2
        ],
        "subId": []
    },
    {
        "ops": [
            0,
            0,
            0,
            2,
            1,
            1,
            2
        ],
        "topic": [
            "k",
            "k",
            "k",
            "k",
            "k",
            "k",
            "k"
        ],
        "payload": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
        ],
        "subId": [
            1,
            2,
            3,
            1,
            2
        ]
    },
    {
        "ops": [
            0,
            2,
            1,
            2,
            0,
            2
        ],
        "topic": [
            "m",
            "m",
            "m",
            "m",
            "m",
            "m"
        ],
        "payload": [
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "subId": [
            5,
            5,
            5,
            5
        ]
    },
    {
        "ops": [
            0,
            0,
            2
        ],
        "topic": [
            "a",
            "b",
            "a"
        ],
        "payload": [
            0,
            0,
            1
        ],
        "subId": [
            1,
            1
        ]
    },
    {
        "ops": [
            0,
            1,
            2,
            0,
            2
        ],
        "topic": [
            "p",
            "p",
            "p",
            "p",
            "p"
        ],
        "payload": [
            0,
            0,
            0,
            0,
            0
        ],
        "subId": [
            1,
            1,
            1
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            2,
            2
        ],
        "topic": [
            "q",
            "q",
            "q",
            "q",
            "q"
        ],
        "payload": [
            0,
            0,
            0,
            0,
            0
        ],
        "subId": [
            1,
            2,
            2
        ]
    },
    {
        "ops": [
            0,
            2,
            0,
            2,
            1,
            2
        ],
        "topic": [
            "r",
            "r",
            "r",
            "r",
            "r",
            "r"
        ],
        "payload": [
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "subId": [
            1,
            2,
            1
        ]
    },
    {
        "ops": [
            2,
            0,
            2
        ],
        "topic": [
            "s",
            "s",
            "s"
        ],
        "payload": [
            0,
            0,
            1
        ],
        "subId": [
            9
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            2,
            1,
            0,
            2
        ],
        "topic": [
            "u",
            "u",
            "u",
            "u",
            "u",
            "u",
            "u"
        ],
        "payload": [
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "subId": [
            1,
            2,
            3,
            2,
            4
        ]
    }
]
print(json.dumps(tests))
