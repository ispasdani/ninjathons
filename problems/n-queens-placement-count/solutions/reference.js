function totalNQueens(n) {
  let count = 0;
  const cols = new Set();
  const d1 = new Set();
  const d2 = new Set();
  function bt(row) {
    if (row === n) {
      count++;
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || d1.has(row - col) || d2.has(row + col)) continue;
      cols.add(col);
      d1.add(row - col);
      d2.add(row + col);
      bt(row + 1);
      d2.delete(row + col);
      d1.delete(row - col);
      cols.delete(col);
    }
  }
  bt(0);
  return count;
}
