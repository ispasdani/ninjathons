def hit_counter(ops: list[int], times: list[int]) -> list[int]:
    hits: list[int] = []
    out: list[int] = []
    ti = 0
    for op in ops:
        t = times[ti]
        ti += 1
        if op == 0:
            hits.append(t)
        else:
            lo = t - 300
            while hits and hits[0] <= lo:
                hits.pop(0)
            out.append(len(hits))
    return out
