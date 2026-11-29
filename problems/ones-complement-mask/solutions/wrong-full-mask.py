# Flips all 31 bits regardless of width.
def bitwise_complement(n: int, width: int) -> int:
    mask = (1 << 31) - 1
    return (n ^ mask) & mask
