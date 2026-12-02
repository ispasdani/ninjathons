"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "header": "a=5; b=8; c=0; a=9; a=2"
    },
    {
        "header": "c=3; c=4"
    },
    {
        "header": "b=8; c=5; b=5; b=5"
    },
    {
        "header": "c=0; a=3"
    },
    {
        "header": "c=8; a=4; c=9"
    },
    {
        "header": "a=3; b=8; c=0"
    },
    {
        "header": ""
    },
    {
        "header": "c=2"
    },
    {
        "header": "c=6; a=7; a=9; a=2; b=7"
    },
    {
        "header": "c=2; b=7; c=2"
    },
    {
        "header": "b=2; b=1; a=6; c=1"
    },
    {
        "header": "c=9; a=1"
    }
]
print(json.dumps(tests))
