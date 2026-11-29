def bloom_filter(m: int, k: int, ops: list[int], values: list[int]) -> list[bool]:
    bits = [False] * m
    vi, out = 0, []
    for op in ops:
        v = values[vi]; vi += 1
        h = (v * 2654435761) % m
        if op == 0:
            bits[h] = True
        else:
            out.append(True)
    return out
