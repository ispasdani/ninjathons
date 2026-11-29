def is_additive_number(num: str) -> bool:
    if len(num) < 3:
        return False

    def lead(s: str) -> bool:
        return not (len(s) > 1 and s[0] == "0")

    def dfs(i: int, a: int, b: int) -> bool:
        if i == len(num):
            return True
        for j in range(i + 1, len(num) + 1):
            part = num[i:j]
            if not lead(part):
                break
            if int(part) != a + b:
                continue
            if dfs(j, b, int(part)):
                return True
        return False

    for i in range(1, len(num)):
        first = num[:i]
        if not lead(first):
            break
        for j in range(i + 1, len(num)):
            second = num[i:j]
            if not lead(second):
                break
            if dfs(j, int(first), int(second)):
                return True
    return False
