function tokenize(text) {
  return text.toLowerCase().split(/[^a-zA-Z]+/).filter(Boolean);
}

