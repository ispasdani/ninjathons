def group_by_key(keys: list[str], vals: list[int]) -> list[str]:
    return [f'{k}:{v}' for k, v in zip(keys, vals)]
