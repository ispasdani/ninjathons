def restore_ip(s: str) -> list[str]:
    out: list[str] = []

    def ok(seg: str) -> bool:
        if not seg or len(seg) > 3 or (len(seg) > 1 and seg[0] == "0"):
            return False
        return int(seg) <= 255

    def dfs(i: int, parts: list[str]) -> None:
        if len(parts) == 4:
            if i == len(s):
                out.append(".".join(parts))
            return
        for j in range(i + 1, min(i + 4, len(s) + 1)):
            seg = s[i:j]
            if ok(seg):
                dfs(j, parts + [seg])

    dfs(0, [])
    return sorted(out)
