"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "resistors": [
            10,
            20,
            30,
            40
        ]
    },
    {
        "resistors": [
            1000
        ]
    },
    {
        "resistors": [
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "resistors": [
            500000,
            500000
        ]
    },
    {
        "resistors": [
            47,
            47,
            47,
            47
        ]
    },
    {
        "resistors": [
            0
        ]
    },
    {
        "resistors": [
            330,
            0,
            680
        ]
    },
    {
        "resistors": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20
        ]
    },
    {
        "resistors": [
            1024,
            2048,
            4096
        ]
    },
    {
        "resistors": [
            7,
            13,
            19,
            23
        ]
    },
    {
        "resistors": [
            1000000
        ]
    },
    {
        "resistors": [
            2,
            3,
            5,
            7,
            11,
            13
        ]
    }
]
print(json.dumps(tests))
