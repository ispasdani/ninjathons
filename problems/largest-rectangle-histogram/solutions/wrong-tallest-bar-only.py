import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_largest_rectangle_area_max_block(heights: list[int]) -> int:
    return max(heights) if heights else 0
