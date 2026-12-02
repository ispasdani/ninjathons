"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "name": "token",
        "value": "279",
        "secure": False,
        "httpOnly": True
    },
    {
        "name": "id",
        "value": "481",
        "secure": False,
        "httpOnly": False
    },
    {
        "name": "sid",
        "value": "308",
        "secure": True,
        "httpOnly": True
    },
    {
        "name": "token",
        "value": "13",
        "secure": True,
        "httpOnly": True
    },
    {
        "name": "sid",
        "value": "407",
        "secure": True,
        "httpOnly": True
    },
    {
        "name": "id",
        "value": "745",
        "secure": False,
        "httpOnly": True
    },
    {
        "name": "sid",
        "value": "238",
        "secure": True,
        "httpOnly": False
    },
    {
        "name": "sid",
        "value": "353",
        "secure": False,
        "httpOnly": True
    },
    {
        "name": "id",
        "value": "545",
        "secure": False,
        "httpOnly": False
    },
    {
        "name": "id",
        "value": "560",
        "secure": True,
        "httpOnly": False
    },
    {
        "name": "token",
        "value": "521",
        "secure": True,
        "httpOnly": True
    },
    {
        "name": "sid",
        "value": "620",
        "secure": False,
        "httpOnly": False
    }
]
print(json.dumps(tests))
