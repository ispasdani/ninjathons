def unique_by_key(keys: list[str], vals: list[int]) -> list[int]:
    return list(dict(zip(keys, vals)).values())
