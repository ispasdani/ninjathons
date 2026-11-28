"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
values = [rng.randint(-10**9, 10**9) for _ in range(200000)]
queries = []
for _ in range(200000):
    a = rng.randint(-10**9, 10**9)
    queries.append([a, a + rng.randint(-1000, 10**8)])
print(json.dumps([{"values": values, "queries": queries}]))
