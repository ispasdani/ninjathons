"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
tests = []
for wait in [1000, 3]:
    t, calls = 0, []
    for _ in range(100000):
        t += rng.choice([0, 1, wait - 1, wait, wait + 5])
        calls.append(t)
    tests.append({"calls": calls, "wait": wait})
print(json.dumps(tests))
