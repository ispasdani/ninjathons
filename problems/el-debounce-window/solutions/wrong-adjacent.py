def debounce(times: list[int], window: int) -> list[int]:
    if not times:
        return []
    out = [times[0]]
    for i in range(1, len(times)):
        if times[i] - times[i - 1] >= window:
            out.append(times[i])
    return out

