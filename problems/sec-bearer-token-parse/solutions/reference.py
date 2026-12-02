def parse_bearer(header: str) -> str:
    if not header.startswith("Bearer "):
        return ""
    return header[7:]
