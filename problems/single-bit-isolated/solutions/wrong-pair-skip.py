# Sorting breaks O(n) requirement but still wrong: returns first loner only after sort pairs.
def single_number(nums: list[int]) -> int:
    nums = sorted(nums)
    for i in range(0, len(nums), 2):
        if i + 1 >= len(nums) or nums[i] != nums[i + 1]:
            return nums[i]
    return nums[-1]
