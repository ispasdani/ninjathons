def hash_password(password: str, salt: str, rounds: int) -> str:
    h = password + salt
    for _ in range(rounds):
        h = str(sum(ord(c) for c in h))
    return f"{h}:{salt}"
