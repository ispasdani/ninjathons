"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"header": "Bearer x"}, {"header": ""}, {"header": "Basic y"}, {"header": "Bearer tok"}, {"header": "Bearer x"}, {"header": ""}, {"header": "Bearer x"}, {"header": ""}, {"header": "Bearer x"}, {"header": "Bearer tok"}, {"header": "Basic y"}, {"header": "bearer z"}]

tests = build_tests()
print(json.dumps(tests))
