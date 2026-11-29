def load_shed(max_inflight: int, ops: list[int]) -> list[bool]:
    return [op == 0 for op in ops]
