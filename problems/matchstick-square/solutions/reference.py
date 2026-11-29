def makesquare(matchsticks: list[int]) -> bool:
    if not matchsticks:
        return False
    total = sum(matchsticks)
    if total % 4:
        return False
    side = total // 4
    sticks = sorted(matchsticks, reverse=True)
    sides = [0, 0, 0, 0]

    def bt(i: int) -> bool:
        if i == len(sticks):
            return sides[0] == side
        v = sticks[i]
        seen: set[int] = set()
        for j in range(4):
            if sides[j] in seen or sides[j] + v > side:
                continue
            seen.add(sides[j])
            sides[j] += v
            if bt(i + 1):
                sides[j] -= v
                return True
            sides[j] -= v
        return False

    return bt(0)
