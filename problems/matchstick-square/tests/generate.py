"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "matchsticks": [
            1,
            1,
            1,
            1
        ]
    },
    {
        "matchsticks": [
            5,
            5,
            5,
            5,
            5,
            5,
            5,
            5
        ]
    },
    {
        "matchsticks": [
            3,
            3,
            3,
            3,
            4
        ]
    },
    {
        "matchsticks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8
        ]
    },
    {
        "matchsticks": [
            2,
            2,
            2,
            2
        ]
    },
    {
        "matchsticks": [
            1,
            1,
            2,
            2
        ]
    },
    {
        "matchsticks": [
            2,
            5,
            5,
            4,
            4,
            1,
            2
        ]
    },
    {
        "matchsticks": [
            4,
            4,
            4,
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "matchsticks": [
            1,
            2,
            2,
            3,
            3,
            3,
            4
        ]
    },
    {
        "matchsticks": [
            5,
            5,
            5,
            5
        ]
    },
    {
        "matchsticks": [
            2,
            4,
            6,
            8
        ]
    }
]
print(json.dumps(tests))
