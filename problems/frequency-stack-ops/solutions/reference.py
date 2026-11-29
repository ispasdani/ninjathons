def freq_stack(ops: list[int], vals: list[int]) -> list[int]:
    from collections import defaultdict

    freq: dict[int, int] = defaultdict(int)
    buckets: dict[int, list[int]] = defaultdict(list)
    max_f = 0
    vi = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            v = vals[vi]
            vi += 1
            freq[v] += 1
            f = freq[v]
            buckets[f].append(v)
            max_f = max(max_f, f)
        else:
            v = buckets[max_f].pop()
            freq[v] -= 1
            out.append(v)
            if not buckets[max_f]:
                max_f -= 1
    return out
