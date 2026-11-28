## Hint

A correlated subquery runs once per outer row in principle, but you can compute every department's total and count in one pass first, the way a database's planner would.

## Hint

Compare `salary * count > total` with whole numbers to avoid floating-point surprises when the average isn't a whole number.
