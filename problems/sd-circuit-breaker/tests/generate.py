"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "failureThreshold": 1,
        "ops": [
            1,
            0,
            1,
            0
        ]
    },
    {
        "failureThreshold": 2,
        "ops": [
            1,
            1,
            1,
            0,
            1,
            1,
            1
        ]
    },
    {
        "failureThreshold": 3,
        "ops": [
            0,
            1,
            1,
            1,
            0,
            0
        ]
    },
    {
        "failureThreshold": 2,
        "ops": [
            0,
            1,
            0,
            1,
            1,
            0
        ]
    },
    {
        "failureThreshold": 4,
        "ops": [
            1,
            1,
            1,
            1,
            0,
            1,
            1,
            1,
            1
        ]
    },
    {
        "failureThreshold": 2,
        "ops": [
            1,
            0,
            1,
            1,
            0
        ]
    },
    {
        "failureThreshold": 5,
        "ops": [
            1,
            1,
            1,
            1,
            1,
            0
        ]
    },
    {
        "failureThreshold": 3,
        "ops": [
            0,
            0,
            1,
            1,
            1,
            1
        ]
    },
    {
        "failureThreshold": 2,
        "ops": [
            1,
            1,
            0,
            0,
            1,
            1,
            0
        ]
    },
    {
        "failureThreshold": 3,
        "ops": [
            1,
            1,
            0,
            1,
            1,
            1,
            0,
            1
        ]
    },
    {
        "failureThreshold": 2,
        "ops": [
            0,
            1,
            1,
            1,
            0,
            1,
            1,
            0,
            1,
            1
        ]
    }
]
print(json.dumps(tests))
