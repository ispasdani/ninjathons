function hasRequiredClaims(keys, required) {
  const set = new Set(keys);
  return required.every((r) => set.has(r));
}
