def unique_by_key(keys: list[str], vals: list[int]) -> list[int]:
    seen: set[str] = set()
    out: list[int] = []
    for k, v in zip(keys, vals):
        if k in seen:
            continue
        seen.add(k)
        out.append(v)
    return out
