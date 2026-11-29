import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def stock_span(prices: list[int]) -> list[int]:
    n = len(prices)
    span = [0] * n
    st: list[int] = []
    for i, p in enumerate(prices):
        while st and prices[st[-1]] <= p:
            st.pop()
        span[i] = i - (st[-1] if st else -1)
        st.append(i)
    return span
