"""Large tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261128)
ops = []
for i in range(200000):
    ops.append(f"enqueue {i}" if i < 100000 else rng.choice(["dequeue", "peek", "size", f"enqueue {i}"]))
print(json.dumps([{"ops": ops}]))
