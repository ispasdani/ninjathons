def sliding_window_rate(limit: int, window: int, times: list[int]) -> list[bool]:
    allowed: list[int] = []
    out: list[bool] = []
    for t in times:
        count = sum(1 for at in allowed if t - window < at <= t)
        ok = count < limit
        out.append(ok)
        if ok:
            allowed.append(t)
    return out
