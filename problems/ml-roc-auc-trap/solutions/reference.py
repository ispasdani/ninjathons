def roc_auc(y_true: list[int], scores: list[int]) -> int:
    pos = sum(y_true)
    neg = len(y_true) - pos
    if pos == 0 or neg == 0:
        return 0
    n = len(y_true)
    order = sorted(range(n), key=lambda i: scores[i])
    ranks = [0.0] * n
    i = 0
    while i < n:
        j = i
        while j < n and scores[order[j]] == scores[order[i]]:
            j += 1
        avg_rank = (i + 1 + j) / 2.0
        for t in range(i, j):
            ranks[order[t]] = avg_rank
        i = j
    sum_pos = sum(ranks[i] for i in range(n) if y_true[i] == 1)
    auc = (sum_pos - pos * (pos + 1) / 2) / (pos * neg)
    return int(10000 * auc)


