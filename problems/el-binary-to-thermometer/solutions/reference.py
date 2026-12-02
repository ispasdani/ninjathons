def thermometer_code(n: int, width: int) -> list[int]:
    k = max(0, min(n, width))
    return [1] * k + [0] * (width - k)

