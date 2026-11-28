"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
emps = [[i + 1, rng.randrange(50), rng.randint(0, 10**6)] for i in range(100000)]
print(json.dumps([{"employees": emps}]))
