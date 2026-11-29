def recent_counter(times: list[int]) -> list[int]:
    q: list[int] = []
    out: list[int] = []
    for t in times:
        q.append(t)
        while q[0] < t - 3000:
            q.pop(0)
        out.append(len(q))
    return out
