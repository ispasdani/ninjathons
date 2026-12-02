import math

def sigmoid(x: int) -> int:
    if x > 30:
        return 10000
    if x < -30:
        return 0
    return int(10000 / (1 + math.exp(-x)))

