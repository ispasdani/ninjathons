def stump_accuracy(xs: list[int], ys: list[int], threshold: int) -> int:
    n = len(xs)
    correct = sum(1 for x, y in zip(xs, ys) if (1 if x >= threshold else 0) == y)
    return (10000 * correct) // n


