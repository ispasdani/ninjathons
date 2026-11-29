def idempotent_apply(keys: list[str], values: list[int]) -> list[int]:
    seen: dict[str, int] = {}
    out = []
    for k, v in zip(keys, values):
        seen[k] = v
        out.append(v)
    return out
