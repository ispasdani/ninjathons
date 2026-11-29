def lamport_tick(ops: list[int], times: list[int]) -> list[int]:
    clock = 0
    out = []
    for i, op in enumerate(ops):
        if op == 0: clock += 1
        elif op == 2: clock += 1
        out.append(clock)
    return out
