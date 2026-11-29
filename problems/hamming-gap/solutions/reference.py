def hamming_distance(x: int, y: int) -> int:
    z = x ^ y
    c = 0
    while z:
        z &= z - 1
        c += 1
    return c
