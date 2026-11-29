def hot_keys(keys: list[int], threshold: int) -> list[int]:
    from collections import Counter
    c = Counter(keys)
    return [k for k, v in c.items() if v >= threshold]
