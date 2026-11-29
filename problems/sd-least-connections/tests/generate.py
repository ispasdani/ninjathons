"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "nServers": 3,
        "ops": [
            0,
            0,
            0,
            0,
            1,
            0,
            1,
            0
        ],
        "server": [
            0,
            1
        ]
    },
    {
        "nServers": 4,
        "ops": [
            0,
            0,
            0,
            0,
            0
        ],
        "server": []
    },
    {
        "nServers": 2,
        "ops": [
            0,
            0,
            1,
            0,
            0,
            1,
            0
        ],
        "server": [
            0,
            0
        ]
    },
    {
        "nServers": 5,
        "ops": [
            0,
            0,
            0,
            1,
            0,
            1,
            0,
            0,
            1,
            0
        ],
        "server": [
            2,
            3,
            1
        ]
    },
    {
        "nServers": 3,
        "ops": [
            0,
            1,
            0,
            1,
            0,
            1,
            0
        ],
        "server": [
            0,
            0,
            0
        ]
    },
    {
        "nServers": 4,
        "ops": [
            0,
            0,
            1,
            1,
            0,
            0,
            1,
            0
        ],
        "server": [
            1,
            3,
            2
        ]
    },
    {
        "nServers": 3,
        "ops": [
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "server": []
    },
    {
        "nServers": 2,
        "ops": [
            0,
            1,
            0,
            1,
            0
        ],
        "server": [
            0,
            0
        ]
    },
    {
        "nServers": 6,
        "ops": [
            0,
            0,
            0,
            0,
            1,
            0,
            1,
            0,
            0
        ],
        "server": [
            1,
            4
        ]
    },
    {
        "nServers": 3,
        "ops": [
            0,
            0,
            1,
            0,
            1,
            0,
            0,
            0
        ],
        "server": [
            1,
            2
        ]
    },
    {
        "nServers": 4,
        "ops": [
            0,
            0,
            0,
            1,
            0,
            0,
            1,
            0,
            0
        ],
        "server": [
            2,
            0
        ]
    }
]
print(json.dumps(tests))
