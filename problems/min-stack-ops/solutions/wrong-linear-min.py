# Returns the maximum instead of the minimum on getMin.
def min_stack(ops: list[int], vals: list[int]) -> list[int]:
    stack = []
    vi = 0
    out = []
    for op in ops:
        if op == 0:
            stack.append(vals[vi])
            vi += 1
        elif op == 1:
            stack.pop()
        elif op == 2:
            out.append(stack[-1])
        else:
            out.append(max(stack) if stack else 0)
    return out
