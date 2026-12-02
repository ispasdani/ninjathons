def label_encode(items: list[str]) -> list[int]:
    seen: dict[str, int] = {}
    out = []
    for s in items:
        if s not in seen:
            seen[s] = len(seen)
        out.append(seen[s])
    return out

