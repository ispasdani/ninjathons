"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"a": "ec", "b": ""}, {"a": "bebebacdeac", "b": "bbaeafccff"}, {"a": "ddbdf", "b": "cdadeffe"}, {"a": "dd", "b": "cb"}, {"a": "ddbd", "b": "baafc"}, {"a": "dcde", "b": "dccdbcdadbdc"}, {"a": "fd", "b": "ffaaaecb"}, {"a": "eaffdebb", "b": "dcabdfdbeb"}, {"a": "cadedf", "b": "eaaecc"}, {"a": "bf", "b": "d"}, {"a": "", "b": "dbaabdc"}, {"a": "bdccde", "b": "aec"}]

tests = build_tests()
print(json.dumps(tests))
