"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"password": "ZaA1Y"}, {"password": "Y!AaXYA"}, {"password": "11aYababXc"}, {"password": "XYacacY"}, {"password": "Z1cX1b!aXX!cb!aaaacbc"}, {"password": "XaaX1aXAc!Xa1cYaaaY"}, {"password": "1YYaXZ!!cb"}, {"password": "1c"}, {"password": "X1Y!cbacZccYaaZaa1!a"}, {"password": "AXX1Aa!Xbc1ca"}, {"password": "cY!AZaZbA"}, {"password": "ZaAacccacbbZYc!XA1"}]

tests = build_tests()
print(json.dumps(tests))
