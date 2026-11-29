"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261129)

tests = [{'budgetMs': 100, 'spent': [40, 30, 40, 10]}, {'budgetMs': 50, 'spent': [50, 1]}, {'budgetMs': 10, 'spent': [11]}, {'budgetMs': 0, 'spent': [0]}, {'budgetMs': 100, 'spent': []}, {'budgetMs': 30, 'spent': [10, 10, 10, 10]}, {'budgetMs': 25, 'spent': [20, 10, 5]}, {'budgetMs': 1000, 'spent': [100, 200, 300, 500, 1]}, {'budgetMs': 15, 'spent': [5, 5, 5, 5]}, {'budgetMs': 60, 'spent': [60, 0, 0]}, {'budgetMs': 80, 'spent': [30, 50, 10]}]
print(json.dumps(tests))
