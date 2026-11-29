def cache_aside(gets, cache_keys, cache_vals, db_keys, db_vals):
    db = dict(zip(db_keys, db_vals))
    cache = dict(zip(cache_keys, cache_vals))
    return [db.get(k, cache.get(k, -1)) for k in gets]
