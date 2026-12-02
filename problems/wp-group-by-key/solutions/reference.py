def group_by_key(keys: list[str], vals: list[int]) -> list[str]:
    groups: dict[str, list[int]] = {}
    for k, v in zip(keys, vals):
        groups.setdefault(k, []).append(v)
    return [f"{k}:{','.join(str(x) for x in groups[k])}" for k in sorted(groups)]
