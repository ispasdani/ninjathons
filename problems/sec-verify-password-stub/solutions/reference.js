function hashPassword(password, salt, rounds) {
  let h = password + salt;
  for (let r = 0; r < rounds; r++) {
    let sum = 0;
    for (let i = 0; i < h.length; i++) sum += h.charCodeAt(i);
    h = String(sum);
  }
  return h + ":" + salt;
}

function verifyPassword(password, stored) {
  const idx = stored.lastIndexOf(":");
  if (idx < 0) return false;
  const digest = stored.slice(0, idx);
  const salt = stored.slice(idx + 1);
  return hashPassword(password, salt, 1) === digest + ":" + salt;
}