def levenshtein(a: str, b: str) -> int:
    prev = list(range(len(b) + 1))
    for i, ch in enumerate(a, 1):
        cur = [i]
        for j, ch2 in enumerate(b, 1):
            cost = 0 if ch == ch2 else 1
            cur.append(min(prev[j - 1] + cost, prev[j] + 1, cur[j - 1] + 1))
        prev = cur
    return prev[-1]


