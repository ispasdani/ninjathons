"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "nums": [
            3,
            10,
            5,
            25,
            2,
            8
        ]
    },
    {
        "nums": [
            0,
            1
        ]
    },
    {
        "nums": [
            1,
            2,
            3,
            4
        ]
    },
    {
        "nums": [
            5,
            5
        ]
    },
    {
        "nums": [
            126,
            20,
            172,
            73,
            130,
            50,
            143,
            59,
            134,
            160,
            181,
            139,
            193,
            194,
            8,
            27,
            2,
            60,
            29,
            189
        ]
    },
    {
        "nums": [
            131,
            236,
            294,
            218,
            188,
            448,
            111,
            2,
            43,
            83,
            255,
            68,
            108,
            65,
            85,
            484,
            374,
            331,
            234,
            30,
            14,
            341,
            49,
            364,
            223,
            32,
            93,
            487,
            139,
            63
        ]
    },
    {
        "nums": [
            7,
            9,
            12,
            15
        ]
    },
    {
        "nums": [
            0,
            0,
            1
        ]
    },
    {
        "nums": [
            49,
            62,
            29,
            20,
            45,
            4,
            65,
            63,
            0,
            80,
            87,
            31,
            83,
            26,
            12
        ]
    },
    {
        "nums": [
            255,
            128,
            64
        ]
    },
    {
        "nums": [
            1008,
            330,
            3365,
            4064,
            1389,
            331,
            3496,
            2877,
            959,
            2710,
            310,
            2527,
            2403,
            3954,
            1515,
            4072,
            1262,
            374,
            1061,
            915,
            3799,
            275,
            870,
            4046,
            1879
        ]
    }
]
print(json.dumps(tests))
