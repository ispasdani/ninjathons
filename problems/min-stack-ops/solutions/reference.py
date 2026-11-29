def min_stack(ops: list[int], vals: list[int]) -> list[int]:
    stack: list[int] = []
    mins: list[int] = []
    vi = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            v = vals[vi]
            vi += 1
            stack.append(v)
            mins.append(v if not mins else min(v, mins[-1]))
        elif op == 1:
            stack.pop()
            mins.pop()
        elif op == 2:
            out.append(stack[-1])
        else:
            out.append(mins[-1])
    return out
