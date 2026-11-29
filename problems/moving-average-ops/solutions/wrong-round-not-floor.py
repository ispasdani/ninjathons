# Uses floating round instead of floor toward zero for negatives.
def moving_average(size: int, values: list[int]) -> list[int]:
    window = []
    out = []
    for v in values:
        window.append(v)
        if len(window) > size:
            window.pop(0)
        out.append(int(round(sum(window) / len(window))))
    return out
