def least_connections(n_servers: int, ops: list[int], server: list[int]) -> list[int]:
    active = [0] * n_servers
    out: list[int] = []
    si = 0
    for op in ops:
        if op == 0:
            best = min(range(n_servers), key=lambda s: (active[s], s))
            active[best] += 1
            out.append(best)
        else:
            s = server[si]
            si += 1
            active[s] = max(0, active[s] - 1)
    return out
