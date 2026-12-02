"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "labels": [
            1,
            0,
            0,
            0,
            1,
            0,
            1
        ],
        "nClasses": 2
    },
    {
        "labels": [
            0,
            4,
            1,
            2,
            3
        ],
        "nClasses": 5
    },
    {
        "labels": [
            5,
            4,
            4,
            1,
            1,
            0,
            0
        ],
        "nClasses": 6
    },
    {
        "labels": [
            2
        ],
        "nClasses": 4
    },
    {
        "labels": [
            2,
            0,
            2,
            3,
            4,
            1,
            1,
            1
        ],
        "nClasses": 5
    },
    {
        "labels": [
            0,
            2,
            0,
            1,
            0
        ],
        "nClasses": 4
    },
    {
        "labels": [
            1
        ],
        "nClasses": 2
    },
    {
        "labels": [
            1,
            2
        ],
        "nClasses": 5
    },
    {
        "labels": [
            1,
            2
        ],
        "nClasses": 3
    },
    {
        "labels": [
            3,
            2,
            3,
            2,
            0,
            4,
            1
        ],
        "nClasses": 5
    },
    {
        "labels": [
            0,
            0,
            1,
            1,
            0
        ],
        "nClasses": 2
    },
    {
        "labels": [
            2,
            1,
            2
        ],
        "nClasses": 4
    }
]
print(json.dumps(tests))
