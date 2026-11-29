def leaky_bucket(
    capacity: int, leak_per_tick: int, ops: list[int], ticks: list[int]
) -> list[bool]:
    level, last, out = 0, 0, []
    for op, t in zip(ops, ticks):
        if t > last:
            level = max(0, level - (t - last) * leak_per_tick)
            last = t
        ok = op == 0 and level + 1 <= capacity
        out.append(ok)
        if ok:
            level += 1
    return out
