def leaky_bucket(capacity: int, leak_per_tick: int, ops: list[int], ticks: list[int]) -> list[bool]:
    level = 0
    out = []
    for op in ops:
        ok = op == 0 and level + 1 <= capacity
        out.append(ok)
        if ok:
            level += 1
    return out
