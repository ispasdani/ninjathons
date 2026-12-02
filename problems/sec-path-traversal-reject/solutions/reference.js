function pathSafe(path) {
  if (path.includes("\u0000")) return false;
  if (path.startsWith("/") || path.startsWith("\\")) return false;
  const parts = path.replaceAll("\\", "/").split("/");
  return !parts.includes("..");
}
