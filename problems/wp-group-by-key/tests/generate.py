"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "keys": [
            "x"
        ],
        "vals": [
            3
        ]
    },
    {
        "keys": [
            "x",
            "z",
            "a",
            "z",
            "z",
            "z",
            "y",
            "b",
            "a",
            "a",
            "z"
        ],
        "vals": [
            8,
            0,
            8,
            2,
            8,
            4,
            0,
            1,
            5,
            8,
            3
        ]
    },
    {
        "keys": [
            "z",
            "z",
            "a"
        ],
        "vals": [
            0,
            4,
            4
        ]
    },
    {
        "keys": [
            "b",
            "x",
            "z",
            "a",
            "a",
            "y",
            "z",
            "z",
            "y"
        ],
        "vals": [
            0,
            9,
            9,
            5,
            0,
            4,
            1,
            6,
            3
        ]
    },
    {
        "keys": [
            "x",
            "x",
            "x",
            "b"
        ],
        "vals": [
            4,
            7,
            1,
            3
        ]
    },
    {
        "keys": [
            "x",
            "z",
            "z",
            "z",
            "x",
            "x",
            "b",
            "x"
        ],
        "vals": [
            6,
            8,
            7,
            4,
            2,
            0,
            8,
            4
        ]
    },
    {
        "keys": [
            "b",
            "z",
            "z",
            "y",
            "x",
            "a",
            "x",
            "a",
            "y"
        ],
        "vals": [
            3,
            5,
            2,
            1,
            0,
            8,
            0,
            5,
            7
        ]
    },
    {
        "keys": [
            "y",
            "z"
        ],
        "vals": [
            4,
            2
        ]
    },
    {
        "keys": [
            "b",
            "x",
            "a",
            "x"
        ],
        "vals": [
            7,
            0,
            2,
            1
        ]
    },
    {
        "keys": [
            "a",
            "b",
            "z",
            "x",
            "z",
            "z",
            "x",
            "a",
            "a"
        ],
        "vals": [
            7,
            4,
            4,
            5,
            7,
            8,
            4,
            6,
            3
        ]
    },
    {
        "keys": [
            "y",
            "b",
            "y",
            "x",
            "a",
            "b",
            "z",
            "b",
            "y",
            "z"
        ],
        "vals": [
            6,
            5,
            6,
            3,
            5,
            3,
            1,
            7,
            6,
            3
        ]
    },
    {
        "keys": [
            "b",
            "x",
            "y",
            "y",
            "a",
            "a",
            "y",
            "a",
            "y",
            "a",
            "x"
        ],
        "vals": [
            1,
            1,
            0,
            5,
            9,
            3,
            2,
            9,
            7,
            0,
            5
        ]
    }
]
print(json.dumps(tests))
