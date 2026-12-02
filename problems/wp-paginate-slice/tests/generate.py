"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "items": [
            37,
            27,
            22,
            92,
            55,
            45,
            0,
            24
        ],
        "page": 4,
        "pageSize": 4
    },
    {
        "items": [
            54,
            39,
            22,
            18,
            71,
            26,
            99,
            97,
            72,
            36,
            56,
            20,
            84,
            45,
            75,
            30
        ],
        "page": 5,
        "pageSize": 5
    },
    {
        "items": [
            29,
            71,
            22,
            74,
            29,
            87,
            67,
            87,
            11,
            4,
            95,
            4
        ],
        "page": 3,
        "pageSize": 4
    },
    {
        "items": [],
        "page": 5,
        "pageSize": 3
    },
    {
        "items": [
            53,
            80,
            98,
            40,
            31,
            44
        ],
        "page": 2,
        "pageSize": 2
    },
    {
        "items": [
            83,
            2
        ],
        "page": 1,
        "pageSize": 4
    },
    {
        "items": [
            31,
            62,
            92,
            48,
            55,
            77,
            68,
            50
        ],
        "page": 5,
        "pageSize": 1
    },
    {
        "items": [],
        "page": 2,
        "pageSize": 2
    },
    {
        "items": [
            89,
            78,
            17,
            12,
            27,
            69,
            6,
            38,
            71,
            14,
            57,
            88,
            94,
            36
        ],
        "page": 3,
        "pageSize": 4
    },
    {
        "items": [
            18,
            24,
            71,
            10,
            19,
            66,
            80
        ],
        "page": 2,
        "pageSize": 1
    },
    {
        "items": [
            23,
            95,
            89,
            91,
            38
        ],
        "page": 5,
        "pageSize": 4
    },
    {
        "items": [
            96,
            47,
            45,
            47,
            15,
            17,
            38,
            54,
            95,
            47
        ],
        "page": 1,
        "pageSize": 1
    }
]
print(json.dumps(tests))
