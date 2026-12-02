def accuracy_score(y_true: list[int], y_pred: list[int]) -> int:
    n = len(y_true)
    correct = sum(1 for a, b in zip(y_true, y_pred) if a == b)
    return (10000 * correct) // n

