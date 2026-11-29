function asteroidCollision(asteroids) {
  const st = [];
  for (const a of asteroids) {
    if (a > 0) { st.push(a); continue; }
    while (st.length && st[st.length - 1] > 0 && st[st.length - 1] < -a) st.pop();
    if (st.length && st[st.length - 1] > 0 && st[st.length - 1] === -a) st.pop();
    else if (!st.length || st[st.length - 1] < 0) st.push(a);
  }
  return st;
}
