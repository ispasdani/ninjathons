def coalesce_gets(ops: list[int], keys: list[int]) -> list[int]:
    inflight: dict[int, int] = {}
    out: list[int] = []
    req = 0
    ki = 0
    for op in ops:
        k = keys[ki]
        ki += 1
        if op == 0:
            if k in inflight:
                out.append(inflight[k])
            else:
                inflight[k] = req
                out.append(req)
            req += 1
        else:
            inflight.pop(k, None)
    return out
