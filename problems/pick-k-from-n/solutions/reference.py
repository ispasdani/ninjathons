from itertools import combinations


def combine(n: int, k: int) -> list[str]:
    if k < 0 or k > n or n < 0:
        return []
    return sorted(",".join(str(x) for x in c) for c in combinations(range(1, n + 1), k))
