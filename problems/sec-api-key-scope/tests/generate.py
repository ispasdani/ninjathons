"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"scopes": ["read"], "needed": "admin"}, {"scopes": ["read"], "needed": "read"}, {"scopes": ["read", "write"], "needed": "read"}, {"scopes": ["read", "write"], "needed": "read"}, {"scopes": ["read"], "needed": "admin"}, {"scopes": ["*"], "needed": "read"}, {"scopes": ["*"], "needed": "read"}, {"scopes": ["read"], "needed": "read"}, {"scopes": ["read", "write"], "needed": "read"}, {"scopes": ["read", "write"], "needed": "admin"}, {"scopes": ["*"], "needed": "admin"}, {"scopes": ["*"], "needed": "admin"}]

tests = build_tests()
print(json.dumps(tests))
