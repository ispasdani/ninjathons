"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"url": "//x", "allowedHosts": ["app.example"]}, {"url": "https://app.example", "allowedHosts": ["app.example"]}, {"url": "/ok", "allowedHosts": ["app.example"]}, {"url": "//x", "allowedHosts": ["app.example"]}, {"url": "//x", "allowedHosts": ["app.example"]}, {"url": "//x", "allowedHosts": ["app.example"]}, {"url": "/ok", "allowedHosts": ["app.example"]}, {"url": "https://app.example", "allowedHosts": ["app.example"]}, {"url": "javascript:1", "allowedHosts": ["app.example"]}, {"url": "/ok", "allowedHosts": ["app.example"]}, {"url": "https://app.example", "allowedHosts": ["app.example"]}, {"url": "//x", "allowedHosts": ["app.example"]}]

tests = build_tests()
print(json.dumps(tests))
