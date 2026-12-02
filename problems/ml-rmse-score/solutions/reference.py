import math

def rmse_score(y_true: list[int], y_pred: list[int]) -> int:
    n = len(y_true)
    mse = sum((a - b) ** 2 for a, b in zip(y_true, y_pred)) / n
    return int(1000 * math.sqrt(mse))

