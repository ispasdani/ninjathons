def thermometer_code(n: int, width: int) -> list[int]:
    k = max(0, min(n, width))
    return [0] * (width - k) + [1] * k

