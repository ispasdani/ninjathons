def parse_basic_auth(header: str) -> list[str]:
    if not header.startswith("Basic "):
        return ["", ""]
    rest = header[6:]
    if ":" not in rest:
        return ["", ""]
    user, pw = rest.split(":", 1)
    if not user and not pw:
        return ["", ""]
    return [user, pw]
