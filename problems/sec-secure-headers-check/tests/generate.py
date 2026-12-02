"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"present": ["Referrer-Policy"]}, {"present": ["Content-Security-Policy", "Server"]}, {"present": ["Referrer-Policy"]}, {"present": ["Referrer-Policy"]}, {"present": ["Content-Security-Policy"]}, {"present": ["Strict-Transport-Security", "Referrer-Policy"]}, {"present": []}, {"present": ["Server", "X-Content-Type-Options"]}, {"present": ["Content-Security-Policy"]}, {"present": ["Content-Security-Policy", "Server", "X-Frame-Options", "Referrer-Policy"]}, {"present": ["Strict-Transport-Security", "Date"]}, {"present": ["Strict-Transport-Security"]}]

tests = build_tests()
print(json.dumps(tests))
