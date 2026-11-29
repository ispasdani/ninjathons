"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "board": [
            "AB",
            "CD"
        ],
        "word": "AC"
    },
    {
        "board": [
            "AAA"
        ],
        "word": "AAAA"
    },
    {
        "board": [
            "ABCE",
            "SFCS",
            "ADEE"
        ],
        "word": "ABCCED"
    },
    {
        "board": [
            "AB"
        ],
        "word": "BA"
    },
    {
        "board": [
            "A"
        ],
        "word": "A"
    },
    {
        "board": [
            "CC",
            "EB",
            "EB"
        ],
        "word": "ECC"
    },
    {
        "board": [
            "CDED",
            "CBAA"
        ],
        "word": "B"
    },
    {
        "board": [
            "BD",
            "AA"
        ],
        "word": "DBA"
    },
    {
        "board": [
            "BBC",
            "BAE",
            "DAB"
        ],
        "word": "BBA"
    },
    {
        "board": [
            "DE",
            "CA"
        ],
        "word": "CAC"
    },
    {
        "board": [
            "BEA",
            "BAD",
            "AEA",
            "DBD"
        ],
        "word": "DB"
    }
]
print(json.dumps(tests))
