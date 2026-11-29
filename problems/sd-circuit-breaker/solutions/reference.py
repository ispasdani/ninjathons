def circuit_breaker(failure_threshold: int, ops: list[int]) -> list[str]:
    closed = True
    failures = 0
    out: list[str] = []
    for op in ops:
        if closed:
            if op == 0:
                failures = 0
                out.append("ok")
            else:
                out.append("fail")
                failures += 1
                if failures >= failure_threshold:
                    closed = False
                    failures = 0
        elif op == 0:
            closed = True
            failures = 0
            out.append("ok")
        else:
            out.append("fail")
    return out
