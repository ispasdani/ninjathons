def generate_parens(n: int) -> list[str]:
    out: list[str] = []

    def bt(opened: int, closed: int, cur: list[str]) -> None:
        if opened == n and closed == n:
            out.append("".join(cur))
            return
        if opened < n:
            cur.append("(")
            bt(opened + 1, closed, cur)
            cur.pop()
        if closed < opened:
            cur.append(")")
            bt(opened, closed + 1, cur)
            cur.pop()

    bt(0, 0, [])
    return sorted(out)
