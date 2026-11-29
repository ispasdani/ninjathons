def load_shed(max_inflight: int, ops: list[int]) -> list[bool]:
    inflight = 0
    out: list[bool] = []
    for op in ops:
        if op == 0:
            ok = inflight < max_inflight
            out.append(ok)
            if ok:
                inflight += 1
        else:
            inflight = max(0, inflight - 1)
    return out
