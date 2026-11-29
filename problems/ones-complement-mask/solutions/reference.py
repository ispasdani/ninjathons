def bitwise_complement(n: int, width: int) -> int:
    mask = (1 << width) - 1
    return (n ^ mask) & mask
