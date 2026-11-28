function loginAttempts(users, attempts, maxFailures, windowSec, lockSec) {
  const accounts = new Map(users.map((u) => { const [name, pw] = u.split(":"); return [name.toLowerCase(), pw]; }));
  const failures = new Map(), lockedUntil = new Map();
  return attempts.map((a) => {
    const [time, rawName, password] = a.split(" ");
    const t = Number(time);
    const name = rawName.toLowerCase();
    if ((lockedUntil.get(name) ?? -1) > t) return "locked";
    const ok = accounts.has(name) && accounts.get(name) === password;
    if (ok) { failures.delete(name); return "welcome " + name; }
    if (!accounts.has(name)) return "no such user";
    const recent = (failures.get(name) ?? []).filter((x) => x > t - windowSec);
    recent.push(t);
    failures.set(name, recent);
    if (recent.length >= maxFailures) { lockedUntil.set(name, t + lockSec); failures.delete(name); return "invalid username or password, account locked"; }
    return "invalid username or password";
  });
}
