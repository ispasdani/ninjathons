import bisect
import heapq
import math
from collections import Counter, defaultdict, deque

def find_substring(s: str, words: list[str]) -> list[int]:
    if not words:
        return []
    wlen = len(words[0])
    nwords = len(words)
    need = len(words) * wlen
    if need > len(s):
        return []
    freq = Counter(words)
    out: list[int] = []
    for start in range(wlen):
        left = start
        counts: dict[str, int] = defaultdict(int)
        used = 0
        for r in range(start, len(s) - wlen + 1, wlen):
            w = s[r : r + wlen]
            if w not in freq:
                counts.clear()
                used = 0
                left = r + wlen
                continue
            counts[w] += 1
            used += 1
            while counts[w] > freq[w]:
                lw = s[left : left + wlen]
                counts[lw] -= 1
                used -= 1
                left += wlen
            if used == nwords:
                out.append(left)
    return sorted(out)
