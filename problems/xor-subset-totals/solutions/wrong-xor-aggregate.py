# XORs all subsets together instead of summing each subset XOR.
def subset_xor_sum(nums: list[int]) -> int:
    acc = 0
    for mask in range(1 << len(nums)):
        x = 0
        for i, v in enumerate(nums):
            if (mask >> i) & 1:
                x ^= v
        acc ^= x
    return acc
