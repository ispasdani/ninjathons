def one_hot_encode(labels: list[int], n_classes: int) -> list[int]:
    out = [0] * (len(labels) * n_classes)
    for i, lab in enumerate(labels):
        out[i * n_classes + lab] = 1
    return out

