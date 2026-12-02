def build_query(keys: list[str], values: list[str]) -> str:
    return keys[0] + '=' + values[0] if keys else ''
