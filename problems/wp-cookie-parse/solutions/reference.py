def parse_cookie(header: str) -> list[str]:
    out: list[str] = []
    for part in header.split(";"):
        part = part.strip()
        if not part or "=" not in part:
            continue
        key, _, val = part.partition("=")
        key = key.strip()
        if not key:
            continue
        out.append(f"{key}={val.strip()}")
    return sorted(out)
