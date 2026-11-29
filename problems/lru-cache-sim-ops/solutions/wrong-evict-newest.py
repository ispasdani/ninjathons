# Evicts random/newest instead of LRU.
def lru_cache(capacity: int, ops: list[int], keys: list[int], values: list[int]) -> list[int]:
    cache = {}
    order = []
    out = []
    for i, op in enumerate(ops):
        if op == 0:
            k = keys[i]
            out.append(cache.get(k, -1))
        else:
            k, v = keys[i], values[i]
            cache[k] = v
            if k in order:
                order.remove(k)
            order.append(k)
            while len(order) > capacity:
                del cache[order.pop()]
    return out
