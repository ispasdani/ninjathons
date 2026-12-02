function thermometerCode(n, width) {
  const k = Math.max(0, Math.min(n, width));
  return [...Array(k).fill(1), ...Array(width - k).fill(0)];
}

