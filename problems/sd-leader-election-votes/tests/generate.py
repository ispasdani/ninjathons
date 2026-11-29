"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "votes": [
            [
                1,
                5
            ],
            [
                2,
                5
            ],
            [
                3,
                4
            ]
        ]
    },
    {
        "votes": [
            [
                10,
                1
            ]
        ]
    },
    {
        "votes": [
            [
                1,
                1
            ],
            [
                2,
                2
            ],
            [
                3,
                3
            ]
        ]
    },
    {
        "votes": [
            [
                9,
                100
            ],
            [
                8,
                100
            ],
            [
                7,
                99
            ]
        ]
    },
    {
        "votes": [
            [
                4,
                2
            ],
            [
                5,
                2
            ],
            [
                4,
                1
            ]
        ]
    },
    {
        "votes": [
            [
                0,
                0
            ],
            [
                1,
                0
            ],
            [
                2,
                1
            ]
        ]
    },
    {
        "votes": [
            [
                100,
                50
            ],
            [
                200,
                50
            ],
            [
                50,
                50
            ]
        ]
    },
    {
        "votes": [
            [
                3,
                10
            ],
            [
                1,
                10
            ],
            [
                2,
                9
            ]
        ]
    },
    {
        "votes": [
            [
                7,
                1
            ],
            [
                6,
                2
            ],
            [
                5,
                2
            ],
            [
                4,
                2
            ]
        ]
    },
    {
        "votes": [
            [
                11,
                5
            ],
            [
                12,
                5
            ],
            [
                13,
                6
            ]
        ]
    },
    {
        "votes": [
            [
                2,
                100
            ],
            [
                1,
                100
            ]
        ]
    }
]
print(json.dumps(tests))
