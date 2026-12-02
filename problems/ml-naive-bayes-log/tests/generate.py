"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

tests = [
    {
        "logPriors": [
            -2,
            8,
            0,
            0
        ],
        "logLikelihoods": [
            [
                -4,
                0,
                -1,
                -5
            ],
            [
                -3,
                -1,
                0,
                -4
            ],
            [
                4,
                -3,
                -4,
                -5
            ],
            [
                5,
                -4,
                -3,
                2
            ]
        ],
        "features": [
            1,
            3
        ]
    },
    {
        "logPriors": [
            -3,
            10
        ],
        "logLikelihoods": [
            [
                3,
                4,
                4
            ],
            [
                1,
                -4,
                -3
            ]
        ],
        "features": [
            1,
            2
        ]
    },
    {
        "logPriors": [
            -5,
            -10
        ],
        "logLikelihoods": [
            [
                5,
                -2,
                5,
                5,
                -2,
                0
            ],
            [
                4,
                -3,
                0,
                -3,
                4,
                1
            ]
        ],
        "features": [
            1,
            2
        ]
    },
    {
        "logPriors": [
            5,
            7,
            5
        ],
        "logLikelihoods": [
            [
                2,
                3,
                -5,
                0,
                -4
            ],
            [
                -5,
                3,
                4,
                5,
                0
            ],
            [
                -5,
                -2,
                0,
                -5,
                2
            ]
        ],
        "features": [
            0,
            3,
            4
        ]
    },
    {
        "logPriors": [
            -9,
            5
        ],
        "logLikelihoods": [
            [
                -1,
                5,
                3,
                3,
                0
            ],
            [
                1,
                -3,
                2,
                -4,
                0
            ]
        ],
        "features": [
            0,
            2
        ]
    },
    {
        "logPriors": [
            1,
            2
        ],
        "logLikelihoods": [
            [
                -4,
                4,
                2,
                5
            ],
            [
                -5,
                -1,
                2,
                -4
            ]
        ],
        "features": [
            2,
            3
        ]
    },
    {
        "logPriors": [
            -6,
            -4,
            6
        ],
        "logLikelihoods": [
            [
                -4,
                0,
                3,
                4,
                3,
                -3
            ],
            [
                -4,
                -5,
                4,
                0,
                2,
                -5
            ],
            [
                -4,
                -3,
                -5,
                -5,
                -5,
                -3
            ]
        ],
        "features": [
            5
        ]
    },
    {
        "logPriors": [
            -8,
            -9
        ],
        "logLikelihoods": [
            [
                -5,
                0,
                1,
                1,
                -5
            ],
            [
                -3,
                0,
                4,
                -1,
                -3
            ]
        ],
        "features": [
            2,
            3,
            4
        ]
    },
    {
        "logPriors": [
            9,
            5
        ],
        "logLikelihoods": [
            [
                -4,
                -1,
                4,
                2,
                -2,
                1
            ],
            [
                -5,
                -4,
                -2,
                -5,
                4,
                -4
            ]
        ],
        "features": [
            0
        ]
    },
    {
        "logPriors": [
            -10,
            4,
            5
        ],
        "logLikelihoods": [
            [
                2,
                -1,
                2,
                0,
                -2,
                2
            ],
            [
                -2,
                -5,
                2,
                -4,
                -5,
                0
            ],
            [
                -2,
                4,
                4,
                -5,
                4,
                -5
            ]
        ],
        "features": [
            2,
            3
        ]
    },
    {
        "logPriors": [
            5,
            5,
            -6,
            6
        ],
        "logLikelihoods": [
            [
                -5,
                2,
                -1
            ],
            [
                -2,
                -1,
                -1
            ],
            [
                0,
                4,
                2
            ],
            [
                -3,
                -1,
                4
            ]
        ],
        "features": [
            0,
            1,
            2
        ]
    },
    {
        "logPriors": [
            -2,
            1,
            -5
        ],
        "logLikelihoods": [
            [
                -1,
                5,
                1,
                2,
                1,
                3
            ],
            [
                3,
                3,
                2,
                -2,
                3,
                -4
            ],
            [
                5,
                1,
                -4,
                -4,
                -1,
                3
            ]
        ],
        "features": [
            2
        ]
    }
]
print(json.dumps(tests))
