def backpressure(capacity: int, ops: list[int], vals: list[int]) -> list[int]:
    q: list[int] = []
    vi = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            if len(q) < capacity:
                q.append(vals[vi])
                vi += 1
                out.append(1)
            else:
                vi += 1
                out.append(0)
        else:
            out.append(q.pop(0) if q else -1)
    return out
