def max_stack(ops: list[int], vals: list[int]) -> list[int]:
    stack: list[int] = []
    maxs: list[int] = []
    vi = 0
    out: list[int] = []

    def push(v: int) -> None:
        nonlocal stack, maxs
        stack.append(v)
        maxs.append(v if not maxs else max(v, maxs[-1]))

    for op in ops:
        if op == 0:
            push(vals[vi])
            vi += 1
        elif op == 1:
            out.append(stack.pop())
            maxs.pop()
        elif op == 2:
            out.append(stack[-1])
        elif op == 3:
            out.append(maxs[-1])
        else:
            m = maxs[-1]
            maxs.pop()
            buf: list[int] = []
            while stack[-1] != m:
                buf.append(stack.pop())
                maxs.pop()
            out.append(stack.pop())
            for v in reversed(buf):
                push(v)
    return out
