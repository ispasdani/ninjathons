def backpressure(capacity: int, ops: list[int], vals: list[int]) -> list[int]:
    q = []
    vi = 0
    out = []
    for op in ops:
        if op == 0:
            q.append(vals[vi])
            vi += 1
            out.append(1)
        else:
            out.append(q.pop(0) if q else -1)
    return out
