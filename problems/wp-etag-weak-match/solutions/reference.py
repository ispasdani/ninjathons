def etag_match(a: str, b: str) -> bool:
    def norm(s: str) -> str:
        s = s.strip()
        if s.startswith("W/"):
            s = s[2:].strip()
        if len(s) >= 2 and s[0] == '"' and s[-1] == '"':
            s = s[1:-1]
        return s

    return norm(a) == norm(b)
