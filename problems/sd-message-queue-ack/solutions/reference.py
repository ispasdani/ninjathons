def message_queue(ops: list[int], vals: list[int]) -> list[int]:
    q: list[int] = []
    vi = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            q.append(vals[vi])
            vi += 1
        elif op == 1:
            out.append(q.pop(0) if q else -1)
        else:
            out.append(q[0] if q else -1)
    return out
