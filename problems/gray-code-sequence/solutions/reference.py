def gray_code(n: int) -> list[int]:
    if n == 0:
        return [0]
    res = [0, 1]
    for _ in range(2, n + 1):
        res = [x << 1 for x in res] + [(x << 1) | 1 for x in reversed(res)]
    return res
