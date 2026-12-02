function formatBytes(n) {
  if (n < 1024) return n + "B";
  if (n < 1024 * 1024) return Math.floor(n / 1024) + "KB";
  return Math.floor(n / 1024 / 1024) + "MB";
}
