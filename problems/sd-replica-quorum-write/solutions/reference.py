def quorum_write(n: int, ack: list[int], w: int) -> bool:
    _ = n
    return sum(ack) >= w
