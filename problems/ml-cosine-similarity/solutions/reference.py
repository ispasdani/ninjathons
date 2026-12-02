import math

def cosine_similarity(a: list[int], b: list[int]) -> int:
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    if na == 0 or nb == 0:
        return 0
    return math.floor(10000 * dot / (na * nb))

