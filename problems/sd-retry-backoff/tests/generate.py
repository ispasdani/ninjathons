"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "maxAttempts": 1,
        "baseDelay": 1,
        "successesOnAttempt": [
            1
        ]
    },
    {
        "maxAttempts": 4,
        "baseDelay": 10,
        "successesOnAttempt": [
            0,
            0,
            1
        ]
    },
    {
        "maxAttempts": 5,
        "baseDelay": 2,
        "successesOnAttempt": [
            0,
            0,
            0,
            0,
            1
        ]
    },
    {
        "maxAttempts": 3,
        "baseDelay": 100,
        "successesOnAttempt": [
            1
        ]
    },
    {
        "maxAttempts": 3,
        "baseDelay": 1,
        "successesOnAttempt": []
    },
    {
        "maxAttempts": 6,
        "baseDelay": 3,
        "successesOnAttempt": [
            0,
            0,
            0,
            1
        ]
    },
    {
        "maxAttempts": 2,
        "baseDelay": 7,
        "successesOnAttempt": [
            0,
            1
        ]
    },
    {
        "maxAttempts": 5,
        "baseDelay": 1,
        "successesOnAttempt": [
            0,
            1
        ]
    },
    {
        "maxAttempts": 4,
        "baseDelay": 50,
        "successesOnAttempt": [
            0,
            0,
            0,
            0
        ]
    },
    {
        "maxAttempts": 10,
        "baseDelay": 1,
        "successesOnAttempt": [
            0,
            0,
            0,
            0,
            0,
            1
        ]
    },
    {
        "maxAttempts": 3,
        "baseDelay": 4,
        "successesOnAttempt": [
            0,
            0,
            1
        ]
    }
]
print(json.dumps(tests))
