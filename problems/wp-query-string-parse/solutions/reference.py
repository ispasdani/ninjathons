def parse_query(qs: str) -> list[str]:
    out: list[str] = []
    if not qs:
        return []
    for part in qs.split("&"):
        if not part or "=" not in part:
            continue
        key, _, val = part.partition("=")
        if not key:
            continue
        out.append(f"{key}={val}")
    return sorted(out)
