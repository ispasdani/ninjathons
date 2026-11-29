def bulkhead(max_concurrent: int, ops: list[int]) -> list[bool]:
    return [True] * len(ops)
