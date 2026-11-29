# Swaps only the lowest 16 bits.
def swap_odd_even_bits(n: int) -> int:
    n &= 0xFFFFFFFF
    low = n & 0xFFFF
    high = n & ~0xFFFF
    even = low & 0xAAAA
    odd = low & 0x5555
    low = ((even >> 1) | (odd << 1)) & 0xFFFF
    return high | low
