"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"password": "a", "salt": "salt1", "rounds": 1}, {"password": "test", "salt": "s", "rounds": 5}, {"password": "a", "salt": "s", "rounds": 1}, {"password": "pw", "salt": "salt1", "rounds": 5}, {"password": "a", "salt": "salt1", "rounds": 2}, {"password": "a", "salt": "s", "rounds": 5}, {"password": "a", "salt": "salt1", "rounds": 3}, {"password": "test", "salt": "salt1", "rounds": 4}, {"password": "pw", "salt": "s", "rounds": 4}, {"password": "test", "salt": "salt1", "rounds": 4}, {"password": "a", "salt": "salt1", "rounds": 5}, {"password": "test", "salt": "s", "rounds": 4}]

tests = build_tests()
print(json.dumps(tests))
