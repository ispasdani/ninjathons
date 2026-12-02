"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"ident": "9bad"}, {"ident": "a-b"}, {"ident": ""}, {"ident": "ok_name"}, {"ident": "9bad"}, {"ident": "a-b"}, {"ident": "9bad"}, {"ident": "a-b"}, {"ident": "9bad"}, {"ident": "ok_name"}, {"ident": ""}, {"ident": "_x1"}]

tests = build_tests()
print(json.dumps(tests))
