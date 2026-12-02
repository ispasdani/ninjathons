def top_k_accuracy(y_true: list[int], pred_scores: list[list[int]], k: int) -> int:
    n = len(y_true)
    correct = 0
    for t, row in zip(y_true, pred_scores):
        indexed = list(enumerate(row))
        indexed.sort(key=lambda p: (-p[1], p[0]))
        top = {indexed[i][0] for i in range(min(k, len(row)))}
        if t in top:
            correct += 1
    return (10000 * correct) // n


