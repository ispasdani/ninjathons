def mse_mae(y_true: list[int], y_pred: list[int]) -> list[int]:
    n = len(y_true)
    sq = sum((a - b) ** 2 for a, b in zip(y_true, y_pred))
    ab = sum(abs(a - b) for a, b in zip(y_true, y_pred))
    return [int(1000 * sq / n), int(1000 * ab / n)]

