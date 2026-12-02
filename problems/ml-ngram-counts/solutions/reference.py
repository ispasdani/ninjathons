def ngram_counts(tokens: list[str], n: int) -> list[str]:
    if n <= 0 or len(tokens) < n:
        return []
    counts: dict[str, int] = {}
    for i in range(len(tokens) - n + 1):
        g = " ".join(tokens[i : i + n])
        counts[g] = counts.get(g, 0) + 1
    return [f"{g}:{counts[g]}" for g in sorted(counts)]


