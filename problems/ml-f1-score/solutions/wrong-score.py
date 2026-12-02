def f1_score(y_true: list[int], y_pred: list[int]) -> int:
    agree = sum(1 for t, p in zip(y_true, y_pred) if t == p)
    return (10000 * agree) // len(y_true)
