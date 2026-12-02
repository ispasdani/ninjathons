def train_test_split(n: int, test_ratio_milli: int, seed: int) -> list[int]:
    k = (n * test_ratio_milli) // 10000
    return list(range(k))
