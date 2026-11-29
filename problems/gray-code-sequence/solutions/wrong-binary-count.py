# Binary counting is not gray code.
def gray_code(n: int) -> list[int]:
    return list(range(1 << n))
