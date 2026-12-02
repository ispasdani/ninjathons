"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"host": "10.1.2.3"}, {"host": "172.20.0.1"}, {"host": "localhost"}, {"host": "10.1.2.3"}, {"host": "10.1.2.3"}, {"host": "10.1.2.3"}, {"host": "localhost"}, {"host": "172.20.0.1"}, {"host": "public.example"}, {"host": "localhost"}, {"host": "172.20.0.1"}, {"host": "10.1.2.3"}]

tests = build_tests()
print(json.dumps(tests))
