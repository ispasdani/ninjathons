"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"password": "x1Aya", "minLen": 12}, {"password": "xaA1!xA", "minLen": 9}, {"password": "aaAxAy11yy1!!a!yx1!A", "minLen": 10}, {"password": "yyxza!!a1a1z!!a!1", "minLen": 7}, {"password": "Az", "minLen": 8}, {"password": "!1!xz!1z", "minLen": 8}, {"password": "a1!zA!a!1ay!xy", "minLen": 5}, {"password": "zAx", "minLen": 9}, {"password": "xxAyy", "minLen": 11}, {"password": "zaay!1Aza!y!axza!1", "minLen": 5}, {"password": "xz!y!xAAx11a", "minLen": 7}, {"password": "!A", "minLen": 11}]

tests = build_tests()
print(json.dumps(tests))
