"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"header": "Basic u:p"}, {"header": "Bearer x"}, {"header": "Basic a:b"}, {"header": "Basic u:p"}, {"header": "Basic u:p"}, {"header": "Basic u:p"}, {"header": "Basic a:b"}, {"header": "Bearer x"}, {"header": "Basic nocolon"}, {"header": "Basic a:b"}, {"header": "Bearer x"}, {"header": "Basic u:p"}]

tests = build_tests()
print(json.dumps(tests))
