import math
def gini_impurity(counts: list[int]) -> int:
    total = sum(counts)
    if total == 0:
        return 0
    s = sum((c / total) ** 2 for c in counts)
    return int(10000 * (1 - s))


