"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"keys": ["aud"], "required": []}, {"keys": ["exp"], "required": ["sub"]}, {"keys": ["sub", "iat"], "required": ["aud", "sub"]}, {"keys": ["sub"], "required": []}, {"keys": ["aud"], "required": ["exp", "sub", "exp"]}, {"keys": ["sub", "iat", "aud"], "required": ["exp"]}, {"keys": ["exp", "aud"], "required": ["exp", "exp"]}, {"keys": ["iat"], "required": ["sub", "sub"]}, {"keys": [], "required": ["exp", "exp"]}, {"keys": ["iat"], "required": ["exp", "exp"]}, {"keys": ["aud"], "required": ["sub", "exp", "sub"]}, {"keys": ["exp", "iat", "aud"], "required": []}]

tests = build_tests()
print(json.dumps(tests))
