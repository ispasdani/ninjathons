def browser_history(ops: list[str], args: list[str]) -> list[str]:
    cur = args[0]
    back: list[str] = []
    forward: list[str] = []
    out = [cur]
    for i in range(1, len(ops)):
        op = ops[i]
        if op == "visit":
            forward.clear()
            back.append(cur)
            cur = args[i]
            out.append(cur)
        elif op == "back":
            steps = int(args[i])
            steps = min(steps, len(back))
            while steps > 0:
                forward.append(cur)
                cur = back.pop()
                steps -= 1
            out.append(cur)
        else:
            steps = int(args[i])
            steps = min(steps, len(forward))
            while steps > 0:
                back.append(cur)
                cur = forward.pop()
                steps -= 1
            out.append(cur)
    return out
