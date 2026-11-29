def swap_odd_even_bits(n: int) -> int:
    n &= 0xFFFFFFFF
    even = n & 0xAAAAAAAA
    odd = n & 0x55555555
    return ((even >> 1) | (odd << 1)) & 0xFFFFFFFF
