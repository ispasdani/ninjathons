"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "xs": [
            -13,
            -9,
            -11,
            7,
            -5,
            3,
            -1
        ]
    },
    {
        "xs": [
            -5,
            5,
            -15
        ]
    },
    {
        "xs": [
            0,
            7,
            -7,
            -13,
            -5
        ]
    },
    {
        "xs": [
            6,
            10,
            -3,
            9,
            14,
            9,
            -14,
            -3,
            0,
            -8,
            14,
            -1,
            -15,
            -10,
            -15,
            -7,
            8,
            13,
            -12
        ]
    },
    {
        "xs": [
            3,
            15,
            5,
            -7,
            3,
            1
        ]
    },
    {
        "xs": [
            -9,
            -3,
            3,
            1,
            10,
            0,
            -15,
            7,
            15,
            13,
            3,
            7,
            -6,
            -12,
            6,
            4,
            -11,
            3,
            -3
        ]
    },
    {
        "xs": [
            -4,
            15,
            -5,
            -12,
            3,
            -6,
            8,
            -1,
            14,
            -2,
            -9,
            4,
            -12,
            -7
        ]
    },
    {
        "xs": [
            7,
            9,
            13,
            7,
            10,
            -14
        ]
    },
    {
        "xs": [
            -5,
            -8,
            -12,
            -14,
            -15,
            -1,
            7,
            5,
            -11,
            -13,
            -14,
            -9
        ]
    },
    {
        "xs": [
            -2,
            8,
            -14,
            0,
            -3,
            1,
            9,
            8,
            -7
        ]
    },
    {
        "xs": [
            -4,
            -2,
            -5,
            -12,
            -6,
            4,
            -15,
            -5,
            -6,
            4,
            -11,
            -12,
            7,
            9,
            9,
            8
        ]
    },
    {
        "xs": [
            -2,
            -10,
            14,
            8,
            8,
            -6
        ]
    }
]
print(json.dumps(tests))
