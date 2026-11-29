def total_n_queens(n: int) -> int:
    count = 0

    def bt(row: int, cols: set[int], d1: set[int], d2: set[int]) -> None:
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            if col in cols or (row - col) in d1 or (row + col) in d2:
                continue
            cols.add(col)
            d1.add(row - col)
            d2.add(row + col)
            bt(row + 1, cols, d1, d2)
            cols.remove(col)
            d1.remove(row - col)
            d2.remove(row + col)

    bt(0, set(), set(), set())
    return count
