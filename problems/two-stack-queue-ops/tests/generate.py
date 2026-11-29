"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def rand_queue():
    pushes = rng.randint(4, 12)
    vals = [rng.randint(0, 100) for _ in range(pushes)]
    ops = []
    enq = 0
    in_q = 0
    while enq < pushes or in_q > 0:
        if enq < pushes and (in_q == 0 or rng.random() < 0.55):
            ops.append(0)
            enq += 1
            in_q += 1
        elif in_q > 0:
            ops.append(1)
            in_q -= 1
    return {"ops": ops, "vals": vals[:enq]}

tests = [
    {
        "ops": [
            0,
            0,
            1,
            0,
            1,
            1
        ],
        "vals": [
            1,
            2,
            3
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            1,
            1
        ],
        "vals": [
            63,
            10,
            86
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1
        ],
        "vals": [
            7,
            8
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            1
        ],
        "vals": [
            1,
            2
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            1,
            0,
            0,
            1,
            1,
            1,
            1,
            1,
            1
        ],
        "vals": [
            36,
            65,
            25,
            100,
            71,
            29,
            67,
            80
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            1,
            1,
            1,
            1,
            1,
            1
        ],
        "vals": [
            0,
            10,
            20,
            63,
            17,
            27,
            16
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            1,
            1,
            0,
            1,
            1,
            0,
            1,
            1,
            1
        ],
        "vals": [
            15,
            49,
            62,
            29,
            20,
            45,
            29,
            4
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            1,
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            1,
            1,
            1,
            1,
            1
        ],
        "vals": [
            86,
            14,
            67,
            89,
            42,
            74,
            4,
            39,
            37
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1,
            0,
            0,
            1,
            1,
            0,
            1,
            0,
            0,
            1,
            1,
            0,
            1
        ],
        "vals": [
            18,
            69,
            9,
            9,
            8,
            95,
            56,
            75
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            1,
            1,
            1,
            1
        ],
        "vals": [
            1,
            2,
            3,
            4
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            0,
            1,
            1,
            1,
            1,
            1
        ],
        "vals": [
            53,
            90,
            23,
            2,
            100
        ]
    }
]
print(json.dumps(tests))
