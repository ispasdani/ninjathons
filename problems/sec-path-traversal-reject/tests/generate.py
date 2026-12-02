"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"path": "a/b"}, {"path": "\\\\win"}, {"path": ".."}, {"path": "ok/file.txt"}, {"path": "/"}, {"path": "a/b"}, {"path": "\\\\win"}, {"path": "a/b"}, {"path": "\\\\win"}, {"path": "a/b"}, {"path": "ok/file.txt"}, {"path": ".."}]

tests = build_tests()
print(json.dumps(tests))
