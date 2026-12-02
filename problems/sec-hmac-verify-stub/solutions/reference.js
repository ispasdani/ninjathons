function hmacSign(message, key) {
  if (!key.length) return 0;
  let total = 0;
  for (let i = 0; i < message.length; i++) {
    total += (message.charCodeAt(i) * (i + 1)) ^ key.charCodeAt(i % key.length);
  }
  return total;
}

function hmacVerify(message, key, signature) {
  return hmacSign(message, key) === signature;
}