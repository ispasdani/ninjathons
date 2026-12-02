import math

def euclidean_distance(a: list[int], b: list[int]) -> int:
    s = sum((x - y) ** 2 for x, y in zip(a, b))
    return int(1000 * math.sqrt(s))

