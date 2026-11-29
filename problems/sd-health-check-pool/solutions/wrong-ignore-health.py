def healthy_pool(ops: list[int], server: list[int], n_servers: int) -> list[int]:
    rr = 0
    out = []
    si = 0
    for op in ops:
        if op == 2:
            out.append(rr % n_servers)
            rr += 1
        else:
            si += 1
    return out
