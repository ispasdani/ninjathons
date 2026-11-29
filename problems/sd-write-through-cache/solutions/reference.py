def write_through(ops: list[int], keys: list[int], values: list[int]) -> list[int]:
    cache: dict[int, int] = {}
    store: dict[int, int] = {}
    out: list[int] = []
    for i, op in enumerate(ops):
        k = keys[i]
        if op == 0:
            cache[k] = store[k] = values[i]
        elif op == 1:
            out.append(cache[k] if k in cache else store.get(k, -1))
        else:
            cache.pop(k, None)
    return out
