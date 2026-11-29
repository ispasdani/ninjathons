function myCalendar(starts, ends) {
  const booked = [];
  const out = [];
  for (let i = 0; i < starts.length; i++) {
    const s = starts[i];
    const e = ends[i];
    let ok = true;
    for (const [bs, be] of booked) {
      if (!(e <= bs || be <= s)) {
        ok = false;
        break;
      }
    }
    if (ok) booked.push([s, e]);
    out.push(ok);
  }
  return out;
}
