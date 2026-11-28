function titleCase(text) {
  const small = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to"]);
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words
    .map((w, i) => {
      const lower = w.toLowerCase();
      if (i !== 0 && i !== words.length - 1 && small.has(lower)) return lower;
      if (/[A-Z]/.test(w.slice(1))) return w;
      return lower.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("-");
    })
    .join(" ");
}
