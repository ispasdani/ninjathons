def min_max_scale(xs: list[int]) -> list[int]:
    lo, hi = min(xs), max(xs)
    if lo == hi:
        return [0] * len(xs)
    span = hi - lo
    return [int(10000 * (x - lo) / span) for x in xs]

