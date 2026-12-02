"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "yTrue": [
            0,
            3,
            2,
            3,
            2,
            4,
            4,
            2,
            4,
            0,
            2,
            3,
            4,
            0
        ],
        "yPred": [
            1,
            0,
            1,
            0,
            2,
            4,
            0,
            3,
            3,
            1,
            2,
            1,
            3,
            1
        ],
        "nClasses": 5
    },
    {
        "yTrue": [
            3,
            0,
            0,
            2,
            0,
            3,
            2,
            3,
            0,
            3,
            3,
            0
        ],
        "yPred": [
            1,
            2,
            3,
            2,
            3,
            0,
            3,
            1,
            2,
            1,
            3,
            0
        ],
        "nClasses": 4
    },
    {
        "yTrue": [
            4,
            1,
            3,
            2,
            0,
            1,
            3,
            1,
            1,
            3,
            1,
            0,
            1,
            0,
            2,
            0,
            3,
            4,
            2,
            4,
            2,
            3,
            4,
            1,
            1,
            0
        ],
        "yPred": [
            1,
            1,
            1,
            0,
            4,
            2,
            0,
            2,
            4,
            1,
            4,
            1,
            3,
            4,
            3,
            2,
            2,
            4,
            0,
            2,
            2,
            0,
            4,
            2,
            2,
            4
        ],
        "nClasses": 5
    },
    {
        "yTrue": [
            2,
            2,
            0,
            0,
            2,
            3,
            1,
            1,
            2,
            0,
            3,
            1,
            1,
            0,
            2,
            1,
            3,
            1,
            0,
            0,
            3,
            3,
            3
        ],
        "yPred": [
            1,
            3,
            2,
            2,
            1,
            0,
            1,
            2,
            2,
            1,
            0,
            0,
            0,
            0,
            3,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            2
        ],
        "nClasses": 4
    },
    {
        "yTrue": [
            3,
            1,
            1,
            3
        ],
        "yPred": [
            0,
            4,
            1,
            3
        ],
        "nClasses": 5
    },
    {
        "yTrue": [
            2,
            2,
            2,
            2,
            0,
            2
        ],
        "yPred": [
            3,
            1,
            3,
            1,
            3,
            3
        ],
        "nClasses": 4
    },
    {
        "yTrue": [
            1,
            1,
            0,
            0,
            2,
            3
        ],
        "yPred": [
            3,
            3,
            1,
            2,
            2,
            1
        ],
        "nClasses": 4
    },
    {
        "yTrue": [
            2,
            0,
            2,
            0,
            4,
            3,
            4,
            1,
            0,
            2,
            2
        ],
        "yPred": [
            2,
            2,
            3,
            0,
            4,
            0,
            2,
            1,
            3,
            3,
            2
        ],
        "nClasses": 5
    },
    {
        "yTrue": [
            0,
            1,
            1,
            1,
            0,
            1,
            1,
            1
        ],
        "yPred": [
            0,
            0,
            0,
            0,
            1,
            1,
            1,
            0
        ],
        "nClasses": 2
    },
    {
        "yTrue": [
            2,
            2,
            1,
            1,
            0,
            1,
            1,
            0,
            0
        ],
        "yPred": [
            2,
            1,
            1,
            2,
            0,
            2,
            2,
            0,
            0
        ],
        "nClasses": 3
    },
    {
        "yTrue": [
            0,
            0,
            1,
            1,
            0,
            1,
            0,
            0,
            0,
            1,
            0,
            0,
            1,
            1,
            1,
            0,
            1,
            0,
            0,
            0,
            0,
            1
        ],
        "yPred": [
            0,
            1,
            0,
            1,
            1,
            1,
            0,
            1,
            1,
            1,
            1,
            1,
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            1,
            0,
            1
        ],
        "nClasses": 2
    },
    {
        "yTrue": [
            0,
            0
        ],
        "yPred": [
            1,
            0
        ],
        "nClasses": 2
    }
]
print(json.dumps(tests))
