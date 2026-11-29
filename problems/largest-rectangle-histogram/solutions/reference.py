import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def largest_rectangle_area(heights: list[int]) -> int:
    stack: list[int] = []
    best = 0
    heights = heights + [0]
    for i, h in enumerate(heights):
        while stack and heights[stack[-1]] > h:
            idx = stack.pop()
            left = stack[-1] if stack else -1
            best = max(best, heights[idx] * (i - left - 1))
        stack.append(i)
    return best
