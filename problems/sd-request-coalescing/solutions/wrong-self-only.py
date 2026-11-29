def coalesce_gets(ops: list[int], keys: list[int]) -> list[int]:
    out, ki, req = [], 0, 0
    for op in ops:
        keys[ki]; ki += 1
        if op == 0:
            out.append(req)
            req += 1
    return out
