function shortCode(n) {
  const alpha = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (n === 0) return alpha[0];
  let x = n, s = "";
  while (x > 0) { s = alpha[x % 62] + s; x = Math.floor(x / 62); }
  return s;
}
