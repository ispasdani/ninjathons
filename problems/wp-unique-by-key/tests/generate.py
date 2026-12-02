"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "keys": [
            "k",
            "a",
            "n",
            "m",
            "m",
            "k"
        ],
        "vals": [
            2,
            5,
            -1,
            4,
            1,
            -5
        ]
    },
    {
        "keys": [
            "p",
            "n",
            "n",
            "c",
            "k",
            "c",
            "p",
            "b",
            "p",
            "n"
        ],
        "vals": [
            -1,
            -2,
            -2,
            2,
            4,
            4,
            2,
            -4,
            4,
            1
        ]
    },
    {
        "keys": [
            "k",
            "b",
            "p",
            "m",
            "c"
        ],
        "vals": [
            5,
            0,
            0,
            2,
            1
        ]
    },
    {
        "keys": [
            "a",
            "m",
            "b",
            "k",
            "k",
            "b",
            "p"
        ],
        "vals": [
            -5,
            0,
            0,
            5,
            -2,
            -2,
            1
        ]
    },
    {
        "keys": [
            "m",
            "p"
        ],
        "vals": [
            2,
            -4
        ]
    },
    {
        "keys": [
            "a",
            "b"
        ],
        "vals": [
            5,
            -4
        ]
    },
    {
        "keys": [
            "b",
            "b",
            "a",
            "k",
            "c",
            "n",
            "n",
            "k"
        ],
        "vals": [
            2,
            -5,
            -2,
            2,
            -5,
            5,
            1,
            -3
        ]
    },
    {
        "keys": [
            "n",
            "n"
        ],
        "vals": [
            -4,
            4
        ]
    },
    {
        "keys": [
            "k",
            "c",
            "m",
            "m",
            "k",
            "a",
            "a",
            "c",
            "k",
            "k"
        ],
        "vals": [
            1,
            3,
            -2,
            4,
            -4,
            4,
            -5,
            5,
            -1,
            1
        ]
    },
    {
        "keys": [],
        "vals": []
    },
    {
        "keys": [
            "p",
            "m",
            "b",
            "b",
            "c",
            "c",
            "n",
            "c"
        ],
        "vals": [
            -2,
            4,
            3,
            0,
            -2,
            3,
            -1,
            -5
        ]
    },
    {
        "keys": [
            "m",
            "a",
            "a",
            "c",
            "a",
            "b"
        ],
        "vals": [
            3,
            -4,
            -3,
            -1,
            -2,
            0
        ]
    }
]
print(json.dumps(tests))
