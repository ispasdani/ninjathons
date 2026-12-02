import math

def standardize(xs: list[int]) -> list[int]:
    n = len(xs)
    mean = sum(xs) / n
    var = sum((x - mean) ** 2 for x in xs) / n
    std = math.sqrt(var)
    if std == 0:
        return [0] * n
    return [math.floor(1000 * (x - mean) / std) for x in xs]

