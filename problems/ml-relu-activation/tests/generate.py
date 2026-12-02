"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "xs": [
            4,
            -13,
            3,
            -7,
            -14,
            -7,
            5,
            -3,
            -14,
            1
        ]
    },
    {
        "xs": [
            -15,
            7,
            -14,
            -7,
            -11,
            -8,
            15,
            -6,
            12,
            -4,
            8
        ]
    },
    {
        "xs": [
            14,
            3,
            -2,
            -14,
            -7,
            0,
            -13,
            13,
            0,
            11,
            12,
            -2,
            14,
            -1,
            0,
            -6,
            9,
            -9
        ]
    },
    {
        "xs": [
            -11,
            -13,
            -15
        ]
    },
    {
        "xs": [
            -8,
            15,
            -1,
            -13,
            10,
            11,
            -4,
            0,
            1,
            0,
            10,
            -14,
            -15
        ]
    },
    {
        "xs": [
            -5
        ]
    },
    {
        "xs": [
            -10,
            -14,
            -9,
            -6,
            9,
            15,
            14,
            7,
            -4,
            0,
            14,
            11,
            10,
            -15,
            -3,
            14,
            8
        ]
    },
    {
        "xs": [
            -11,
            13,
            8,
            -11,
            -3,
            8,
            5,
            -9,
            -3
        ]
    },
    {
        "xs": [
            8
        ]
    },
    {
        "xs": [
            -8
        ]
    },
    {
        "xs": [
            -1,
            2,
            1,
            4,
            2,
            13,
            8,
            15,
            5,
            -3,
            13,
            -15,
            2,
            8,
            -2,
            10,
            4,
            11,
            5,
            8
        ]
    },
    {
        "xs": [
            -3,
            3,
            -4,
            -14,
            -13
        ]
    }
]
print(json.dumps(tests))
