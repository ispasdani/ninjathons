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

def entropy_bits(counts: list[int]) -> int:
    return int(1000 * _entropy_bits_counts(counts))


