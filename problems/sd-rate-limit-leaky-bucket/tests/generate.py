"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "capacity": 3,
        "leakPerTick": 1,
        "ops": [
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            1,
            2,
            5
        ]
    },
    {
        "capacity": 2,
        "leakPerTick": 1,
        "ops": [
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            0,
            1,
            3
        ]
    },
    {
        "capacity": 5,
        "leakPerTick": 0,
        "ops": [
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "capacity": 1,
        "leakPerTick": 1,
        "ops": [
            0,
            0,
            0
        ],
        "ticks": [
            0,
            1,
            2
        ]
    },
    {
        "capacity": 4,
        "leakPerTick": 2,
        "ops": [
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            2,
            4,
            4
        ]
    },
    {
        "capacity": 2,
        "leakPerTick": 3,
        "ops": [
            0,
            0,
            0
        ],
        "ticks": [
            0,
            0,
            1
        ]
    },
    {
        "capacity": 10,
        "leakPerTick": 1,
        "ops": [
            0,
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            1,
            2,
            3,
            10
        ]
    },
    {
        "capacity": 3,
        "leakPerTick": 2,
        "ops": [
            0,
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            1,
            1,
            2,
            5
        ]
    },
    {
        "capacity": 1,
        "leakPerTick": 1,
        "ops": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10
        ]
    },
    {
        "capacity": 6,
        "leakPerTick": 1,
        "ops": [
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            0,
            1,
            2,
            3,
            4
        ]
    },
    {
        "capacity": 2,
        "leakPerTick": 5,
        "ops": [
            0,
            0,
            0
        ],
        "ticks": [
            0,
            0,
            1
        ]
    }
]
print(json.dumps(tests))
