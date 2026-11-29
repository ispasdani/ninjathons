"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {"asteroids": [5, 10, -5]},
    {"asteroids": [-2, -2, 1, -2]},
    {"asteroids": [8, -8]},
    {"asteroids": [10, 2, -5]},
    {"asteroids": [-2, -1, 1, 2]},
    {"asteroids": [1, -1, 1, -1]},
    {"asteroids": [5, -5, 5, -5]},
    {"asteroids": [-3, -2, 4, -1]},
    {"asteroids": [5, 10, -5]},
    {"asteroids": [rng.choice([-1, 1]) * rng.randint(1, 20) for _ in range(rng.randint(5, 30))]},
]
print(json.dumps(tests))
