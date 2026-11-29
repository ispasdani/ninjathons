def circuit_breaker(failure_threshold: int, ops: list[int]) -> list[str]:
    closed, fails, out = True, 0, []
    for op in ops:
        if closed:
            if op == 0:
                fails = 0
                out.append("ok")
            else:
                fails += 1
                out.append("ok")
                if fails >= failure_threshold:
                    closed = False
        elif op == 0:
            closed = True
            out.append("ok")
        else:
            out.append("ok")
    return out
