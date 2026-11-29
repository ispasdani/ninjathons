def healthy_pool(ops: list[int], server: list[int], n_servers: int) -> list[int]:
    healthy = [True] * n_servers
    rr = 0
    out: list[int] = []
    si = 0
    for op in ops:
        if op == 0:
            s = server[si]
            si += 1
            if 0 <= s < n_servers:
                healthy[s] = False
        elif op == 1:
            s = server[si]
            si += 1
            if 0 <= s < n_servers:
                healthy[s] = True
        else:
            alive = [i for i in range(n_servers) if healthy[i]]
            if not alive:
                out.append(-1)
            else:
                pick = alive[rr % len(alive)]
                rr += 1
                out.append(pick)
    return out
