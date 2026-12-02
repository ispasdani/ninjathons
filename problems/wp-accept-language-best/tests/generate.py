"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json

tests = [
    {
        "header": "EN, en-US;q=0.5",
        "available": [
            "en",
            "de",
            "zh"
        ]
    },
    {
        "header": "en, de",
        "available": []
    },
    {
        "header": "EN, en-US;q=0.5",
        "available": [
            "de"
        ]
    },
    {
        "header": "EN, en-US;q=0.5",
        "available": [
            "en",
            "de",
            "en-US"
        ]
    },
    {
        "header": "en, de",
        "available": [
            "de"
        ]
    },
    {
        "header": "fr;q=0.9, en",
        "available": [
            "de"
        ]
    },
    {
        "header": "EN, en-US;q=0.5",
        "available": [
            "de"
        ]
    },
    {
        "header": "zh",
        "available": [
            "de",
            "zh"
        ]
    },
    {
        "header": "EN, en-US;q=0.5",
        "available": [
            "fr"
        ]
    },
    {
        "header": "zh",
        "available": [
            "en",
            "en-US",
            "fr"
        ]
    },
    {
        "header": "EN, en-US;q=0.5",
        "available": [
            "fr",
            "en"
        ]
    },
    {
        "header": "EN, en-US;q=0.5",
        "available": [
            "zh",
            "en"
        ]
    }
]
print(json.dumps(tests))
