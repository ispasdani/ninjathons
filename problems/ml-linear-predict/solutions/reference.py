def linear_predict(w: list[int], bias: int, x: list[int]) -> int:
    return bias + sum(wi * xi for wi, xi in zip(w, x))


