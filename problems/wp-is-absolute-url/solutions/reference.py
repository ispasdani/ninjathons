def is_absolute_url(url: str) -> bool:
    u = url.strip()
    return u.startswith("http://") or u.startswith("https://")
