"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "shardCount": 5,
        "keys": [
            0,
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
            14
        ]
    },
    {
        "shardCount": 10,
        "keys": [
            -10,
            -1,
            0,
            9,
            10,
            19
        ]
    },
    {
        "shardCount": 1,
        "keys": [
            1,
            2,
            3,
            4
        ]
    },
    {
        "shardCount": 7,
        "keys": [
            100,
            101,
            102,
            103,
            104,
            105
        ]
    },
    {
        "shardCount": 4,
        "keys": [
            -4,
            -3,
            -2,
            -1,
            0,
            1,
            2,
            3
        ]
    },
    {
        "shardCount": 8,
        "keys": [
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24
        ]
    },
    {
        "shardCount": 6,
        "keys": [
            -7,
            -6,
            -5,
            5,
            6,
            7
        ]
    },
    {
        "shardCount": 3,
        "keys": [
            9,
            10,
            11,
            12,
            13,
            14,
            15
        ]
    },
    {
        "shardCount": 12,
        "keys": [
            -5,
            -4,
            -3,
            -2,
            -1,
            0,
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
            19
        ]
    },
    {
        "shardCount": 2,
        "keys": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10
        ]
    },
    {
        "shardCount": 9,
        "keys": [
            -18,
            -9,
            0,
            9,
            18
        ]
    }
]
print(json.dumps(tests))
