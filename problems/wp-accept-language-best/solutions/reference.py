def best_language(header: str, available: list[str]) -> str:
    avail = {a.lower() for a in available}
    lookup = {a.lower(): a for a in available}
    for part in header.split(","):
        tag = part.strip().split(";", 1)[0].strip()
        if not tag:
            continue
        low = tag.lower()
        if low in avail:
            return lookup[low]
    return ''
