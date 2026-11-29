# Uses wrong window size 300 instead of 3000.
def recent_counter(times: list[int]) -> list[int]:
    q = []
    out = []
    for t in times:
        q.append(t)
        while q[0] < t - 300:
            q.pop(0)
        out.append(len(q))
    return out
