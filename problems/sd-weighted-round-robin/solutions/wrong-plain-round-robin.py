def weighted_rr(weights: list[int], request_count: int) -> list[int]:
    return [i % len(weights) for i in range(request_count)]
