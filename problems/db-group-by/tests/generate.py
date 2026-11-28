"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
rows = [[rng.randrange(1000), rng.randint(-10**4, 10**4)] for _ in range(100000)]
print(json.dumps([{"rows": rows, "minCount": 90}]))
