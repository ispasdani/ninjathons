def binary_no_adj(n: int) -> list[str]:
    if n == 0:
        return [""]
    prev = ["0", "1"]
    for _ in range(1, n):
        nxt: list[str] = []
        for s in prev:
            nxt.append(s + "0")
            if s[-1] != "1":
                nxt.append(s + "1")
        prev = nxt
    return sorted(prev)
