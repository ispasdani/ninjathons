def debounce(times: list[int], window: int) -> list[int]:
    if not times:
        return []
    out = [times[0]]
    last = times[0]
    for t in times[1:]:
        if t - last >= window:
            out.append(t)
            last = t
    return out

