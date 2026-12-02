"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "header": "text/plain"
    },
    {
        "header": "text/plain"
    },
    {
        "header": "TEXT/HTML; CHARSET=ISO-8859-1"
    },
    {
        "header": "application/json; charset=utf-8"
    },
    {
        "header": "text/plain"
    },
    {
        "header": "TEXT/HTML; CHARSET=ISO-8859-1"
    },
    {
        "header": "TEXT/HTML; CHARSET=ISO-8859-1"
    },
    {
        "header": "application/json; charset=utf-8"
    },
    {
        "header": "TEXT/HTML; CHARSET=ISO-8859-1"
    },
    {
        "header": "application/json; charset=utf-8"
    },
    {
        "header": "text/plain"
    },
    {
        "header": "application/json; charset=utf-8"
    }
]
print(json.dumps(tests))
