import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def next_greater(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [-1] * n
    st: list[int] = []
    for i in range(n):
        while st and nums[st[-1]] < nums[i]:
            res[st.pop()] = nums[i]
        st.append(i)
    return res
