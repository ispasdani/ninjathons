function generateParens(n) {
  const out = [];
  function bt(opened, closed, cur) {
    if (opened === n && closed === n) {
      out.push(cur.join(""));
      return;
    }
    if (opened < n) {
      cur.push("(");
      bt(opened + 1, closed, cur);
      cur.pop();
    }
    if (closed < opened) {
      cur.push(")");
      bt(opened, closed + 1, cur);
      cur.pop();
    }
  }
  bt(0, 0, []);
  return out.sort();
}
