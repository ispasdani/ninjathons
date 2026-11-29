"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def rand_freq_stack():
    vals = [rng.randint(1, 20) for _ in range(rng.randint(5, 15))]
    pops = rng.randint(1, max(1, len(vals) // 2))
    ops = [0] * len(vals) + [1] * pops
    rng.shuffle(ops)
    stack = []
    vi = 0
    safe_ops = []
    for op in ops:
        if op == 0 and vi < len(vals):
            safe_ops.append(0)
            stack.append(vals[vi])
            vi += 1
        elif op == 1 and stack:
            safe_ops.append(1)
            stack.pop()
    return {"ops": safe_ops, "vals": vals[:vi]}

tests = [
    {
        "ops": [
            0,
            0,
            0,
            1,
            1
        ],
        "vals": [
            5,
            7,
            5
        ]
    },
    {
        "ops": [
            0,
            0,
            1
        ],
        "vals": [
            1,
            1
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            1,
            1
        ],
        "vals": [
            2,
            2,
            3,
            2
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
            0,
            0,
            0,
            0,
            0
        ],
        "vals": [
            3,
            10,
            10,
            17,
            7,
            18,
            8,
            17,
            17,
            18,
            2,
            4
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
            0
        ],
        "vals": [
            7,
            5,
            6,
            15,
            2,
            1,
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
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            0
        ],
        "vals": [
            8,
            2,
            17,
            16,
            1,
            8,
            7,
            4,
            4,
            2
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1
        ],
        "vals": [
            9,
            9,
            8
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            0,
            0,
            0,
            1,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            0
        ],
        "vals": [
            6,
            19,
            16,
            5,
            18,
            2,
            5,
            4,
            15,
            2,
            17,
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
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ],
        "vals": [
            9,
            4,
            20,
            17,
            19,
            3,
            14,
            6,
            1,
            13,
            1,
            15,
            4,
            12
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            1,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            1
        ],
        "vals": [
            12,
            2,
            10,
            14,
            3,
            7,
            15,
            3,
            19,
            18,
            17,
            20,
            3,
            13,
            10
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
            0,
            0,
            0,
            0,
            1,
            0
        ],
        "vals": [
            2,
            18,
            14,
            1,
            9,
            10,
            18,
            18,
            15,
            17,
            17
        ]
    }
]
print(json.dumps(tests))
