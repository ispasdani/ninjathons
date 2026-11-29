def exist(board: list[str], word: str) -> bool:
    if not board or not board[0] or not word:
        return False
    rows, cols = len(board), len(board[0])

    def dfs(r: int, c: int, i: int) -> bool:
        if i == len(word):
            return True
        if r < 0 or c < 0 or r >= rows or c >= cols or board[r][c] != word[i]:
            return False
        ch = board[r][c]
        row = board[r]
        board[r] = row[:c] + "*" + row[c + 1 :]
        ok = any(dfs(r + dr, c + dc, i + 1) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        board[r] = row[:c] + ch + row[c + 1 :]
        return ok

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))
