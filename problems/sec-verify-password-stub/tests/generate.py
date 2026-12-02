"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"password": "pw", "stored": "346:s"}, {"password": "pw", "stored": "346:s"}, {"password": "pw", "stored": "346:s"}, {"password": "pw", "stored": "346:s"}, {"password": "pw", "stored": "346:s"}, {"password": "pw", "stored": "346:s"}, {"password": "x", "stored": "346:s"}, {"password": "y", "stored": "346:s"}, {"password": "x", "stored": "346:s"}, {"password": "x", "stored": "346:s"}, {"password": "x", "stored": "346:s"}, {"password": "x", "stored": "346:s"}]

tests = build_tests()
print(json.dumps(tests))
