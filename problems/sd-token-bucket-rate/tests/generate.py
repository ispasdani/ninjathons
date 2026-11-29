"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "capacity": 3,
        "refillPerTick": 1,
        "ops": [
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
            1,
            3
        ]
    },
    {
        "capacity": 2,
        "refillPerTick": 2,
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
        "capacity": 5,
        "refillPerTick": 0,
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
        "refillPerTick": 3,
        "ops": [
            0,
            0,
            0
        ],
        "ticks": [
            0,
            5,
            6
        ]
    },
    {
        "capacity": 4,
        "refillPerTick": 1,
        "ops": [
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
            0,
            0,
            1,
            2,
            3,
            10
        ]
    },
    {
        "capacity": 2,
        "refillPerTick": 1,
        "ops": [
            0,
            0,
            0,
            0
        ],
        "ticks": [
            5,
            5,
            6,
            7
        ]
    },
    {
        "capacity": 10,
        "refillPerTick": 2,
        "ops": [
            0,
            0,
            0,
            0
        ],
        "ticks": [
            0,
            4,
            4,
            5
        ]
    },
    {
        "capacity": 3,
        "refillPerTick": 2,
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
        "capacity": 1,
        "refillPerTick": 1,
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
        "refillPerTick": 1,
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
        "refillPerTick": 5,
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
