def partition_pal(s: str) -> list[str]:
    out: list[str] = []
    path: list[str] = []
    n = len(s)

    def pal(lo: int, hi: int) -> bool:
        while lo < hi:
            if s[lo] != s[hi]:
                return False
            lo += 1
            hi -= 1
        return True

    def dfs(start: int) -> None:
        if start == n:
            out.append("|".join(path))
            return
        for end in range(start + 1, n + 1):
            if pal(start, end - 1):
                path.append(s[start:end])
                dfs(end)
                path.pop()

    dfs(0)
    return sorted(out)
