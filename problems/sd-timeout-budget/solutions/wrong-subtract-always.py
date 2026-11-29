def timeout_budget(budget_ms: int, spent: list[int]) -> list[bool]:
    out = []
    rem = budget_ms
    for s in spent:
        out.append(True)
        rem -= s
    return out
