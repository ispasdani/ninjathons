"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def rand_hit_counter():
    ops = []
    times = []
    t = rng.randint(1, 50)
    for _ in range(rng.randint(4, 20)):
        if not ops or rng.random() < 0.65:
            ops.append(0)
            t += rng.randint(1, 200)
            times.append(t)
        else:
            ops.append(1)
            times.append(t)
    if 1 not in ops:
        ops.append(1)
        times.append(t)
    return {"ops": ops, "times": times}

tests = [
    {
        "ops": [
            0,
            0,
            0,
            1
        ],
        "times": [
            1,
            2,
            3,
            4
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1
        ],
        "times": [
            100,
            200,
            300,
            400
        ]
    },
    {
        "ops": [
            0,
            0,
            1
        ],
        "times": [
            1,
            301,
            301
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            0,
            1
        ],
        "times": [
            1,
            1,
            50,
            100,
            100
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            0,
            1
        ],
        "times": [
            205,
            279,
            423,
            584,
            724,
            724
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            0,
            1
        ],
        "times": [
            77,
            107,
            173,
            283,
            339,
            339
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            0,
            1
        ],
        "times": [
            43,
            98,
            286,
            302,
            327,
            327
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            1,
            0,
            0,
            1,
            0
        ],
        "times": [
            75,
            200,
            292,
            423,
            423,
            599,
            653,
            653,
            664
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            1
        ],
        "times": [
            5,
            10,
            15,
            20,
            20
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            1,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            0,
            1
        ],
        "times": [
            227,
            227,
            337,
            337,
            427,
            427,
            512,
            591,
            639,
            679,
            691,
            720,
            856,
            1021,
            1099,
            1238,
            1238,
            1255,
            1255
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1
        ],
        "times": [
            158,
            214,
            241,
            372,
            392,
            439,
            543,
            543
        ]
    }
]
print(json.dumps(tests))
