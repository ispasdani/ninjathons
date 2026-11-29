def event_log(ops: list[int], payloads: list[int]) -> list[int]:
    log = []
    out = []
    for op, p in zip(ops, payloads):
        if op == 0:
            log.append(p)
            out.append(len(log))
        else:
            out.append(log[p - 1] if 1 <= p <= len(log) else -1)
    return out
