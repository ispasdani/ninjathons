def combination_sum2(candidates: list[int], target: int) -> list[str]:
    # Treats candidates as distinct even when values repeat.
    from itertools import combinations

    uniq = sorted(candidates)
    out = []
    for r in range(len(uniq) + 1):
        for comb in combinations(uniq, r):
            if sum(comb) == target:
                out.append(",".join(str(x) for x in comb))
    return sorted(out)
