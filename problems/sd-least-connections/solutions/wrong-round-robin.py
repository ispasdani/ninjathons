def least_connections(n_servers: int, ops: list[int], server: list[int]) -> list[int]:
    out, n = [], 0
    for op in ops:
        if op == 0:
            out.append(n % n_servers)
            n += 1
    return out
