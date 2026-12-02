"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"message": "msg", "key": "k", "signature": 497}, {"message": "msg", "key": "k", "signature": 1}, {"message": "msg", "key": "k", "signature": 0}, {"message": "msg", "key": "k", "signature": 497}, {"message": "msg", "key": "k", "signature": 1}, {"message": "msg", "key": "k", "signature": 497}, {"message": "msg", "key": "k", "signature": 1}, {"message": "msg", "key": "k", "signature": 497}, {"message": "msg", "key": "k", "signature": 1}, {"message": "msg", "key": "k", "signature": 497}, {"message": "msg", "key": "k", "signature": 497}, {"message": "msg", "key": "k", "signature": 0}]

tests = build_tests()
print(json.dumps(tests))
