"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
tests = [
    {"nums": [rng.randint(-10**9, 10**9) for _ in range(200000)]},
    {"nums": list(range(200000, 0, -1))},
]
print(json.dumps(tests))
