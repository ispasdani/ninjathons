def hash_password(password: str, salt: str, rounds: int) -> str:
    h = password + salt
    for _ in range(rounds):
        h = str(sum(ord(c) for c in h))
    return f"{h}:{salt}"


def verify_password(password: str, stored: str) -> bool:
    if ":" not in stored:
        return False
    digest, salt = stored.rsplit(":", 1)
    return hash_password(password, salt, 1) == f"{digest}:{salt}"