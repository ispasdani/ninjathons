"""The largest cases. Prints a JSON array of inputs; expected outputs come from the reference solution."""
import json

print(json.dumps([{"items": [f"k{i}" for i in range(n)]} for n in (13, 15)]))
