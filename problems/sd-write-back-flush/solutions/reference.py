def write_back(ops: list[int], keys: list[int], values: list[int]) -> list[int]:
    cache: dict[int, int] = {}
    dirty: set[int] = set()
    store: dict[int, int] = {}
    out: list[int] = []
    for i, op in enumerate(ops):
        k = keys[i]
        if op == 0:
            cache[k] = values[i]
            dirty.add(k)
        elif op == 1:
            out.append(cache[k] if k in cache else -1)
        elif op == 2:
            for dk in dirty:
                store[dk] = cache[dk]
            dirty.clear()
        else:
            out.append(store.get(k, -1))
    return out
