function exist(board, word) {
  if (!board.length || !word) return false;
  const rows = board.length;
  const cols = board[0].length;
  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[i]) return false;
    const ch = board[r][c];
    board[r] = board[r].slice(0, c) + "*" + board[r].slice(c + 1);
    const ok =
      dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
    board[r] = board[r].slice(0, c) + ch + board[r].slice(c + 1);
    return ok;
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}
