def short_code(n: int) -> str:
    alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if n == 0:
        return alphabet[0]
    digits: list[str] = []
    x = n
    while x > 0:
        digits.append(alphabet[x % 62])
        x //= 62
    return "".join(reversed(digits))
