def unique_subsets(nums: list[int]) -> list[str]:
    # Ignores duplicate values in nums.
    out = []
    n = len(nums)
    for mask in range(1 << n):
        picked = [nums[i] for i in range(n) if mask & (1 << i)]
        out.append(",".join(str(x) for x in sorted(picked)))
    return sorted(out)
