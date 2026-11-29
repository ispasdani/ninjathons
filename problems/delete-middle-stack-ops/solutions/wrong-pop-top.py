# Deletes from top instead of middle.
def delete_middle(ops: list[int], vals: list[int]) -> list[int]:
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
            stack.pop()
        else:
            out.append(stack[-1])
    return out
