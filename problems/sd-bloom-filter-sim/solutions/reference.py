def bloom_filter(m: int, k: int, ops: list[int], values: list[int]) -> list[bool]:
    bits = [False] * m
    vi = 0
    out: list[bool] = []

    def hashes(v: int) -> list[int]:
        return [(v * (i + 1) * 2654435761) % m for i in range(k)]

    for op in ops:
        v = values[vi]
        vi += 1
        if op == 0:
            for h in hashes(v):
                bits[h] = True
        else:
            out.append(all(bits[h] for h in hashes(v)))
    return out
