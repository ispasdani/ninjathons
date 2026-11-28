function toyHash(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
function derive(password, salt, cost) {
  let h = toyHash(salt + password);
  for (let i = 0; i < 2 ** cost; i++) h = toyHash(h + salt);
  return h;
}
function verifyPasswords(stored, attempts, currentCost) {
  return attempts.map((a, i) => {
    const parts = stored[i].split("$");
    if (parts.length !== 5 || parts[0] !== "" || parts[1] !== "toy") return "invalid hash";
    const cost = Number(parts[2]), salt = parts[3], hash = parts[4];
    if (!/^\d+$/.test(parts[2]) || cost < 1 || cost > 16 || !/^[0-9a-f]{8}$/.test(hash) || !/^[A-Za-z0-9]{4,}$/.test(salt)) return "invalid hash";
    let diff = 0;
    const computed = derive(a, salt, cost);
    for (let k = 0; k < 8; k++) diff |= computed.charCodeAt(k) ^ hash.charCodeAt(k);
    if (diff !== 0) return "wrong password";
    return cost < currentCost ? "ok, rehash to cost " + currentCost : "ok";
  });
}
