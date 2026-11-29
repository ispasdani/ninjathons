from collections import Counter


def tile_possibilities(tiles: str) -> int:
    freq = Counter(tiles)
    letters = sorted(freq)
    seen: set[str] = set()

    def dfs(rem: Counter, path: list[str]) -> None:
        if path:
            seen.add("".join(path))
        for ch in letters:
            if rem[ch] <= 0:
                continue
            rem[ch] -= 1
            path.append(ch)
            dfs(rem, path)
            path.pop()
            rem[ch] += 1

    dfs(freq.copy(), [])
    return len(seen)
