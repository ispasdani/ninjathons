def beautiful_count(n: int) -> int:
    count = 0
    used = [False] * n
    arr = [0] * n

    def bt(pos: int) -> None:
        nonlocal count
        if pos == n:
            count += 1
            return
        for v in range(1, n + 1):
            if used[v - 1]:
                continue
            if v % (pos + 1) and (pos + 1) % v:
                continue
            used[v - 1] = True
            arr[pos] = v
            bt(pos + 1)
            used[v - 1] = False

    bt(0)
    return count
