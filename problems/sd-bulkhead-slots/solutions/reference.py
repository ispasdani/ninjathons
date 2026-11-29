def bulkhead(max_concurrent: int, ops: list[int]) -> list[bool]:
    inflight = 0
    out: list[bool] = []
    for op in ops:
        if op == 0:
            if inflight < max_concurrent:
                inflight += 1
                out.append(True)
            else:
                out.append(False)
        else:
            if inflight > 0:
                inflight -= 1
            out.append(True)
    return out
