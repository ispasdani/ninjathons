def hmac_sign(message: str, key: str) -> int:
    if not key:
        return 0
    total = 0
    for i, ch in enumerate(message):
        total += (ord(ch) * (i + 1)) ^ ord(key[i % len(key)])
    return total


def hmac_verify(message: str, key: str, signature: int) -> bool:
    return hmac_sign(message, key) == signature