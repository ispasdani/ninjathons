def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2:
        return False
    half = total // 2
    dp = {0}
    for x in nums:
        dp |= {s + x for s in dp if s + x <= half}
    return half in dp
