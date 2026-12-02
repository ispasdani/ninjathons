def perceptron_update(w: list[int], bias: int, x: list[int], y: int, lr: int) -> list[int]:
    dot = sum(wi * xi for wi, xi in zip(w, x)) + bias
    if y * dot <= 0:
        w = [wi + lr * y * xi for wi, xi in zip(w, x)]
        bias += lr * y
    return w + [bias]


