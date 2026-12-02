"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "docTokens": [
            "tree",
            "tree",
            "sat",
            "the"
        ],
        "df": [
            5,
            5,
            1,
            2,
            3,
            3,
            0
        ],
        "nDocs": 20,
        "vocab": [
            "tree",
            "ran",
            "fast",
            "the",
            "mat",
            "cat",
            "sat"
        ]
    },
    {
        "docTokens": [
            "sat",
            "sat",
            "ran",
            "mat",
            "sat"
        ],
        "df": [
            0,
            0,
            5,
            0,
            0,
            5
        ],
        "nDocs": 8,
        "vocab": [
            "a",
            "fast",
            "the",
            "mat",
            "ran",
            "sat"
        ]
    },
    {
        "docTokens": [
            "cat",
            "dog",
            "on",
            "dog",
            "sat",
            "cat",
            "on"
        ],
        "df": [
            5,
            0,
            1,
            2
        ],
        "nDocs": 8,
        "vocab": [
            "dog",
            "on",
            "sat",
            "cat"
        ]
    },
    {
        "docTokens": [
            "cat",
            "sat",
            "tree",
            "tree",
            "dog",
            "tree",
            "cat",
            "cat",
            "cat",
            "a"
        ],
        "df": [
            1,
            0,
            0,
            2,
            0,
            0
        ],
        "nDocs": 29,
        "vocab": [
            "on",
            "dog",
            "sat",
            "cat",
            "tree",
            "a"
        ]
    },
    {
        "docTokens": [
            "fast",
            "dog",
            "cat"
        ],
        "df": [
            3,
            2,
            0,
            0,
            1
        ],
        "nDocs": 17,
        "vocab": [
            "mat",
            "cat",
            "dog",
            "fast",
            "sat"
        ]
    },
    {
        "docTokens": [
            "a",
            "dog",
            "a",
            "on",
            "the",
            "a",
            "on",
            "ran",
            "ran",
            "dog"
        ],
        "df": [
            1,
            5,
            1,
            5,
            1
        ],
        "nDocs": 29,
        "vocab": [
            "on",
            "the",
            "ran",
            "a",
            "dog"
        ]
    },
    {
        "docTokens": [
            "dog"
        ],
        "df": [
            2,
            2,
            4,
            5,
            3
        ],
        "nDocs": 28,
        "vocab": [
            "the",
            "mat",
            "on",
            "dog",
            "fast"
        ]
    },
    {
        "docTokens": [
            "fast",
            "a",
            "a",
            "tree",
            "sat",
            "a",
            "dog"
        ],
        "df": [
            5,
            4,
            4,
            0,
            0,
            1,
            5
        ],
        "nDocs": 15,
        "vocab": [
            "a",
            "the",
            "fast",
            "tree",
            "dog",
            "sat",
            "ran"
        ]
    },
    {
        "docTokens": [
            "the",
            "on",
            "a",
            "a",
            "sat"
        ],
        "df": [
            5,
            1,
            2,
            3
        ],
        "nDocs": 26,
        "vocab": [
            "on",
            "sat",
            "a",
            "the"
        ]
    },
    {
        "docTokens": [
            "a",
            "a",
            "dog",
            "a",
            "a",
            "dog",
            "on",
            "on",
            "a",
            "ran"
        ],
        "df": [
            0,
            2,
            4,
            2,
            5,
            5,
            1
        ],
        "nDocs": 24,
        "vocab": [
            "cat",
            "tree",
            "dog",
            "mat",
            "ran",
            "a",
            "on"
        ]
    },
    {
        "docTokens": [
            "a",
            "mat",
            "a",
            "mat",
            "a",
            "mat",
            "fast",
            "ran"
        ],
        "df": [
            1,
            0,
            1,
            0,
            3,
            4,
            0
        ],
        "nDocs": 25,
        "vocab": [
            "fast",
            "dog",
            "mat",
            "a",
            "on",
            "ran",
            "the"
        ]
    },
    {
        "docTokens": [
            "ran",
            "ran",
            "sat",
            "ran",
            "ran"
        ],
        "df": [
            0,
            5,
            5,
            4
        ],
        "nDocs": 15,
        "vocab": [
            "sat",
            "a",
            "fast",
            "ran"
        ]
    }
]
print(json.dumps(tests))
