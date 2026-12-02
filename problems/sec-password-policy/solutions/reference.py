def password_policy(password: str, min_len: int) -> list[bool]:
    return [
        len(password) >= min_len,
        any(c.islower() for c in password),
        any(c.isupper() for c in password),
        any(c.isdigit() for c in password),
        any(not c.isalnum() for c in password),
    ]
