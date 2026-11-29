def cache_key(
    host: str, path: str, query_keys: list[str], query_vals: list[str]
) -> str:
    base = host + path
    if not query_keys:
        return base
    pairs = sorted(zip(query_keys, query_vals), key=lambda p: p[0])
    qs = "&".join(f"{k}={v}" for k, v in pairs)
    return f"{base}?{qs}"
