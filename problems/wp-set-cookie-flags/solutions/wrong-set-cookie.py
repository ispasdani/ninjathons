def set_cookie_flags(name: str, value: str, secure: bool, http_only: bool) -> str:
    return name + '=' + value
