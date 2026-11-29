def binary_no_adj(n: int) -> list[str]:
    return sorted(format(i, f"0{n}b") for i in range(1 << n))
