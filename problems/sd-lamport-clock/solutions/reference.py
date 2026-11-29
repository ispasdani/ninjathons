def lamport_tick(ops: list[int], times: list[int]) -> list[int]:
    clock = 0
    out: list[int] = []
    for i, op in enumerate(ops):
        if op == 0:
            clock += 1
            out.append(clock)
        elif op == 1:
            out.append(clock)
        else:
            clock = max(clock, times[i]) + 1
            out.append(clock)
    return out
