"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"oldTokens": ["t3", "t2"], "index": 0, "newToken": "rotated"}, {"oldTokens": ["t3", "t1"], "index": 4, "newToken": "rotated"}, {"oldTokens": ["t1", "t2"], "index": 3, "newToken": "rotated"}, {"oldTokens": ["t1", "t2", "t3", "t1", "t1"], "index": 0, "newToken": "rotated"}, {"oldTokens": ["t1", "t3", "t2", "t2", "t3"], "index": 2, "newToken": "rotated"}, {"oldTokens": ["t2", "t1", "t2", "t3"], "index": 4, "newToken": "rotated"}, {"oldTokens": ["t2", "t1", "t2"], "index": 4, "newToken": "rotated"}, {"oldTokens": ["t1", "t2", "t2", "t1", "t2"], "index": 1, "newToken": "rotated"}, {"oldTokens": ["t2", "t2", "t1"], "index": 3, "newToken": "rotated"}, {"oldTokens": ["t1", "t1", "t1"], "index": 2, "newToken": "rotated"}, {"oldTokens": ["t2", "t2", "t2"], "index": 4, "newToken": "rotated"}, {"oldTokens": ["t2", "t2", "t2", "t1"], "index": 2, "newToken": "rotated"}]

tests = build_tests()
print(json.dumps(tests))
