"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
tests = []
for spread in [5, 10**9]:
    nums = [rng.randint(-spread, spread) for _ in range(200000)]
    tests.append({"nums": nums, "target": rng.randint(-spread, spread)})
print(json.dumps(tests))
