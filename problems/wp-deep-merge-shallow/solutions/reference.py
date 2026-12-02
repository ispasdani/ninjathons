def merge_shallow(a_keys: list[str], a_vals: list[int], b_keys: list[str], b_vals: list[int]) -> list[str]:
    m: dict[str, int] = dict(zip(a_keys, a_vals))
    for k, v in zip(b_keys, b_vals):
        m[k] = v
    return [f"{k}:{m[k]}" for k in sorted(m)]
