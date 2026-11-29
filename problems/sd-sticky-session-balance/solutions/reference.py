def sticky_balance(n_servers: int, session_ids: list[str]) -> list[int]:
    out: list[int] = []
    for sid in session_ids:
        h = sum(ord(c) for c in sid)
        out.append(h % n_servers)
    return out
