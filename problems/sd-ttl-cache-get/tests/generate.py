"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "ops": [
            0,
            1,
            1,
            1
        ],
        "keys": [
            5,
            5,
            5,
            5
        ],
        "values": [
            7
        ],
        "times": [
            0,
            1,
            3,
            4
        ],
        "ttl": 3
    },
    {
        "ops": [
            0,
            0,
            1,
            1
        ],
        "keys": [
            1,
            2,
            1,
            2
        ],
        "values": [
            1,
            2
        ],
        "times": [
            0,
            0,
            0,
            0
        ],
        "ttl": 10
    },
    {
        "ops": [
            1
        ],
        "keys": [
            9
        ],
        "values": [],
        "times": [
            0
        ],
        "ttl": 5
    },
    {
        "ops": [
            0,
            1,
            0,
            1
        ],
        "keys": [
            3,
            3,
            3,
            3
        ],
        "values": [
            4,
            8
        ],
        "times": [
            0,
            2,
            5,
            6
        ],
        "ttl": 3
    },
    {
        "ops": [
            0,
            1
        ],
        "keys": [
            0,
            0
        ],
        "values": [
            100
        ],
        "times": [
            10,
            10
        ],
        "ttl": 1
    },
    {
        "ops": [
            0,
            0,
            1,
            1,
            1
        ],
        "keys": [
            1,
            1,
            1,
            1,
            1
        ],
        "values": [
            1,
            2
        ],
        "times": [
            0,
            1,
            1,
            2,
            3
        ],
        "ttl": 2
    },
    {
        "ops": [
            0,
            1,
            0,
            1,
            1
        ],
        "keys": [
            4,
            4,
            4,
            4,
            4
        ],
        "values": [
            1,
            2
        ],
        "times": [
            0,
            1,
            2,
            3,
            4
        ],
        "ttl": 2
    },
    {
        "ops": [
            0,
            1
        ],
        "keys": [
            8,
            8
        ],
        "values": [
            5
        ],
        "times": [
            0,
            100
        ],
        "ttl": 50
    },
    {
        "ops": [
            0,
            0,
            1,
            1
        ],
        "keys": [
            1,
            2,
            1,
            2
        ],
        "values": [
            1,
            2
        ],
        "times": [
            0,
            0,
            5,
            5
        ],
        "ttl": 3
    },
    {
        "ops": [
            0,
            1,
            0,
            1
        ],
        "keys": [
            6,
            6,
            6,
            6
        ],
        "values": [
            3,
            4
        ],
        "times": [
            0,
            2,
            3,
            4
        ],
        "ttl": 2
    },
    {
        "ops": [
            0,
            1,
            1,
            0,
            1
        ],
        "keys": [
            7,
            7,
            7,
            7,
            7
        ],
        "values": [
            1,
            2
        ],
        "times": [
            0,
            1,
            4,
            5,
            6
        ],
        "ttl": 3
    }
]
print(json.dumps(tests))
