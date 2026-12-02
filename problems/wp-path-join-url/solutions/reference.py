def join_url_path(base: str, rel: str) -> str:
    b = base.rstrip("/")
    r = rel.lstrip("/")
    if not b:
        return r
    if not r:
        return b
    return f"{b}/{r}" 
