def compare_versions(a: list[int], b: list[int]) -> str:
    all_le = all(x <= y for x, y in zip(a, b))
    all_ge = all(x >= y for x, y in zip(a, b))
    strict_lt = any(x < y for x, y in zip(a, b))
    strict_gt = any(x > y for x, y in zip(a, b))
    if a == b:
        return "equal"
    if all_le and strict_lt:
        return "before"
    if all_ge and strict_gt:
        return "after"
    return "concurrent"
