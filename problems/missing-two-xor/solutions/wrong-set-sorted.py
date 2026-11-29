# Only reports the smallest missing number, duplicated — wrong when two are missing.
def missing_two(nums: list[int], n: int) -> list[int]:
    s = set(nums)
    for i in range(1, n + 1):
        if i not in s:
            return [i, i]
    return [0, 0]
