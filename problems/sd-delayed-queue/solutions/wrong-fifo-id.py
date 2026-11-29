def delayed_queue(ops: list[int], ids: list[int], ready_at: list[int], now: list[int]) -> list[int]:
    pending, ii, ri, ni, out = [], 0, 0, 0, []
    for op in ops:
        if op == 0:
            pending.append(ids[ii]); ii += 1; ri += 1
        else:
            out.append(pending.pop(0) if pending and ready_at[ni] <= now[ni] else -1); ni += 1
    return out
