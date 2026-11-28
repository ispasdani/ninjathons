function displayedResults(requests, ignoreStale) {
  const reqs = requests.map((r, i) => {
    const [query, sentAt, latency] = r.split(" ");
    return { query, sent: Number(sentAt), done: Number(sentAt) + Number(latency), i };
  });
  const out = [];
  const byDone = [...reqs].sort((a, b) => a.done - b.done || a.i - b.i);
  let shown = null;
  for (const r of byDone) {
    const latest = reqs.filter((x) => x.sent <= r.done).reduce((a, b) => (b.sent > a.sent || (b.sent === a.sent && b.i > a.i) ? b : a));
    if (ignoreStale && reqs.some((x) => x.sent > r.sent && x.done <= r.done)) continue;
    shown = r.query;
    out.push(r.done + " " + shown);
  }
  out.push("final " + (shown ?? "none"));
  return out;
}
