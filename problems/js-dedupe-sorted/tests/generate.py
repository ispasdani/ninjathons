"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
nums, cur = [], 0
for _ in range(100000):
    cur += rng.choice([0, 0, 1])
    nums.append(cur)
print(json.dumps([{"nums": nums}]))
