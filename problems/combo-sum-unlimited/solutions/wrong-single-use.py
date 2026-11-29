def combination_sum(candidates: list[int], target: int) -> list[str]:
    out = []
    for x in sorted(candidates):
        if x == target:
            out.append(str(x))
    return sorted(out)
