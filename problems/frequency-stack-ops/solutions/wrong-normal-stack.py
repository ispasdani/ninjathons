# Pop always removes stack top ignoring frequency.
def freq_stack(ops: list[int], vals: list[int]) -> list[int]:
    stack = []
    vi = 0
    out = []
    for op in ops:
        if op == 0:
            stack.append(vals[vi])
            vi += 1
        else:
            out.append(stack.pop())
    return out
