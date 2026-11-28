function nestedSum(json) {
  function sum(value, depth) {
    if (Array.isArray(value)) return value.reduce((s, v) => s + sum(v, depth + 1), 0);
    return value * depth;
  }
  return sum(JSON.parse(json), 1);
}
