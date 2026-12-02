"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "logits": [
            2,
            5,
            -5,
            2,
            1,
            -4,
            0,
            -1
        ]
    },
    {
        "logits": [
            6,
            -3,
            -5,
            -1,
            4,
            4,
            5,
            -2,
            7
        ]
    },
    {
        "logits": [
            0,
            5,
            8,
            -3
        ]
    },
    {
        "logits": [
            -4,
            4,
            0,
            0,
            -5,
            3,
            1,
            5,
            1,
            0
        ]
    },
    {
        "logits": [
            5,
            -4,
            -3,
            2,
            0,
            4,
            7,
            -1,
            -5
        ]
    },
    {
        "logits": [
            0,
            3,
            -2
        ]
    },
    {
        "logits": [
            8,
            3,
            5,
            -5,
            -2,
            1,
            1,
            1,
            2
        ]
    },
    {
        "logits": [
            3,
            0,
            -5,
            5,
            -2,
            -2,
            -1,
            0,
            7,
            -1
        ]
    },
    {
        "logits": [
            1,
            4,
            -1,
            5,
            1,
            -5,
            -3,
            8,
            6,
            -4
        ]
    },
    {
        "logits": [
            5,
            -4,
            0,
            -2
        ]
    },
    {
        "logits": [
            -2,
            -4,
            -2,
            -4,
            6
        ]
    },
    {
        "logits": [
            0,
            5,
            1,
            7,
            1
        ]
    }
]
print(json.dumps(tests))
