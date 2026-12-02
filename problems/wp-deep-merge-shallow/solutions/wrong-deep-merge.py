def merge_shallow(a_keys: list[str], a_vals: list[int], b_keys: list[str], b_vals: list[int]) -> list[str]:
    return [f'{k}:{v}' for k, v in zip(a_keys, a_vals)]
