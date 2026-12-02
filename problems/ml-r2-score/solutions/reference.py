import math


def r2_score(y_true: list[int], y_pred: list[int]) -> int:
    n = len(y_true)
    mean = sum(y_true) / n
    ss_tot = sum((y - mean) ** 2 for y in y_true)
    if ss_tot == 0:
        return 0
    ss_res = sum((a - b) ** 2 for a, b in zip(y_true, y_pred))
    return math.floor(10000 * (1 - ss_res / ss_tot))

