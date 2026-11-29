def moving_average(size: int, values: list[int]) -> list[int]:
    window: list[int] = []
    out: list[int] = []
    for v in values:
        window.append(v)
        if len(window) > size:
            window.pop(0)
        out.append(sum(window) // len(window))
    return out
