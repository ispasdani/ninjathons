def ttl_cache(
    ops: list[int],
    keys: list[int],
    values: list[int],
    times: list[int],
    ttl: int,
) -> list[int]:
    cache: dict[int, tuple[int, int]] = {}
    out: list[int] = []
    ki = vi = ti = 0
    for op in ops:
        if op == 0:
            k, v, t = keys[ki], values[vi], times[ti]
            ki += 1
            vi += 1
            ti += 1
            cache[k] = (v, t + ttl)
        else:
            k, t = keys[ki], times[ti]
            ki += 1
            ti += 1
            if k in cache and t < cache[k][1]:
                out.append(cache[k][0])
            else:
                out.append(-1)
    return out
