"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [
    {
        "ops": [
            0,
            0,
            0,
            1,
            1,
            1
        ],
        "priority": [
            1,
            3,
            3
        ],
        "jobId": [
            1,
            5,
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
        "priority": [
            2,
            5
        ],
        "jobId": [
            1,
            2
        ]
    },
    {
        "ops": [
            0,
            0,
            1
        ],
        "priority": [
            5,
            5
        ],
        "jobId": [
            9,
            8
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            1
        ],
        "priority": [
            1,
            2,
            3
        ],
        "jobId": [
            7,
            6,
            5
        ]
    },
    {
        "ops": [
            1,
            1,
            0,
            1
        ],
        "priority": [
            10
        ],
        "jobId": [
            1
        ]
    },
    {
        "ops": [
            0,
            0,
            0,
            1,
            1,
            1,
            1
        ],
        "priority": [
            1,
            1,
            1
        ],
        "jobId": [
            3,
            1,
            2
        ]
    },
    {
        "ops": [
            0,
            1,
            0,
            0,
            1,
            1
        ],
        "priority": [
            1,
            2,
            2
        ],
        "jobId": [
            1,
            2,
            3
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            1
        ],
        "priority": [
            4,
            4
        ],
        "jobId": [
            100,
            99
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
        "priority": [
            5,
            1,
            5,
            1
        ],
        "jobId": [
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
            1,
            0,
            1
        ],
        "priority": [
            3,
            2,
            1
        ],
        "jobId": [
            5,
            6,
            7
        ]
    },
    {
        "ops": [
            0,
            0,
            1,
            1,
            1
        ],
        "priority": [
            10,
            9
        ],
        "jobId": [
            1,
            2
        ]
    }
]
print(json.dumps(tests))
