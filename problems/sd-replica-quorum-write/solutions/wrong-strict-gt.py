def quorum_write(n: int, ack: list[int], w: int) -> bool:
    return sum(ack) > w
