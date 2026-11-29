def event_log(ops: list[int], payloads: list[int]) -> list[int]:
    log: list[int] = []
    out: list[int] = []
    for op, p in zip(ops, payloads):
        if op == 0:
            log.append(p)
            out.append(len(log) - 1)
        else:
            out.append(log[p] if 0 <= p < len(log) else -1)
    return out
