def build_query(keys: list[str], values: list[str]) -> str:
    return "&".join(f"{k}={v}" for k, v in zip(keys, values))
