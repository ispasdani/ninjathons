"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "tokens": [
            "a",
            "fast",
            "a",
            "the",
            "fast"
        ],
        "vocab": [
            "the",
            "fast",
            "a"
        ]
    },
    {
        "tokens": [
            "ran",
            "ran",
            "fast",
            "dog",
            "cat",
            "dog",
            "fast",
            "fast",
            "a",
            "fast",
            "fast"
        ],
        "vocab": [
            "fast",
            "cat",
            "ran",
            "a",
            "on",
            "dog"
        ]
    },
    {
        "tokens": [
            "a",
            "cat",
            "cat",
            "cat",
            "cat",
            "a",
            "cat",
            "a",
            "tree",
            "a",
            "cat",
            "a"
        ],
        "vocab": [
            "cat",
            "tree",
            "a"
        ]
    },
    {
        "tokens": [
            "mat",
            "mat",
            "mat",
            "sat",
            "mat",
            "sat",
            "tree",
            "a",
            "mat",
            "sat",
            "tree"
        ],
        "vocab": [
            "tree",
            "a",
            "mat",
            "sat"
        ]
    },
    {
        "tokens": [
            "tree"
        ],
        "vocab": [
            "tree",
            "fast",
            "ran",
            "the",
            "a",
            "cat"
        ]
    },
    {
        "tokens": [
            "ran",
            "sat",
            "fast",
            "fast",
            "sat",
            "sat",
            "ran",
            "ran",
            "fast",
            "ran",
            "sat",
            "ran"
        ],
        "vocab": [
            "ran",
            "fast",
            "sat"
        ]
    },
    {
        "tokens": [
            "a",
            "sat",
            "sat",
            "fast",
            "fast",
            "sat",
            "sat",
            "a",
            "sat"
        ],
        "vocab": [
            "on",
            "sat",
            "fast",
            "a"
        ]
    },
    {
        "tokens": [
            "tree",
            "on",
            "the",
            "the",
            "mat",
            "on",
            "on",
            "tree",
            "the",
            "on"
        ],
        "vocab": [
            "mat",
            "ran",
            "the",
            "tree",
            "on"
        ]
    },
    {
        "tokens": [
            "fast",
            "ran",
            "ran",
            "ran"
        ],
        "vocab": [
            "fast",
            "ran",
            "sat"
        ]
    },
    {
        "tokens": [
            "a",
            "the",
            "a",
            "tree",
            "ran",
            "tree",
            "tree",
            "ran",
            "ran"
        ],
        "vocab": [
            "the",
            "tree",
            "dog",
            "ran",
            "a"
        ]
    },
    {
        "tokens": [
            "fast",
            "dog",
            "the",
            "dog",
            "ran"
        ],
        "vocab": [
            "fast",
            "ran",
            "the",
            "dog"
        ]
    },
    {
        "tokens": [
            "fast",
            "sat",
            "ran",
            "ran"
        ],
        "vocab": [
            "sat",
            "dog",
            "ran",
            "a",
            "fast"
        ]
    }
]
print(json.dumps(tests))
