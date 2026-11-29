import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def wrong_can_complete_circuit_zero(gas: list[int], cost: list[int]) -> int:
    return 0 if sum(gas) >= sum(cost) else -1
