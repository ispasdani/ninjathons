"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"exp": 142, "nbf": 150, "now": 159}, {"exp": 102, "nbf": 150, "now": 67}, {"exp": 229, "nbf": 0, "now": 279}, {"exp": 160, "nbf": 0, "now": 154}, {"exp": 221, "nbf": 150, "now": 18}, {"exp": 185, "nbf": 150, "now": 77}, {"exp": 139, "nbf": 0, "now": 287}, {"exp": 117, "nbf": 150, "now": 170}, {"exp": 179, "nbf": 150, "now": 345}, {"exp": 195, "nbf": 50, "now": 211}, {"exp": 157, "nbf": 50, "now": 346}, {"exp": 236, "nbf": 50, "now": 218}]

tests = build_tests()
print(json.dumps(tests))
