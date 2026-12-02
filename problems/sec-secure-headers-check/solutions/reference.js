function missingSecurityHeaders(present) {
  const required = ["Content-Security-Policy", "X-Content-Type-Options", "X-Frame-Options", "Strict-Transport-Security", "Referrer-Policy"];
  const have = new Set(present);
  return required.filter((h) => !have.has(h)).sort();
}
