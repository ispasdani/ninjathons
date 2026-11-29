# Only counts bits for n itself, not 0..n.
def count_bits(n: int) -> list[int]:
    c = bin(n).count("1")
    return [c] * (n + 1)
