"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "aKeys": [
            "w",
            "c",
            "d"
        ],
        "aVals": [
            7,
            7,
            -6
        ],
        "bKeys": [],
        "bVals": []
    },
    {
        "aKeys": [
            "b",
            "w",
            "b",
            "a",
            "y"
        ],
        "aVals": [
            6,
            -5,
            7,
            -4,
            -3
        ],
        "bKeys": [
            "w",
            "b",
            "b",
            "y"
        ],
        "bVals": [
            4,
            -8,
            -9,
            -8
        ]
    },
    {
        "aKeys": [
            "a",
            "a",
            "w",
            "b",
            "y"
        ],
        "aVals": [
            -3,
            -5,
            -4,
            4,
            5
        ],
        "bKeys": [
            "b",
            "a",
            "y"
        ],
        "bVals": [
            7,
            -8,
            1
        ]
    },
    {
        "aKeys": [
            "c",
            "d",
            "z",
            "a",
            "z"
        ],
        "aVals": [
            -1,
            -7,
            -2,
            8,
            7
        ],
        "bKeys": [],
        "bVals": []
    },
    {
        "aKeys": [
            "a",
            "z",
            "w"
        ],
        "aVals": [
            -1,
            -2,
            -6
        ],
        "bKeys": [
            "a",
            "a",
            "x",
            "y"
        ],
        "bVals": [
            -8,
            3,
            -1,
            -1
        ]
    },
    {
        "aKeys": [
            "d",
            "b",
            "w"
        ],
        "aVals": [
            3,
            1,
            2
        ],
        "bKeys": [
            "z",
            "z",
            "w",
            "y",
            "a"
        ],
        "bVals": [
            4,
            -3,
            8,
            -3,
            0
        ]
    },
    {
        "aKeys": [
            "b",
            "a",
            "b",
            "x"
        ],
        "aVals": [
            -8,
            -4,
            -6,
            0
        ],
        "bKeys": [
            "w"
        ],
        "bVals": [
            1
        ]
    },
    {
        "aKeys": [
            "d",
            "a",
            "w",
            "a",
            "b"
        ],
        "aVals": [
            1,
            -6,
            8,
            4,
            7
        ],
        "bKeys": [
            "c",
            "a",
            "z"
        ],
        "bVals": [
            2,
            9,
            -7
        ]
    },
    {
        "aKeys": [
            "b",
            "y",
            "c"
        ],
        "aVals": [
            9,
            -6,
            2
        ],
        "bKeys": [],
        "bVals": []
    },
    {
        "aKeys": [
            "a"
        ],
        "aVals": [
            -1
        ],
        "bKeys": [
            "c"
        ],
        "bVals": [
            -2
        ]
    },
    {
        "aKeys": [
            "d",
            "z",
            "y",
            "a"
        ],
        "aVals": [
            -2,
            9,
            3,
            9
        ],
        "bKeys": [
            "d"
        ],
        "bVals": [
            -2
        ]
    },
    {
        "aKeys": [
            "y"
        ],
        "aVals": [
            2
        ],
        "bKeys": [
            "x",
            "w",
            "b",
            "y"
        ],
        "bVals": [
            6,
            5,
            -3,
            8
        ]
    }
]
print(json.dumps(tests))
