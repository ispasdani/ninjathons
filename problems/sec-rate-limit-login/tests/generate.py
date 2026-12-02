"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261202)

def build_tests():
    return [{"maxFails": 3, "fails": [0, 1, 1, 0], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196, 194]}, {"maxFails": 2, "fails": [1, 0, 1, 1, 1], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196, 194, 192]}, {"maxFails": 4, "fails": [0, 1, 1, 1, 1, 0], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196, 194, 192, 190]}, {"maxFails": 5, "fails": [1, 0, 0], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196]}, {"maxFails": 5, "fails": [1, 1, 0, 1], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196, 194]}, {"maxFails": 2, "fails": [1], "lockMinutes": 15, "now": 200, "lastFailTimes": [200]}, {"maxFails": 5, "fails": [0, 1, 0], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196]}, {"maxFails": 5, "fails": [1, 1], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198]}, {"maxFails": 5, "fails": [1, 0, 0, 0, 0, 0], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196, 194, 192, 190]}, {"maxFails": 5, "fails": [0, 0, 1, 1, 0, 0, 1], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196, 194, 192, 190, 188]}, {"maxFails": 4, "fails": [], "lockMinutes": 15, "now": 200, "lastFailTimes": []}, {"maxFails": 5, "fails": [0, 1, 1, 1, 1, 1], "lockMinutes": 15, "now": 200, "lastFailTimes": [200, 198, 196, 194, 192, 190]}]

tests = build_tests()
print(json.dumps(tests))
