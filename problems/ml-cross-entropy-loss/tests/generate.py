"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "probsMilli": [
            294,
            801,
            2178,
            5922,
            801
        ],
        "classIndex": 1
    },
    {
        "probsMilli": [
            1437,
            528,
            194,
            528,
            528,
            3907,
            1437,
            1437
        ],
        "classIndex": 4
    },
    {
        "probsMilli": [
            220,
            4438,
            600,
            4438,
            81,
            220
        ],
        "classIndex": 0
    },
    {
        "probsMilli": [
            1173,
            158,
            8668
        ],
        "classIndex": 2
    },
    {
        "probsMilli": [
            2211,
            40,
            813,
            110,
            813,
            6011
        ],
        "classIndex": 4
    },
    {
        "probsMilli": [
            2574,
            17,
            2574,
            348,
            17,
            947,
            947,
            2574
        ],
        "classIndex": 5
    },
    {
        "probsMilli": [
            2689,
            7310
        ],
        "classIndex": 1
    },
    {
        "probsMilli": [
            254,
            34,
            1883,
            34,
            5121,
            693,
            93,
            1883
        ],
        "classIndex": 7
    },
    {
        "probsMilli": [
            349,
            7020,
            47,
            2582
        ],
        "classIndex": 1
    },
    {
        "probsMilli": [
            2447,
            6652,
            900
        ],
        "classIndex": 0
    },
    {
        "probsMilli": [
            2072,
            762,
            5634,
            103,
            103,
            762,
            280,
            280
        ],
        "classIndex": 5
    },
    {
        "probsMilli": [
            1861,
            92,
            92,
            5061,
            1861,
            92,
            251,
            684
        ],
        "classIndex": 5
    }
]
print(json.dumps(tests))
