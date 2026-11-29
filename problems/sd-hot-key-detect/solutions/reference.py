def hot_keys(keys: list[int], threshold: int) -> list[int]:
    from collections import Counter

    counts = Counter(keys)
    hot = sorted(k for k, c in counts.items() if c >= threshold)
    return hot
