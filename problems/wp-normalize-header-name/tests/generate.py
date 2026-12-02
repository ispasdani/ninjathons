"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "name": "Host"
    },
    {
        "name": "Accept"
    },
    {
        "name": "Host"
    },
    {
        "name": "Host"
    },
    {
        "name": "Accept"
    },
    {
        "name": "Host"
    },
    {
        "name": "Host"
    },
    {
        "name": "Host"
    },
    {
        "name": "ETag"
    },
    {
        "name": "ETag"
    },
    {
        "name": "Accept"
    },
    {
        "name": "Cache-Control"
    }
]
print(json.dumps(tests))
