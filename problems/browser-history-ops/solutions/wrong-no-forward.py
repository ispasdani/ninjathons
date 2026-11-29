# Ignores forward stack after visit.
def browser_history(ops: list[str], args: list[str]) -> list[str]:
    cur = args[0]
    back = []
    out = [cur]
    for i in range(1, len(ops)):
        if ops[i] == "visit":
            back.append(cur)
            cur = args[i]
        elif ops[i] == "back":
            steps = int(args[i])
            while steps > 0 and back:
                cur = back.pop()
                steps -= 1
        elif ops[i] == "forward":
            pass
        out.append(cur)
    return out
