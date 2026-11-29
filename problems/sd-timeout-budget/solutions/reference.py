def timeout_budget(budget_ms: int, spent: list[int]) -> list[bool]:
    remaining = budget_ms
    out: list[bool] = []
    for s in spent:
        ok = s <= remaining
        out.append(ok)
        if ok:
            remaining -= s
    return out
