def combine(n: int, k: int) -> list[str]:
    from itertools import permutations
    if k == 0:
        return [""]
    return sorted(",".join(str(x) for x in p) for p in permutations(range(1, n + 1), k))
