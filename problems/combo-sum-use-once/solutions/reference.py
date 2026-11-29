def combination_sum2(candidates: list[int], target: int) -> list[str]:
    candidates.sort()
    out: list[str] = []
    path: list[int] = []

    def dfs(i: int, remain: int) -> None:
        if remain == 0:
            out.append(",".join(str(x) for x in path))
            return
        if remain < 0:
            return
        for j in range(i, len(candidates)):
            if j > i and candidates[j] == candidates[j - 1]:
                continue
            path.append(candidates[j])
            dfs(j + 1, remain - candidates[j])
            path.pop()

    dfs(0, target)
    return sorted(out)
