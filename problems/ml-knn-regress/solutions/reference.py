def knn_regress(train_x: list[list[int]], train_y: list[int], query: list[int], k: int) -> int:
    dists = []
    for i, tx in enumerate(train_x):
        d = sum(abs(tx[j] - query[j]) for j in range(len(query)))
        dists.append((d, i, train_y[i]))
    dists.sort(key=lambda t: (t[0], t[1]))
    vals = [dists[i][2] for i in range(k)]
    return sum(vals) // k


