function buildQuery(keys, values) {
  return keys.map((k, i) => k + "=" + values[i]).join("&");
}
