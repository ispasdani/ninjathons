def sliding_window_rate(limit: int, window: int, times: list[int]) -> list[bool]:
    return [i < limit for i in range(len(times))]
