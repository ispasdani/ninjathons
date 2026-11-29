import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def asteroid_collision(asteroids: list[int]) -> list[int]:
    st: list[int] = []
    for a in asteroids:
        if a > 0:
            st.append(a)
            continue
        while st and st[-1] > 0 and st[-1] < -a:
            st.pop()
        if st and st[-1] > 0 and st[-1] == -a:
            st.pop()
        elif not st or st[-1] < 0:
            st.append(a)
    return st
