def idempotent_apply(keys: list[str], values: list[int]) -> list[int]:
    seen: dict[str, int] = {}
    out: list[int] = []
    for k, v in zip(keys, values):
        if k in seen:
            out.append(seen[k])
        else:
            seen[k] = v
            out.append(v)
    return out
