function hashPassword(password, salt, rounds) {
  let h = password + salt;
  for (let r = 0; r < rounds; r++) {
    let sum = 0;
    for (let i = 0; i < h.length; i++) sum += h.charCodeAt(i);
    h = String(sum);
  }
  return h + ":" + salt;
}
