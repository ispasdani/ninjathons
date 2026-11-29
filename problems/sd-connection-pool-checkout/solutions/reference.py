def connection_pool(size: int, ops: list[int], ids: list[int]) -> list[int]:
    free = set(range(size))
    out: list[int] = []
    ii = 0
    for op in ops:
        if op == 0:
            if not free:
                out.append(-1)
            else:
                conn = min(free)
                free.remove(conn)
                out.append(conn)
        else:
            conn = ids[ii]
            ii += 1
            if 0 <= conn < size:
                free.add(conn)
    return out
