"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"source": "self", "allowed": ["self"]}, {"source": "self", "allowed": ["*"]}, {"source": "blob:", "allowed": ["*"]}, {"source": "blob:", "allowed": ["*"]}, {"source": "self", "allowed": ["self"]}, {"source": "https://x", "allowed": ["*"]}, {"source": "https://x", "allowed": ["*"]}, {"source": "self", "allowed": ["*"]}, {"source": "blob:", "allowed": ["*"]}, {"source": "blob:", "allowed": ["self"]}, {"source": "https://x", "allowed": ["self"]}, {"source": "https://x", "allowed": ["self"]}]

tests = build_tests()
print(json.dumps(tests))
