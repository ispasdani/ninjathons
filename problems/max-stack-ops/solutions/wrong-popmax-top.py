# popMax pops top even when not maximum.
def max_stack(ops: list[int], vals: list[int]) -> list[int]:
    stack = []
    vi = 0
    out = []
    for op in ops:
        if op == 0:
            stack.append(vals[vi])
            vi += 1
        elif op == 1:
            out.append(stack.pop())
        elif op == 2:
            out.append(stack[-1])
        elif op == 3:
            out.append(max(stack))
        else:
            out.append(stack.pop())
    return out
