def sticky_balance(n_servers: int, session_ids: list[str]) -> list[int]:
    return [len(s) % n_servers for s in session_ids]
