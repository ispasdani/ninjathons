"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"s": "a&b"}, {"s": "<&>'\"&"}, {"s": "'\""}, {"s": "<b>"}, {"s": "a&b"}, {"s": "<&>'\"&"}, {"s": "a&b"}, {"s": "<&>'\"&"}, {"s": "a&b"}, {"s": "<b>"}, {"s": "'\""}, {"s": "plain"}]

tests = build_tests()
print(json.dumps(tests))
