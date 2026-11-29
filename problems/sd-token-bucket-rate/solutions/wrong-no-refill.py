def token_bucket(capacity: int, refill_per_tick: int, ops: list[int], ticks: list[int]) -> list[bool]:
    tokens = capacity
    out = []
    for op in ops:
        ok = op == 0 and tokens >= 1
        out.append(ok)
        if ok:
            tokens -= 1
    return out
