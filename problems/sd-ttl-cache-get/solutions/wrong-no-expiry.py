def ttl_cache(ops: list[int], keys: list[int], values: list[int], times: list[int], ttl: int) -> list[int]:
    cache: dict[int, int] = {}
    out, ki, vi, ti = [], 0, 0, 0
    for op in ops:
        if op == 0:
            cache[keys[ki]] = values[vi]; ki += 1; vi += 1; ti += 1
        else:
            out.append(cache.get(keys[ki], -1)); ki += 1; ti += 1
    return out
