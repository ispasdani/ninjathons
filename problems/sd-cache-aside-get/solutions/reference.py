def cache_aside(
    gets: list[int],
    cache_keys: list[int],
    cache_vals: list[int],
    db_keys: list[int],
    db_vals: list[int],
) -> list[int]:
    cache = dict(zip(cache_keys, cache_vals))
    db = dict(zip(db_keys, db_vals))
    out: list[int] = []
    for k in gets:
        if k in cache:
            out.append(cache[k])
        elif k in db:
            out.append(db[k])
        else:
            out.append(-1)
    return out
