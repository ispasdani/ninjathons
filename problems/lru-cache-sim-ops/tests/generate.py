"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def rand_lru(capacity=None):
    capacity = capacity or rng.randint(1, 4)
    n_ops = rng.randint(8, 18)
    ops, keys, values = [], [], []
    cache = {}
    for _ in range(n_ops):
        if not cache or rng.random() < 0.6:
            ops.append(1)
            k = rng.randint(1, 20)
            v = rng.randint(1, 100)
            keys.append(k)
            values.append(v)
            cache[k] = v
            if len(cache) > capacity:
                del cache[next(iter(cache))]
        else:
            ops.append(0)
            k = rng.choice(list(cache))
            keys.append(k)
            values.append(0)
    return {"capacity": capacity, "ops": ops, "keys": keys, "values": values}

tests = [
    {
        "capacity": 2,
        "ops": [
            1,
            1,
            0,
            1,
            0,
            1,
            0
        ],
        "keys": [
            1,
            2,
            1,
            3,
            2,
            4,
            1
        ],
        "values": [
            1,
            2,
            0,
            3,
            0,
            4,
            0
        ]
    },
    {
        "capacity": 3,
        "ops": [
            1,
            1,
            1,
            0,
            1,
            0
        ],
        "keys": [
            1,
            2,
            3,
            2,
            4,
            1
        ],
        "values": [
            10,
            20,
            30,
            0,
            40,
            0
        ]
    },
    {
        "capacity": 2,
        "ops": [
            1,
            1,
            1,
            1,
            1,
            1,
            0,
            1,
            1,
            1,
            0,
            1,
            1,
            1,
            1
        ],
        "keys": [
            3,
            10,
            18,
            17,
            2,
            4,
            4,
            12,
            6,
            5,
            5,
            4,
            6,
            16,
            12
        ],
        "values": [
            87,
            66,
            30,
            91,
            14,
            11,
            0,
            28,
            64,
            22,
            0,
            92,
            35,
            30,
            30
        ]
    },
    {
        "capacity": 1,
        "ops": [
            1,
            1,
            1,
            0,
            1,
            1,
            0,
            1
        ],
        "keys": [
            17,
            8,
            4,
            4,
            6,
            20,
            20,
            10
        ],
        "values": [
            64,
            84,
            16,
            0,
            6,
            45,
            0,
            38
        ]
    },
    {
        "capacity": 3,
        "ops": [
            1,
            1,
            0,
            0,
            1,
            0,
            1,
            1,
            1,
            0,
            1,
            1,
            1,
            0,
            0
        ],
        "keys": [
            6,
            5,
            6,
            5,
            4,
            5,
            18,
            3,
            19,
            18,
            7,
            20,
            3,
            7,
            7
        ],
        "values": [
            73,
            71,
            0,
            0,
            64,
            0,
            10,
            96,
            76,
            0,
            79,
            66,
            54,
            0,
            0
        ]
    },
    {
        "capacity": 4,
        "ops": [
            1,
            1,
            1,
            1,
            1,
            1,
            0,
            0,
            1
        ],
        "keys": [
            12,
            3,
            11,
            3,
            17,
            12,
            11,
            12,
            3
        ],
        "values": [
            15,
            89,
            63,
            53,
            69,
            7,
            0,
            0,
            76
        ]
    },
    {
        "capacity": 2,
        "ops": [
            1,
            1,
            0,
            1,
            1,
            1,
            1,
            0,
            1,
            1,
            1,
            1,
            0,
            1,
            0,
            0
        ],
        "keys": [
            17,
            13,
            13,
            15,
            16,
            18,
            4,
            4,
            2,
            9,
            18,
            8,
            18,
            5,
            8,
            8
        ],
        "values": [
            80,
            37,
            0,
            18,
            1,
            57,
            89,
            0,
            71,
            37,
            59,
            82,
            0,
            52,
            0,
            0
        ]
    },
    {
        "capacity": 4,
        "ops": [
            1,
            0,
            1,
            0,
            1,
            1,
            1,
            1,
            0,
            1,
            1,
            0,
            1,
            1
        ],
        "keys": [
            12,
            12,
            3,
            3,
            7,
            19,
            5,
            4,
            4,
            3,
            1,
            4,
            17,
            5
        ],
        "values": [
            4,
            0,
            72,
            0,
            81,
            95,
            30,
            34,
            0,
            54,
            67,
            0,
            19,
            30
        ]
    },
    {
        "capacity": 3,
        "ops": [
            1,
            1,
            0,
            1,
            1,
            0,
            0,
            1,
            1,
            1,
            1,
            0,
            1,
            1,
            1,
            1,
            1
        ],
        "keys": [
            6,
            8,
            6,
            14,
            15,
            8,
            8,
            13,
            7,
            3,
            12,
            7,
            1,
            8,
            2,
            8,
            15
        ],
        "values": [
            60,
            61,
            0,
            49,
            15,
            0,
            0,
            69,
            89,
            26,
            57,
            0,
            2,
            5,
            79,
            68,
            17
        ]
    },
    {
        "capacity": 3,
        "ops": [
            1,
            1,
            0,
            0,
            0,
            1,
            1,
            0,
            1,
            0,
            1,
            0,
            0,
            1,
            1,
            1
        ],
        "keys": [
            18,
            12,
            12,
            18,
            12,
            7,
            1,
            1,
            8,
            8,
            8,
            7,
            7,
            4,
            13,
            16
        ],
        "values": [
            52,
            25,
            0,
            0,
            0,
            4,
            27,
            0,
            27,
            0,
            90,
            0,
            0,
            85,
            60,
            91
        ]
    },
    {
        "capacity": 2,
        "ops": [
            1,
            0,
            1,
            1,
            1,
            0,
            1,
            1,
            0,
            0,
            1,
            0,
            1,
            0,
            1,
            1,
            1,
            0
        ],
        "keys": [
            3,
            3,
            4,
            3,
            1,
            4,
            5,
            19,
            19,
            5,
            3,
            19,
            13,
            13,
            10,
            18,
            20,
            18
        ],
        "values": [
            64,
            0,
            99,
            17,
            13,
            0,
            65,
            11,
            0,
            0,
            45,
            0,
            58,
            0,
            18,
            78,
            42,
            0
        ]
    }
]
print(json.dumps(tests))
