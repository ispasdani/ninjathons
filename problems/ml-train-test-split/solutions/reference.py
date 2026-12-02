MOD = 2**31

def _lcg_next(x: int) -> int:
    return (x * 1103515245 + 12345) % MOD

def train_test_split(n: int, test_ratio_milli: int, seed: int) -> list[int]:
    idx = list(range(n))
    x = seed
    for i in range(n - 1, 0, -1):
        x = _lcg_next(x)
        j = x % (i + 1)
        idx[i], idx[j] = idx[j], idx[i]
    k = (n * test_ratio_milli) // 10000
    return sorted(idx[:k])

