def unique_paths(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])
    from math import comb
    return comb(m + n - 2, m - 1)
