"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"origin": "https://a", "allowed": []}, {"origin": "https://b", "allowed": ["https://a"]}, {"origin": "null", "allowed": ["https://a"]}, {"origin": "null", "allowed": ["https://a"]}, {"origin": "null", "allowed": ["https://a"]}, {"origin": "https://a", "allowed": ["*"]}, {"origin": "https://b", "allowed": []}, {"origin": "https://a", "allowed": ["*"]}, {"origin": "null", "allowed": ["https://a"]}, {"origin": "https://a", "allowed": ["https://a"]}, {"origin": "null", "allowed": ["https://a"]}, {"origin": "null", "allowed": ["*"]}]

tests = build_tests()
print(json.dumps(tests))
