"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "xs": [
            12,
            1,
            -8,
            11,
            13,
            11,
            -14,
            7,
            6,
            0,
            4,
            -11,
            1,
            6
        ]
    },
    {
        "xs": [
            10,
            -2,
            -9,
            12,
            7,
            -1,
            15,
            -6,
            2,
            -2,
            14,
            -13,
            -10
        ]
    },
    {
        "xs": [
            13,
            3,
            -2,
            -3
        ]
    },
    {
        "xs": [
            0,
            -12,
            -4,
            9,
            13,
            -4,
            9,
            -5,
            3,
            1,
            -2,
            3,
            -14,
            -3,
            -11
        ]
    },
    {
        "xs": [
            5,
            14,
            12,
            -13,
            13,
            8,
            -4,
            6,
            13,
            -11,
            -5,
            -12,
            5,
            10,
            14
        ]
    },
    {
        "xs": [
            3,
            12,
            -5,
            12,
            14
        ]
    },
    {
        "xs": [
            5,
            -7
        ]
    },
    {
        "xs": [
            -12,
            1,
            15,
            -9,
            -2,
            6,
            -3,
            -2,
            1,
            -7,
            -13
        ]
    },
    {
        "xs": [
            -4,
            -10,
            -14,
            -14
        ]
    },
    {
        "xs": [
            2,
            -6,
            -1,
            -12,
            -8,
            -14,
            2,
            6,
            11,
            7
        ]
    },
    {
        "xs": [
            -2,
            9,
            7,
            4,
            15,
            11,
            10,
            -14,
            14,
            4,
            7,
            3,
            7,
            -6,
            -5,
            -6,
            -1
        ]
    },
    {
        "xs": [
            -10,
            -1,
            -3,
            11,
            8,
            -6,
            14,
            -2,
            -15,
            14,
            -13
        ]
    }
]
print(json.dumps(tests))
