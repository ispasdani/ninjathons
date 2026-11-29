"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def make_grid(r, c):
    g = [[0] * c for _ in range(r)]
    for _ in range(rng.randint(0, max(0, r * c // 4))):
        g[rng.randrange(r)][rng.randrange(c)] = 1
    g[0][0] = 0
    g[r - 1][c - 1] = 0
    return g

tests = [
    {
        "grid": [
            [
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0,
                0
            ],
            [
                0,
                1,
                0
            ],
            [
                0,
                0,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                1
            ],
            [
                1,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0
            ],
            [
                0,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0,
                0
            ],
            [
                0,
                0,
                1
            ],
            [
                0,
                0,
                1
            ],
            [
                0,
                0,
                0
            ],
            [
                0,
                0,
                0
            ],
            [
                0,
                0,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0,
                0
            ],
            [
                0,
                0,
                0
            ],
            [
                0,
                0,
                0
            ],
            [
                0,
                0,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0,
                0,
                0,
                0
            ],
            [
                0,
                1,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                1,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0,
                0,
                0,
                0,
                0
            ],
            [
                0,
                1,
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0,
                0,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                0,
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0,
                0,
                0
            ],
            [
                0,
                0,
                0,
                0,
                0,
                0
            ]
        ]
    },
    {
        "grid": [
            [
                0,
                1,
                0
            ],
            [
                1,
                0,
                0
            ],
            [
                0,
                0,
                0
            ]
        ]
    }
]
print(json.dumps(tests))
