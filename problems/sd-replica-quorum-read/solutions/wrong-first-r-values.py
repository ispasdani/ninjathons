def quorum_read(values: list[int], valid: list[bool], r: int) -> int:
    from collections import Counter
    picked = values[:r]
    c = Counter(picked)
    return max(c, key=lambda k: c[k])
