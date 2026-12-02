"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "keys": [
            "d",
            "d",
            "a"
        ],
        "values": [
            "14",
            "73",
            "36"
        ]
    },
    {
        "keys": [
            "b",
            "b"
        ],
        "values": [
            "95",
            "9"
        ]
    },
    {
        "keys": [
            "a",
            "d",
            "d"
        ],
        "values": [
            "20",
            "3",
            "13"
        ]
    },
    {
        "keys": [
            "d"
        ],
        "values": [
            "40"
        ]
    },
    {
        "keys": [
            "b",
            "d",
            "c"
        ],
        "values": [
            "39",
            "50",
            "65"
        ]
    },
    {
        "keys": [
            "a"
        ],
        "values": [
            "73"
        ]
    },
    {
        "keys": [
            "c",
            "c",
            "a",
            "c",
            "a",
            "c"
        ],
        "values": [
            "81",
            "50",
            "51",
            "82",
            "91",
            "53"
        ]
    },
    {
        "keys": [],
        "values": []
    },
    {
        "keys": [
            "d",
            "c",
            "c",
            "d",
            "b"
        ],
        "values": [
            "82",
            "57",
            "0",
            "97",
            "21"
        ]
    },
    {
        "keys": [],
        "values": []
    },
    {
        "keys": [
            "c",
            "a",
            "b",
            "b",
            "d"
        ],
        "values": [
            "71",
            "3",
            "98",
            "13",
            "70"
        ]
    },
    {
        "keys": [
            "b",
            "d",
            "d",
            "b"
        ],
        "values": [
            "38",
            "32",
            "11",
            "11"
        ]
    }
]
print(json.dumps(tests))
