def exist(board: list[str], word: str) -> bool:
    for row in board:
        if word in row:
            return True
    return False
