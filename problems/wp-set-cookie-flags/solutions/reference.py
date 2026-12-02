def set_cookie_flags(name: str, value: str, secure: bool, http_only: bool) -> str:
    s = f"{name}={value}"
    if secure:
        s += "; Secure"
    if http_only:
        s += "; HttpOnly"
    return s
