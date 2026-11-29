"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "maxInflight": 3,
        "ops": [
            0,
            0,
            0,
            0,
            1,
            1,
            0
        ]
    },
    {
        "maxInflight": 1,
        "ops": [
            0,
            0,
            0,
            1,
            0,
            1,
            0
        ]
    },
    {
        "maxInflight": 5,
        "ops": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "maxInflight": 2,
        "ops": [
            0,
            1,
            0,
            1,
            0,
            1,
            0
        ]
    },
    {
        "maxInflight": 1,
        "ops": [
            1,
            0,
            1,
            0
        ]
    },
    {
        "maxInflight": 4,
        "ops": [
            0,
            0,
            0,
            0,
            0,
            1,
            1,
            1,
            1,
            0
        ]
    },
    {
        "maxInflight": 2,
        "ops": [
            0,
            0,
            1,
            0,
            0,
            1,
            0
        ]
    },
    {
        "maxInflight": 3,
        "ops": [
            0,
            1,
            0,
            1,
            0,
            1,
            0,
            1,
            0
        ]
    },
    {
        "maxInflight": 10,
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
            0,
            0
        ]
    },
    {
        "maxInflight": 2,
        "ops": [
            0,
            0,
            0,
            0,
            1,
            1,
            0,
            0
        ]
    },
    {
        "maxInflight": 1,
        "ops": [
            0,
            1,
            1,
            0,
            1,
            0
        ]
    }
]
print(json.dumps(tests))
