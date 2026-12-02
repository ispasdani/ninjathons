def constant_time_compare(a: str, b: str) -> bool:
    if len(a) != len(b):
        return False
    acc = 0
    for i in range(len(a)):
        acc |= ord(a[i]) ^ ord(b[i])
    return acc == 0
