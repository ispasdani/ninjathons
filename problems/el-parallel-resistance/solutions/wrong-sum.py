def parallel_resistance(resistors: list[int]) -> int:
    return sum(r for r in resistors if r > 0)

