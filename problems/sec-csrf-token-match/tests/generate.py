"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"sessionToken": "s1", "formToken": ""}, {"sessionToken": "s2", "formToken": "s1"}, {"sessionToken": "", "formToken": "s1"}, {"sessionToken": "", "formToken": "s1"}, {"sessionToken": "", "formToken": "s1"}, {"sessionToken": "s1", "formToken": "s2"}, {"sessionToken": "s2", "formToken": ""}, {"sessionToken": "s1", "formToken": "s2"}, {"sessionToken": "", "formToken": "s1"}, {"sessionToken": "s1", "formToken": "s1"}, {"sessionToken": "", "formToken": "s1"}, {"sessionToken": "", "formToken": "s2"}]

tests = build_tests()
print(json.dumps(tests))
