def connection_pool(size: int, ops: list[int], ids: list[int]) -> list[int]:
    out = []
    next_id = 0
    ii = 0
    for op in ops:
        if op == 0:
            out.append(next_id if next_id < size else -1)
            next_id += 1
        else:
            ii += 1
    return out
