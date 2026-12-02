def gd_step(w: list[int], x: list[int], y: int, lr_milli: int) -> list[int]:
    pred = sum(wi * xi for wi, xi in zip(w, x))
    err = pred - y
    return [wi - (lr_milli * err * xi) // 1000 for wi, xi in zip(w, x)]

