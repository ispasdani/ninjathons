function rotateToken(oldTokens, index, newToken) {
  const out = [...oldTokens];
  if (index >= 0 && index < out.length) out[index] = newToken;
  return out;
}
