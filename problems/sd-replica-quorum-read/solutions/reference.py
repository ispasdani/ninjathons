def quorum_read(values: list[int], valid: list[bool], r: int) -> int:
    from collections import Counter

    picked: list[int] = []
    for v, ok in zip(values, valid):
        if ok:
            picked.append(v)
            if len(picked) == r:
                break
    if len(picked) < r:
        return -1
    counts = Counter(picked)
    best_val, best_cnt = None, 0
    ties = False
    for val, cnt in counts.items():
        if cnt > best_cnt:
            best_val, best_cnt, ties = val, cnt, False
        elif cnt == best_cnt:
            ties = True
    return -1 if ties else int(best_val)
