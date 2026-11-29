def find_maximum_xor(nums: list[int]) -> int:
    root = {}
    for num in nums:
        node = root
        for i in range(30, -1, -1):
            bit = (num >> i) & 1
            node = node.setdefault(bit, {})
    best = 0
    for num in nums:
        node = root
        cur = 0
        for i in range(30, -1, -1):
            bit = (num >> i) & 1
            opp = 1 - bit
            if opp in node:
                cur |= 1 << i
                node = node[opp]
            else:
                node = node[bit]
        best = max(best, cur)
    return best
