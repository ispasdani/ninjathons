def missing_two(nums: list[int], n: int) -> list[int]:
    xor_all = 0
    for i in range(1, n + 1):
        xor_all ^= i
    for x in nums:
        xor_all ^= x
    diff = xor_all & -xor_all
    a = b = 0
    for i in range(1, n + 1):
        if i & diff:
            a ^= i
        else:
            b ^= i
    for x in nums:
        if x & diff:
            a ^= x
        else:
            b ^= x
    return [min(a, b), max(a, b)]
