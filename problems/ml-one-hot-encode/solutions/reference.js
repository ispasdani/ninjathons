function oneHotEncode(labels, nClasses) {
  const out = new Array(labels.length * nClasses).fill(0);
  for (let i = 0; i < labels.length; i++) {
    out[i * nClasses + labels[i]] = 1;
  }
  return out;
}

