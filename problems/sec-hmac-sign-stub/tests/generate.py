"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"message": "cb", "key": "k"}, {"message": "ca", "key": ""}, {"message": "abb", "key": ""}, {"message": "", "key": "key"}, {"message": "aaacacbbcc", "key": "key"}, {"message": "babccbb", "key": "k"}, {"message": "ccccab", "key": "key"}, {"message": "ba", "key": "key"}, {"message": "babbaaa", "key": ""}, {"message": "bbbb", "key": ""}, {"message": "bbbabba", "key": "key"}, {"message": "bba", "key": ""}]

tests = build_tests()
print(json.dumps(tests))
