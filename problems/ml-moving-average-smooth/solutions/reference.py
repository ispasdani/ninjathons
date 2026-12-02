def moving_average(xs: list[int], window: int) -> list[int]:
    out = []
    for i in range(len(xs)):
        lo = max(0, i - window + 1)
        chunk = xs[lo : i + 1]
        out.append(sum(chunk) // len(chunk))
    return out


