function contrastReport(foreground, background) {
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
      const s = v / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  const a = lum(foreground), b = lum(background);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const r = Math.floor(ratio * 100) / 100;
  const levels = [];
  if (ratio >= 7) levels.push("AAA");
  if (ratio >= 4.5) levels.push("AA");
  if (ratio >= 3) levels.push("AA large");
  return r.toFixed(2) + " " + (levels.length ? levels.join(", ") : "fail");
}
