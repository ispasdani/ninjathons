def token_bucket(
    capacity: int, refill_per_tick: int, ops: list[int], ticks: list[int]
) -> list[bool]:
    tokens, last, out = capacity, 0, []
    for op, t in zip(ops, ticks):
        if t > last:
            tokens = min(capacity, tokens + (t - last) * refill_per_tick)
            last = t
        ok = op == 0 and tokens >= 1
        out.append(ok)
        if ok:
            tokens -= 1
    return out
