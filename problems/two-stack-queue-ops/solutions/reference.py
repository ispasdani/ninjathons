def run_queue(ops: list[int], vals: list[int]) -> list[int]:
    in_stack: list[int] = []
    out_stack: list[int] = []
    vi = 0
    out: list[int] = []

    def pour() -> None:
        while in_stack:
            out_stack.append(in_stack.pop())

    for op in ops:
        if op == 0:
            in_stack.append(vals[vi])
            vi += 1
        else:
            if not out_stack:
                pour()
            out.append(out_stack.pop())
    return out
