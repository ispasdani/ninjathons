def rebalance_moves(from_counts: list[int], to_counts: list[int]) -> int:
    return sum(abs(a - b) for a, b in zip(from_counts, to_counts)) // 2
