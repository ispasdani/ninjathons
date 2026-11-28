function debounceFires(calls, wait) {
  const fires = [];
  let pending = null;
  for (const t of calls) {
    if (pending !== null && t >= pending) fires.push(pending);
    if (pending === null || t >= pending) pending = t + wait;
  }
  if (pending !== null) fires.push(pending);
  return fires;
}
