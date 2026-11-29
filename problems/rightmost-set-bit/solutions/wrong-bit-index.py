# Returns index of bit, not the isolated bit value.
def lowest_set_bit(n: int) -> int:
    if n == 0:
        return 0
    i = 0
    while (n & 1) == 0:
        n >>= 1
        i += 1
    return i
