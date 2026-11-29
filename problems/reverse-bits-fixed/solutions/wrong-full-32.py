# Reverses full 32 bits instead of width.
def reverse_bits(n: int, width: int) -> int:
    n &= (1 << width) - 1
    rev = 0
    for _ in range(32):
        rev = (rev << 1) | (n & 1)
        n >>= 1
    return rev & ((1 << width) - 1)
