def can_subset_sum(nums: list[int], target: int) -> bool:
    dp = {0}
    for x in nums:
        dp |= {s + x for s in dp}
    return target in dp
