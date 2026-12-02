import math
def batch_norm(xs: list[int], eps_milli: int) -> list[int]:
    n = len(xs)
    mean = sum(xs) / n
    var = sum((x - mean) ** 2 for x in xs) / n
    eps = eps_milli / 1000.0
    denom = math.sqrt(var + eps)
    if denom == 0:
        return [0] * n
    return [math.floor(1000 * (x - mean) / denom) for x in xs]


