def reverse_bits(n: int, width: int) -> int:
    mask = (1 << width) - 1
    n &= mask
    rev = 0
    for _ in range(width):
        rev = (rev << 1) | (n & 1)
        n >>= 1
    return rev
