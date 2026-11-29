"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)


def rand_delete_middle():
    vals = [rng.randint(1, 99) for _ in range(rng.randint(3, 10))]
    stack = []
    vi = 0
    safe_ops = []
    for _ in range(rng.randint(5, 20)):
        op = rng.choice([0, 1, 2, 3])
        if op == 0 and vi < len(vals):
            safe_ops.append(0)
            stack.append(vals[vi])
            vi += 1
        elif op == 1 and stack:
            safe_ops.append(1)
            stack.pop()
        elif op == 2 and stack:
            safe_ops.append(2)
            stack.pop(len(stack) // 2)
        elif op == 3 and stack:
            safe_ops.append(3)
    return {"ops": safe_ops, "vals": vals[:vi]}

tests = [
    {
        "ops": [
            0,
            0,
            0,
            2,
            3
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
            0,
            0,
            2,
            1
        ],
        "vals": [
            10,
            20,
            30,
            40,
            50
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            2,
            0,
            3
        ],
        "vals": [
            1,
            2,
            99
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            0,
            0,
            2
        ],
        "vals": [
            11,
            87,
            37,
            37
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            3,
            0,
            1,
            2
        ],
        "vals": [
            74,
            55,
            48,
            28
        ]
    },
    {
        "ops": [
            0,
            3,
            0,
            1,
            1,
            0,
            0,
            3,
            3,
            1,
            3,
            2
        ],
        "vals": [
            50,
            63,
            30,
            21
        ]
    },
    {
        "ops": [
            0,
            0,
            2,
            3
        ],
        "vals": [
            7,
            8
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            3,
            0,
            0,
            3,
            1,
            3
        ],
        "vals": [
            75,
            5,
            40,
            38
        ]
    },
    {
        "ops": [
            0,
            0,
            3,
            1
        ],
        "vals": [
            19,
            70
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            2,
            2,
            3
        ],
        "vals": [
            1,
            2,
            3,
            4,
            5
        ]
    },
    {
        "ops": [
            0,
            3,
            0,
            3,
            1,
            2
        ],
        "vals": [
            52,
            2
        ]
    }
]
print(json.dumps(tests))
