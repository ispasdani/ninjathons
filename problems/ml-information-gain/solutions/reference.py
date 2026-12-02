import math
def _entropy_bits_counts(counts: list[int]) -> float:
    total = sum(counts)
    if total == 0:
        return 0.0
    h = 0.0
    for c in counts:
        if c > 0:
            p = c / total
            h -= p * math.log2(p)
    return h

def information_gain(parent: list[int], left: list[int], right: list[int]) -> int:
    n = sum(parent)
    if n == 0:
        return 0
    hp = _entropy_bits_counts(parent)
    nl, nr = sum(left), sum(right)
    hl = _entropy_bits_counts(left)
    hr = _entropy_bits_counts(right)
    weighted = (nl * hl + nr * hr) / n
    return int(1000 * (hp - weighted))


