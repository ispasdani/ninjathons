def delayed_queue(
    ops: list[int], ids: list[int], ready_at: list[int], now: list[int]
) -> list[int]:
    pending: list[tuple[int, int]] = []
    ii = ri = ni = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            pending.append((ready_at[ri], ids[ii]))
            ii += 1
            ri += 1
        else:
            t = now[ni]
            ni += 1
            pending.sort()
            found = -1
            for idx, (ra, id_) in enumerate(pending):
                if ra <= t:
                    found = id_
                    pending.pop(idx)
                    break
            out.append(found)
    return out
