def confusion_matrix(y_true: list[int], y_pred: list[int], n_classes: int) -> list[int]:
    mat = [0] * (n_classes * n_classes)
    for t, p in zip(y_true, y_pred):
        mat[t * n_classes + p] += 1
    return mat

