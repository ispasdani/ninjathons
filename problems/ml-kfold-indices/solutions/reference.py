def k_fold_indices(n: int, k: int, fold: int) -> list[int]:
    return [i for i in range(fold, n, k)]

