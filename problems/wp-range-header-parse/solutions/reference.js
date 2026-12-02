function parseBytesRange(header, size) {
  const h = header.trim();
  if (!h.toLowerCase().startsWith("bytes=")) return [];
  const spec = h.slice(h.indexOf("=") + 1).trim();
  if (size <= 0) return [];
  if (spec.startsWith("-")) {
    const suffix = Number(spec.slice(1));
    if (!Number.isFinite(suffix) || suffix < 0) return [];
    const start = Math.max(0, size - suffix);
    return [start, size - 1];
  }
  const dash = spec.indexOf("-");
  if (dash < 0) return [];
  const left = spec.slice(0, dash);
  const right = spec.slice(dash + 1);
  if (right === "") return [];
  const start = left === "" ? 0 : Number(left);
  const end = Number(right);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return [];
  const s = Math.max(0, Math.min(start, size - 1));
  const e = Math.max(0, Math.min(end, size - 1));
  if (s > e) return [];
  return [s, e];
}
