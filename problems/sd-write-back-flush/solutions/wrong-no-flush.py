def write_back(ops: list[int], keys: list[int], values: list[int]) -> list[int]:
    cache: dict[int, int] = {}
    out = []
    for i, op in enumerate(ops):
        k = keys[i]
        if op == 0:
            cache[k] = values[i]
        elif op == 1:
            out.append(cache.get(k, -1))
        elif op == 3:
            out.append(-1)
    return out
