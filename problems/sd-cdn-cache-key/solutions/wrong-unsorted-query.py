def cache_key(host: str, path: str, query_keys: list[str], query_vals: list[str]) -> str:
    if not query_keys:
        return host + path
    qs = "&".join(f"{k}={v}" for k, v in zip(query_keys, query_vals))
    return f"{host}{path}?{qs}"
