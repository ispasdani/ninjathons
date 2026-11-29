"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def rand_min_stack():
    vals = [rng.randint(-50, 50) for _ in range(rng.randint(3, 15))]
    ops = [0] * len(vals)
    for _ in range(rng.randint(0, len(vals) + 5)):
        ops.append(rng.choice([0, 1, 2, 3]))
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
        elif op == 2 and stack:
            safe_ops.append(2)
        elif op == 3 and stack:
            safe_ops.append(3)
    if not any(o in (2, 3) for o in safe_ops) and stack:
        safe_ops.extend([3, 2])
    return {"ops": safe_ops, "vals": vals[:vi]}

tests = [
    {
        "ops": [
            0,
            0,
            0,
            3,
            2,
            1,
            3
        ],
        "vals": [
            2,
            0,
            3
        ]
    },
    {"ops": [0, 0, 0, 2, 3], "vals": [3, 1, 2]},
    {
        "ops": [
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
            3,
            2
        ],
        "vals": [
            -40,
            36,
            -14,
            -14,
            15,
            -25,
            50,
            21,
            -21,
            17
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            3,
            3,
            2,
            1
        ],
        "vals": [
            -20,
            -36,
            -40
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            1,
            3,
            2
        ],
        "vals": [
            -40,
            -30,
            13
        ]
    },
    {
        "ops": [
            0,
            0,
            3,
            1,
            0,
            2
        ],
        "vals": [
            1,
            2,
            5
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            0,
            3,
            1,
            2,
            3,
            3,
            1,
            1
        ],
        "vals": [
            43,
            32,
            8,
            -43,
            -47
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
            0,
            1,
            3,
            3,
            1,
            3,
            2
        ],
        "vals": [
            -21,
            -46,
            15,
            13,
            -50,
            30,
            37,
            -19
        ]
    },
    {
        "ops": [
            0,
            3,
            0,
            3,
            2
        ],
        "vals": [
            4,
            1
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
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            3,
            3,
            1,
            3,
            2,
            1,
            3,
            3
        ],
        "vals": [
            -36,
            17,
            39,
            -8,
            24,
            -46,
            -11,
            -13,
            11,
            -27,
            22,
            13,
            -31
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            0,
            0,
            3,
            1,
            3,
            3
        ],
        "vals": [
            -23,
            28,
            -18,
            -37,
            29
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
            0,
            3,
            1,
            3,
            3,
            3,
            2,
            2,
            3,
            1,
            3
        ],
        "vals": [
            -36,
            10,
            29,
            -42,
            38,
            5,
            -29,
            -9
        ]
    }
]
print(json.dumps(tests))
