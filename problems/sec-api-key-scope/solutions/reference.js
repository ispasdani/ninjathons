function apiKeyAllows(scopes, needed) {
  if (scopes.includes("*")) return true;
  return scopes.includes(needed);
}
