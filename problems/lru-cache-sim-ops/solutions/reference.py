def lru_cache(capacity: int, ops: list[int], keys: list[int], values: list[int]) -> list[int]:
    from collections import OrderedDict

    cache: OrderedDict[int, int] = OrderedDict()
    out: list[int] = []
    for i, op in enumerate(ops):
        if op == 0:
            k = keys[i]
            if k in cache:
                cache.move_to_end(k)
                out.append(cache[k])
            else:
                out.append(-1)
        else:
            k, v = keys[i], values[i]
            if k in cache:
                del cache[k]
            cache[k] = v
            cache.move_to_end(k)
            if len(cache) > capacity:
                cache.popitem(last=False)
    return out
