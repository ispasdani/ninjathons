function dueLabels(today, dates) {
  const day = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86400000;
  const t = day(today);
  return dates.map((d) => {
    const diff = day(d) - t;
    if (diff < -1) return "overdue by " + -diff + " days";
    if (diff === -1) return "overdue by 1 day";
    if (diff === 0) return "today";
    if (diff === 1) return "tomorrow";
    if (diff < 7) return "in " + diff + " days";
    const weeks = Math.round(diff / 7);
    return weeks === 1 ? "in 1 week" : "in " + weeks + " weeks";
  });
}
