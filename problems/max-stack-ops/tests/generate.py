"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def rand_max_stack():
    vals = [rng.randint(1, 50) for _ in range(rng.randint(3, 12))]
    stack = []
    vi = 0
    safe_ops = []
    for _ in range(rng.randint(6, 25)):
        op = rng.choice([0, 1, 2, 3, 4])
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
        elif op == 4 and stack:
            safe_ops.append(4)
            stack.pop()
    if stack and not any(o in (2, 3, 4) for o in safe_ops):
        safe_ops.append(3)
    return {"ops": safe_ops, "vals": vals[:vi]}

tests = [
    {
        "ops": [
            0,
            0,
            3,
            4
        ],
        "vals": [
            5,
            1
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            3,
            4,
            2
        ],
        "vals": [
            2,
            5,
            5
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            3
        ],
        "vals": [
            3,
            7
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
            2,
            3,
            4,
            3,
            2,
            1,
            0,
            0,
            1,
            3,
            1,
            1,
            1
        ],
        "vals": [
            6,
            44,
            19,
            19,
            33,
            13,
            36
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            3,
            3,
            1,
            0,
            4
        ],
        "vals": [
            2,
            43,
            7
        ]
    },
    {
        "ops": [
            0,
            2,
            2,
            3,
            1
        ],
        "vals": [
            32
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            4,
            3
        ],
        "vals": [
            1,
            3,
            2
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            3,
            4,
            4,
            0,
            3,
            1
        ],
        "vals": [
            10,
            36,
            3,
            9
        ]
    },
    {
        "ops": [
            0,
            3,
            0,
            3,
            0,
            2
        ],
        "vals": [
            40,
            17,
            7
        ]
    },
    {
        "ops": [
            0,
            3,
            3,
            4,
            0,
            2,
            3,
            0,
            1,
            3
        ],
        "vals": [
            31,
            40,
            5
        ]
    },
    {
        "ops": [
            0,
            3,
            1
        ],
        "vals": [
            38
        ]
    }
]
print(json.dumps(tests))
