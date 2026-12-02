import math

def cross_entropy(probs_milli: list[int], class_index: int) -> int:
    p = max(probs_milli[class_index], 1)
    return -math.floor(1000 * math.log(p / 10000))

