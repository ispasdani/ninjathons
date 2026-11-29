def unique_subsets(nums: list[int]) -> list[str]:
    nums.sort()
    out: list[str] = []
    path: list[int] = []

    def dfs(start: int) -> None:
        out.append(",".join(str(x) for x in path))
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            dfs(i + 1)
            path.pop()

    dfs(0)
    return sorted(out)
