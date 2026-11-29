"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def triple_once(unique, others):
    nums = [unique] + others * 3
    rng.shuffle(nums)
    return {"nums": nums}

tests = [
    {
        "nums": [
            2,
            2,
            3,
            2
        ]
    },
    {
        "nums": [
            0,
            0,
            1,
            1,
            1,
            99,
            0
        ]
    },
    {
        "nums": [
            3,
            4,
            3,
            7,
            3,
            4,
            4
        ]
    },
    {
        "nums": [
            3,
            7,
            -4,
            -5,
            3,
            -15,
            9,
            -5,
            16,
            -15,
            -13,
            -5,
            -13,
            -4,
            7,
            16,
            9,
            -15,
            3,
            -4,
            7,
            9,
            -13,
            42,
            16
        ]
    },
    {
        "nums": [
            3,
            3,
            2,
            5,
            3,
            2,
            2,
            5,
            4,
            4,
            5,
            1,
            4
        ]
    },
    {
        "nums": [
            11,
            10,
            11,
            11,
            50,
            10,
            10
        ]
    },
    {
        "nums": [
            -7,
            8,
            -7,
            -9,
            0,
            -9,
            -7,
            11,
            0,
            6,
            0,
            -9,
            6,
            6,
            8,
            8
        ]
    },
    {
        "nums": [
            5,
            0,
            5,
            5
        ]
    },
    {
        "nums": [
            3,
            1,
            3,
            2,
            3,
            2,
            3,
            2,
            1,
            1
        ]
    },
    {
        "nums": [
            4,
            26,
            26,
            30,
            29,
            19,
            30,
            88,
            19,
            26,
            4,
            29,
            19,
            19,
            29,
            19,
            4,
            30,
            19
        ]
    },
    {
        "nums": [
            -4,
            -4,
            2,
            -4,
            -4,
            17,
            -4,
            4,
            4,
            -4,
            2,
            2,
            4
        ]
    }
]
print(json.dumps(tests))
