import math

def parallel_resistance(resistors: list[int]) -> int:
    inv = 0.0
    for r in resistors:
        if r > 0:
            inv += 1.0 / r
    if inv == 0.0:
        return 0
    return math.floor(1.0 / inv)

