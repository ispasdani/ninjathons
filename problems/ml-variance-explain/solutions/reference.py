def population_variance(xs: list[int]) -> int:
    n = len(xs)
    if n == 0:
        return 0
    mean = sum(xs) / n
    return int(sum((x - mean) ** 2 for x in xs) / n)


