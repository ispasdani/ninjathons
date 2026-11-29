"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "nServers": 3,
        "arrivals": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9
        ]
    },
    {
        "nServers": 4,
        "arrivals": [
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
            10
        ]
    },
    {
        "nServers": 5,
        "arrivals": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "nServers": 1,
        "arrivals": [
            1,
            2,
            3
        ]
    },
    {
        "nServers": 2,
        "arrivals": [
            9,
            8,
            7,
            6
        ]
    },
    {
        "nServers": 6,
        "arrivals": [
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
            13
        ]
    },
    {
        "nServers": 3,
        "arrivals": []
    },
    {
        "nServers": 7,
        "arrivals": [
            5,
            5,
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
        "nServers": 8,
        "arrivals": [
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
        "nServers": 4,
        "arrivals": [
            100,
            101,
            102,
            103,
            104,
            105
        ]
    },
    {
        "nServers": 10,
        "arrivals": [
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
            19,
            20,
            21,
            22
        ]
    }
]
print(json.dumps(tests))
