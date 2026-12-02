"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "n": 1951728
    },
    {
        "n": 1038194
    },
    {
        "n": 7097422
    },
    {
        "n": 237215
    },
    {
        "n": 1878610
    },
    {
        "n": 1630297
    },
    {
        "n": 2009104
    },
    {
        "n": 1252051
    },
    {
        "n": 5492616
    },
    {
        "n": 3563640
    },
    {
        "n": 3806541
    },
    {
        "n": 2141717
    }
]
print(json.dumps(tests))
