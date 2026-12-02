def parse_bytes_range(header: str, size: int) -> list[int]:
    h = header.strip()
    if not h.lower().startswith("bytes="):
        return []
    spec = h.split("=", 1)[1].strip()
    if size <= 0:
        return []
    if spec.startswith("-"):
        try:
            suffix = int(spec[1:])
        except ValueError:
            return []
        if suffix < 0:
            return []
        start = max(0, size - suffix)
        return [start, size - 1]
    if "-" not in spec:
        return []
    left, right = spec.split("-", 1)
    try:
        if right == "":
            return []
        start = int(left) if left != "" else 0
        end = int(right)
    except ValueError:
        return []
    start = max(0, min(start, size - 1))
    end = max(0, min(end, size - 1))
    if start > end:
        return []
    return [start, end]
