def mse_mae(y_true: list[int], y_pred: list[int]) -> list[int]:
    return [0, sum(abs(a - b) for a, b in zip(y_true, y_pred))]
