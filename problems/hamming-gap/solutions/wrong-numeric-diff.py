# XOR then compares decimal strings — wrong for some bit patterns conceptually; here uses bin count on abs which fails negatives (inputs non-neg anyway). Uses xor of signed wrong: compares bits only to 32 without mask.
def hamming_distance(x: int, y: int) -> int:
    return abs(x - y)
