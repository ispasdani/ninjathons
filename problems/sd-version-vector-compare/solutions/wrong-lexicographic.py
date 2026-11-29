def compare_versions(a: list[int], b: list[int]) -> str:
    if a < b: return "before"
    if a > b: return "after"
    return "equal"
