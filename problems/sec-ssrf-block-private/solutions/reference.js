function ssrfHostBlocked(host) {
  const h = host.toLowerCase().trim();
  if (h === "localhost" || h === "metadata.google.internal" || h === "::1") return true;
  if (h === "127.0.0.1" || h === "169.254.169.254") return true;
  if (h.startsWith("10.")) return true;
  if (h.startsWith("192.168.")) return true;
  if (h.startsWith("172.")) {
    const parts = h.split(".");
    if (parts.length >= 2) {
      const second = Number(parts[1]);
      if (second >= 16 && second <= 31) return true;
    }
  }
  return false;
}
