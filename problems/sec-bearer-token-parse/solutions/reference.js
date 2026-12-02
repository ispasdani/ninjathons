function parseBearer(header) {
  if (!header.startsWith("Bearer ")) return "";
  return header.slice(7);
}
