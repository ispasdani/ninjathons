def weighted_rr(weights: list[int], request_count: int) -> list[int]:
    n = len(weights)
    if n == 0:
        return []
    current = [0] * n
    total = sum(weights)
    out: list[int] = []
    for _ in range(request_count):
        for i in range(n):
            current[i] += weights[i]
        best = max(range(n), key=lambda i: current[i])
        current[best] -= total
        out.append(best)
    return out
