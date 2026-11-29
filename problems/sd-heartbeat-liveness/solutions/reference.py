def heartbeat_alive(timeout: int, last_beat: list[int], now: int) -> list[bool]:
    return [now - lb <= timeout for lb in last_beat]
