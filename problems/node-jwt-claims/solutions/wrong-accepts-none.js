function checkTokens(tokens, now, issuer, audience, leeway) {
  const b64 = (s) => {
    if (!/^[A-Za-z0-9_-]*$/.test(s)) throw new Error("malformed");
    let t = s.replace(/-/g, "+").replace(/_/g, "/");
    while (t.length % 4) t += "=";
    const bin = atob(t);
    return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
  };
  return tokens.map((token) => {
    const parts = token.split(".");
    if (parts.length !== 3) return "invalid: malformed";
    let header, payload;
    try { header = JSON.parse(b64(parts[0])); payload = JSON.parse(b64(parts[1])); } catch { return "invalid: malformed"; }
    if (header === null || typeof header !== "object" || payload === null || typeof payload !== "object") return "invalid: malformed";
    if (header.alg !== "HS256" && header.alg !== "none") return "invalid: algorithm " + String(header.alg) + " not allowed";
    if (typeof payload.exp !== "number") return "invalid: no expiry";
    if (now >= payload.exp + leeway) return "invalid: expired";
    if (typeof payload.nbf === "number" && now < payload.nbf - leeway) return "invalid: not yet valid";
    if (payload.iss !== issuer) return "invalid: wrong issuer";
    const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!aud.includes(audience)) return "invalid: wrong audience";
    return "valid for " + payload.sub;
  });
}
